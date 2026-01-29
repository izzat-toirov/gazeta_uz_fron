"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../../lib/api";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const res = await api.auth.login({ email, password });
            localStorage.setItem("token", res.access_token);

            // Fetch user profile to check role
            const userProfile = await api.auth.profile(res.access_token);

            // Redirect based on role
            if (userProfile.role === 'ADMIN' || userProfile.role === 'SUPER_ADMIN' || userProfile.role === 'EDITOR') {
                router.push("/admin");
            } else {
                router.push("/");
            }
        } catch (err: any) {
            setError(err.message || "Kirishda xatolik yuz berdi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">
            <div className="w-full max-w-md glass p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-colors duration-500"></div>

                <div className="relative z-10">
                    <div className="text-center mb-10">
                        <Link href="/" className="text-3xl font-bold tracking-tighter text-primary inline-block mb-4">
                            GAZETA<span className="text-accent">.UZ</span>
                        </Link>
                        <h1 className="text-xl font-bold tracking-tight">Xush kelibsiz!</h1>
                        <p className="text-sm text-foreground/40 mt-2">Tizimga kirish uchun ma&apos;lumotlarni kiriting</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl text-center font-medium animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-foreground/50 mb-2 ml-1">Email manzili</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-5 py-4 bg-foreground/5 border border-border/50 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-foreground/50 mb-2 ml-1">Parol</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-5 py-4 bg-foreground/5 border border-border/50 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-2xl hover-lift shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? "KIRILMOQDA..." : "KIRISH"}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <span className="text-foreground/40">Sizda hisob yo&apos;qmi? </span>
                        <Link href="/auth/register" className="text-primary font-bold hover:underline ml-1">
                            Ro&apos;yxatdan o&apos;ting
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
