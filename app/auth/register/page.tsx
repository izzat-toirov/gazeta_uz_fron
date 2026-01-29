"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "../../lib/api";

export default function RegisterPage() {
    const [name, setName] = useState("");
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
            await api.auth.register({ name, email, password });
            router.push("/auth/login?registered=true");
        } catch (err: any) {
            setError(err.message || "Ro'yxatdan o'tishda xatolik yuz berdi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center p-6">
            <div className="w-full max-w-md glass p-10 rounded-3xl shadow-2xl relative overflow-hidden group">
                <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors duration-500"></div>

                <div className="relative z-10">
                    <div className="text-center mb-10">
                        <Link href="/" className="text-3xl font-bold tracking-tighter text-primary inline-block mb-4">
                            GAZETA<span className="text-accent">.UZ</span>
                        </Link>
                        <h1 className="text-xl font-bold tracking-tight">Ro&apos;yxatdan o&apos;tish</h1>
                        <p className="text-sm text-foreground/40 mt-2">Ma&apos;lumotlaringizni kiriting</p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded-xl text-center font-medium animate-shake">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-xs font-bold uppercase tracking-widest text-foreground/50 mb-2 ml-1">To&apos;liq ism</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full px-5 py-4 bg-foreground/5 border border-border/50 rounded-2xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="Ismingizni yozing"
                                required
                            />
                        </div>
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
                                placeholder="Minimum 6 ta belgi"
                                minLength={6}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-accent text-white font-bold rounded-2xl hover-lift shadow-lg shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? "RO'YXATGA OLINMOQDA..." : "RO'YXATDAN O'TISH"}
                        </button>
                    </form>

                    <div className="mt-8 text-center text-sm">
                        <span className="text-foreground/40">Sizda allaqachon hisob bormi? </span>
                        <Link href="/auth/login" className="text-primary font-bold hover:underline ml-1">
                            Kirish
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
