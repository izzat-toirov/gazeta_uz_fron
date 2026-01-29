"use client";

import { useEffect, useState } from "react";
import { api } from "../../lib/api";
import { Post } from "../../types";
import Link from "next/link";

export default function AdminPosts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchPosts = async () => {
        try {
            const data = await api.posts.list();
            setPosts(data);
        } catch (error) {
            console.error("Failed to fetch posts:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleDelete = async (id: number) => {
        if (!confirm("Haqiqatdan ham ushbu maqolani o'chirmoqchimisiz?")) return;

        try {
            const token = localStorage.getItem("token");
            if (token) {
                await api.posts.delete(id, token);
                setPosts(posts.filter(p => p.id !== id));
            }
        } catch (error) {
            alert("O'chirishda xatolik yuz berdi");
        }
    };

    if (loading) return <div className="animate-pulse">Yuklanmoqda...</div>;

    return (
        <div className="space-y-12">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold tracking-tighter">MAQOLALAR</h1>
                    <p className="text-foreground/40 mt-2 font-medium">Barcha maqolalar ro&apos;yxati va ularni boshqarish</p>
                </div>
                <Link
                    href="/admin/posts/new"
                    className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-2xl hover-lift shadow-lg shadow-primary/20"
                >
                    + YANGI QO&apos;SHISH
                </Link>
            </header>

            <div className="glass overflow-hidden rounded-3xl shadow-xl">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-foreground/[0.03] border-b border-border">
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Sarlavha</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Kategoriya</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Holat</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40">Ko&apos;rishlar</th>
                            <th className="px-8 py-6 text-xs font-bold uppercase tracking-widest text-foreground/40 text-right">Amallar</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {posts.map((post) => (
                            <tr key={post.id} className="hover:bg-foreground/[0.01] transition-colors">
                                <td className="px-8 py-6">
                                    <div className="font-bold line-clamp-1">{post.translations?.[0]?.title}</div>
                                    <div className="text-[10px] text-foreground/30 font-mono mt-1 uppercase">{post.slug}</div>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="px-3 py-1 bg-accent/10 text-accent text-[10px] font-bold rounded-full uppercase tracking-tighter">
                                        {post.category?.translations?.[0]?.title}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter ${post.status === 'PUBLISHED'
                                            ? "bg-green-500/10 text-green-500"
                                            : "bg-orange-500/10 text-orange-500"
                                        }`}>
                                        {post.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6 font-mono text-sm font-bold text-foreground/40 tabular-nums">
                                    👁️ {post.viewCount}
                                </td>
                                <td className="px-8 py-6 text-right space-x-2">
                                    <Link
                                        href={`/admin/posts/edit/${post.id}`}
                                        className="p-3 bg-primary/5 text-primary rounded-xl hover:bg-primary/10 transition-colors inline-block text-xs font-bold"
                                    >
                                        TAHRIRLASH
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(post.id)}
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
