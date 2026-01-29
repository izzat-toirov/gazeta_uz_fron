"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/auth/login");
        }
    }, [router]);

    if (!mounted) return null;

    const navItems = [
        { label: "Dashboard", href: "/admin", icon: "📊" },
        { label: "Maqolalar", href: "/admin/posts", icon: "📝" },
        { label: "Kategoriyalar", href: "/admin/categories", icon: "📂" },
        { label: "Fayllar", href: "/admin/files", icon: "🖼" },
        { label: "Foydalanuvchilar", href: "/admin/users", icon: "👥" },
    ];

    return (
        <div className="flex min-h-screen bg-foreground/[0.02]">
            {/* Sidebar */}
            <aside className="w-72 bg-card border-r border-border fixed h-full top-0 left-0 pt-8 z-40">
                <div className="px-8 mb-12">
                    <Link href="/" className="text-2xl font-bold tracking-tighter text-primary">
                        GAZETA<span className="text-accent">.UZ</span>
                    </Link>
                    <div className="mt-2 text-[10px] font-bold text-foreground/30 tracking-widest uppercase">Admin Panel</div>
                </div>

                <nav className="space-y-1 px-4">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all font-bold text-sm ${pathname === item.href
                                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                                    : "text-foreground/50 hover:bg-foreground/5 hover:text-foreground"
                                }`}
                        >
                            <span>{item.icon}</span>
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="absolute bottom-8 left-0 right-0 px-8">
                    <button
                        onClick={() => {
                            localStorage.removeItem("token");
                            router.push("/auth/login");
                        }}
                        className="w-full flex items-center justify-center gap-2 p-4 bg-red-500/5 text-red-500 rounded-2xl font-bold text-sm hover:bg-red-500/10 transition-colors"
                    >
                        <span>🚪</span> Chiqish
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow ml-72 p-12">
                {children}
            </main>
        </div>
    );
}
