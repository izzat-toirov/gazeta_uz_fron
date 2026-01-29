"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { User } from "../types";

export default function ProfilePage() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const token = localStorage.getItem("token");
                if (token) {
                    const data = await api.auth.profile(token);
                    setUser(data);
                } else {
                    window.location.href = "/auth/login";
                }
            } catch (error) {
                console.error("Failed to fetch profile:", error);
                localStorage.removeItem("token");
                window.location.href = "/auth/login";
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    if (loading) return <div className="p-20 text-center animate-pulse">Yuklanmoqda...</div>;
    if (!user) return null;

    return (
        <div className="container mx-auto px-6 py-20 max-w-4xl">
            <header className="mb-12">
                <h1 className="text-5xl font-bold tracking-tighter uppercase">Mening Akkauntim</h1>
                <p className="text-foreground/40 mt-4 font-medium text-lg">Xush kelibsiz, {user.name}!</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-1 space-y-6">
                    <div className="glass p-10 rounded-3xl text-center space-y-4">
                        <div className="w-24 h-24 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-4xl font-bold text-primary">
                            {user.name.charAt(0)}
                        </div>
                        <div>
                            <div className="font-bold text-xl">{user.name}</div>
                            <div className="text-xs font-bold text-accent uppercase tracking-widest mt-1">{user.role}</div>
                        </div>
                    </div>

                    <div className="glass p-6 rounded-3xl space-y-4">
                        <div className="text-[10px] font-bold text-foreground/30 uppercase tracking-[0.2em] px-2 text-center">Tezkor amallar</div>
                        <button className="w-full py-4 bg-foreground/5 rounded-2xl text-xs font-bold hover:bg-foreground/10 transition-colors uppercase tracking-widest">
                            Parolni o&apos;zgartirish
                        </button>
                        <button
                            onClick={() => {
                                localStorage.removeItem("token");
                                window.location.href = "/";
                            }}
                            className="w-full py-4 bg-red-500/10 text-red-500 rounded-2xl text-xs font-bold hover:bg-red-500/20 transition-colors uppercase tracking-widest"
                        >
                            Chiqish
                        </button>
                    </div>
                </div>

                <div className="md:col-span-2 space-y-8">
                    <div className="glass p-10 rounded-3xl shadow-xl space-y-8">
                        <h2 className="text-xl font-bold border-b border-border/50 pb-6">Shaxsiy ma&apos;lumotlar</h2>

                        <div className="grid grid-cols-1 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Email manzil</label>
                                <div className="w-full bg-foreground/[0.03] rounded-2xl px-6 py-4 font-medium text-foreground/60 border border-transparent">
                                    {user.email}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Ism</label>
                                <div className="w-full bg-foreground/[0.03] rounded-2xl px-6 py-4 font-medium text-foreground/60 border border-transparent">
                                    {user.name}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Ro&apos;yxatdan o&apos;tilgan sana</label>
                                <div className="w-full bg-foreground/[0.03] rounded-2xl px-6 py-4 font-medium text-foreground/60 border border-transparent">
                                    {new Date(user.createdAt).toLocaleDateString('uz-UZ', { year: 'numeric', month: 'long', day: 'numeric' })}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="glass p-10 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center space-y-4 py-20 border-dashed border-2 border-border/50">
                        <div className="text-4xl text-foreground/20 italic">No Activity Yet</div>
                        <p className="text-sm text-foreground/30 max-w-[280px]">Sizning maqolalaringiz yoki sharhlaringiz bu yerda paydo bo&apos;ladi.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
