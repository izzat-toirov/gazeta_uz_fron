"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { api } from "../lib/api";
import { Category } from "../types";

export default function Header() {
    const [scrolled, setScrolled] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);
    const [user, setUser] = useState<{ name: string; role: string } | null>(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);

        api.categories.list().then(setCategories).catch(console.error);

        // Check for token and user on mount
        const token = localStorage.getItem("token");
        if (token) {
            api.auth.profile(token)
                .then(setUser)
                .catch(() => {
                    localStorage.removeItem("token");
                    setUser(null);
                });
        }

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        setUser(null);
        window.location.href = "/";
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-3 glass shadow-sm" : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-12">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-primary">
                        GAZETA<span className="text-accent">.UZ</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-8 text-[10px] font-bold tracking-widest uppercase">
                        {categories.slice(0, 6).map((cat) => (
                            <Link
                                key={cat.id}
                                href={`/category/${cat.slug}`}
                                className="hover:text-primary transition-colors py-2 border-b-2 border-transparent hover:border-primary/20"
                            >
                                {cat.translations?.[0]?.name || cat.slug}
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="flex items-center gap-4">
                    <button className="p-2 hover:bg-foreground/5 rounded-full transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </button>

                    {user ? (
                        <div className="flex items-center gap-4">
                            {(user.role === 'ADMIN' || user.role === 'SUPER_ADMIN' || user.role === 'EDITOR') && (
                                <Link href="/admin" className="text-[10px] font-bold tracking-widest uppercase text-accent hover:text-accent/80 transition-colors">
                                    Admin Panel
                                </Link>
                            )}
                            <div className="flex items-center gap-3 pl-4 border-l border-border/50">
                                <Link href="/profile" className="flex items-center gap-3 group">
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                                        {user.name.charAt(0)}
                                    </div>
                                    <span className="text-[10px] font-bold tracking-widest uppercase hidden sm:inline-block group-hover:text-primary transition-colors">
                                        {user.name}
                                    </span>
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="text-[10px] font-bold tracking-widest uppercase text-foreground/40 hover:text-red-500 transition-colors"
                                >
                                    Chiqish
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link href="/auth/login" className="px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover-lift">
                            KIRISH
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
