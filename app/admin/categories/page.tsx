"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Category } from "../../types";

export default function AdminCategories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [newCategorySlug, setNewCategorySlug] = useState("");
    const [newCategoryNameRu, setNewCategoryNameRu] = useState("");
    const [newCategoryNameUz, setNewCategoryNameUz] = useState("");

    const fetchCategories = async () => {
        try {
            const data = await api.categories.list();
            setCategories(data);
        } catch (error) {
            console.error("Failed to fetch categories:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            if (token) {
                const data = {
                    slug: newCategorySlug,
                    translations: [
                        { language: "RU", name: newCategoryNameRu },
                        { language: "UZ_LATIN", name: newCategoryNameUz }
                    ]
                };
                await api.categories.create(data, token);
                setNewCategorySlug("");
                setNewCategoryNameRu("");
                setNewCategoryNameUz("");
                fetchCategories();
            }
        } catch (error) {
            alert("Kategoriya yaratishda xatolik yuz berdi");
        }
    };

    const handleDelete = async (id: number) => {
        if (!confirm("Haqiqatdan ham ushbu kategoriyani o'chirmoqchimisiz?")) return;

        try {
            const token = localStorage.getItem("token");
            if (token) {
                await api.categories.delete(id, token);
                setCategories(categories.filter(c => c.id !== id));
            }
        } catch (error) {
            alert("O'chirishda xatolik yuz berdi");
        }
    };

    if (loading) return <div className="animate-pulse p-12">Yuklanmoqda...</div>;

    return (
        <div className="space-y-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter uppercase">Kategoriyalar</h1>
                <p className="text-foreground/40 mt-2 font-medium">Barcha kategoriyalar ro&apos;yxati va boshqarish</p>
            </header>

            <section className="glass p-8 rounded-3xl shadow-xl">
                <h2 className="text-xl font-bold mb-6 tracking-tight">Yangi kategoriya qo&apos;shish</h2>
                <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Slug</label>
                        <input
                            required
                            value={newCategorySlug}
                            onChange={(e) => setNewCategorySlug(e.target.value)}
                            placeholder="masalan: tehnologiya"
                            className="w-full bg-foreground/[0.03] border-none rounded-2xl px-6 py-4 placeholder:text-foreground/20 focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Nomi (RU)</label>
                        <input
                            required
                            value={newCategoryNameRu}
                            onChange={(e) => setNewCategoryNameRu(e.target.value)}
                            placeholder="Технология"
                            className="w-full bg-foreground/[0.03] border-none rounded-2xl px-6 py-4 placeholder:text-foreground/20 focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Nomi (UZ)</label>
                        <input
                            required
                            value={newCategoryNameUz}
                            onChange={(e) => setNewCategoryNameUz(e.target.value)}
                            placeholder="Texnologiya"
                            className="w-full bg-foreground/[0.03] border-none rounded-2xl px-6 py-4 placeholder:text-foreground/20 focus:ring-2 focus:ring-primary"
                        />
                    </div>
                    <button
                        type="submit"
                        className="bg-primary text-primary-foreground font-bold rounded-2xl px-6 py-4 hover-lift"
                    >
                        QO&apos;SHISH
                    </button>
                </form>
            </section>

            <div className="glass overflow-hidden rounded-3xl shadow-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-foreground/[0.03] border-b border-border">
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Slug</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Nomlar</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40 text-right">Amallar</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {categories.map((cat) => (
                            <tr key={cat.id} className="hover:bg-foreground/[0.01] transition-colors">
                                <td className="px-8 py-6 font-mono font-bold text-sm text-accent uppercase tracking-tighter">
                                    {cat.slug}
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex flex-wrap gap-2 text-xs">
                                        {cat.translations?.map(t => (
                                            <span key={t.language} className="px-2 py-1 bg-foreground/5 rounded-md font-medium text-foreground/60">
                                                <b className="text-[10px] uppercase mr-1">{t.language}:</b> {t.name}
                                            </span>
                                        ))}
                                    </div>
                                </td>
                                <td className="px-8 py-6 text-right">
                                    <button
                                        onClick={() => handleDelete(cat.id)}
                                        className="p-3 bg-red-500/5 text-red-500 rounded-xl hover:bg-red-500/10 transition-colors text-xs font-bold"
                                    >
                                        O&apos;CHIRISH
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
