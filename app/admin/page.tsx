"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { DashboardStats } from "../types";

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem("token");
                if (token) {
                    const data = await api.stats.dashboard(token);
                    setStats(data);
                }
            } catch (error) {
                console.error("Failed to fetch stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) {
        return <div className="animate-pulse space-y-8">
            <div className="h-12 w-48 bg-foreground/5 rounded-xl"></div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map(i => <div key={i} className="h-32 bg-foreground/5 rounded-3xl"></div>)}
            </div>
        </div>;
    }

    if (!stats) return <div>Statistikalarni yuklashda xatolik yuz berdi.</div>;

    const cards = [
        { label: "Jami Maqolalar", value: stats.totalPosts, icon: "📝", color: "bg-blue-500" },
        { label: "Jami Ko'rilganlar", value: stats.totalViews, icon: "👁️", color: "bg-purple-500" },
        { label: "Foydalanuvchilar", value: stats.totalUsers, icon: "👥", color: "bg-orange-500" },
        { label: "Kategoriyalar", value: stats.totalCategories, icon: "📂", color: "bg-green-500" },
    ];

    return (
        <div className="space-y-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter">DASHBOARD</h1>
                <p className="text-foreground/40 mt-2 font-medium">Portalning umumiy holati va statistikasi</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {cards.map((card) => (
                    <div key={card.label} className="glass p-8 rounded-3xl shadow-xl hover-lift">
                        <div className="flex items-center justify-between mb-6">
                            <span className="text-2xl">{card.icon}</span>
                            <span className="text-[10px] font-bold text-foreground/30 uppercase tracking-widest italic font-mono">Real-time</span>
                        </div>
                        <div className="text-4xl font-bold tracking-tighter mb-2">{card.value.toLocaleString()}</div>
                        <div className="text-sm font-bold text-foreground/40 uppercase tracking-tight">{card.label}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="glass p-10 rounded-3xl shadow-xl">
                    <h2 className="text-xl font-bold mb-8 tracking-tight">Maqolalar holati</h2>
                    <div className="space-y-6">
                        {stats.postsByStatus.map((item) => (
                            <div key={item.status} className="space-y-2">
                                <div className="flex justify-between text-sm font-bold uppercase tracking-tight">
                                    <span>{item.status}</span>
                                    <span>{item._count} ta</span>
                                </div>
                                <div className="w-full h-3 bg-foreground/5 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-primary"
                                        style={{ width: `${(item._count / stats.totalPosts) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="glass p-10 rounded-3xl shadow-xl flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-3xl">✨</div>
                    <h3 className="text-lg font-bold">Admin Panel Tayyor!</h3>
                    <p className="text-sm text-foreground/40 leading-relaxed max-w-[280px]">
                        Maqolalarni boshqarish va yangi kontent qo&apos;shish uchun menyudagi boshqa bo&apos;limlardan foydalaning.
                    </p>
                </div>
            </div>
        </div>
    );
}
