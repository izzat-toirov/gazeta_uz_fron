"use client";

import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { Category, Post } from "../types";

interface PostFormProps {
    initialData?: Post;
    onSuccess: () => void;
}

export default function PostForm({ initialData, onSuccess }: PostFormProps) {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState<"RU" | "UZ">("RU");

    // Form state
    const [slug, setSlug] = useState(initialData?.slug || "");
    const [categoryId, setCategoryId] = useState<number | string>(initialData?.categoryId || "");
    const [thumbnailUrl, setThumbnailUrl] = useState(initialData?.thumbnailUrl || "");
    const [status, setStatus] = useState(initialData?.status || "DRAFT");

    // Translations state
    const [ruTitle, setRuTitle] = useState("");
    const [ruContent, setRuContent] = useState("");
    const [uzTitle, setUzTitle] = useState("");
    const [uzContent, setUzContent] = useState("");

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await api.categories.list();
                setCategories(data);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        };
        fetchCategories();

        if (initialData) {
            const ru = initialData.translations.find(t => t.language === "RU");
            const uz = initialData.translations.find(t => t.language === "UZ_LATIN");
            if (ru) {
                setRuTitle(ru.title || "");
                setRuContent(ru.content || "");
            }
            if (uz) {
                setUzTitle(uz.title || "");
                setUzContent(uz.content || "");
            }
        }
    }, [initialData]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const token = localStorage.getItem("token");
            if (!token) return;

            // Get user profile to extract authorId
            const userProfile = await api.auth.profile(token);

            const postData = {
                slug,
                categoryId: Number(categoryId),
                thumbnailUrl,
                status,
                authorId: userProfile.id, // Add authorId from current user
                tagIds: [], // Empty array for now (can add tag selection later)
                translations: [
                    { language: "RU", title: ruTitle, content: ruContent },
                    { language: "UZ_LATIN", title: uzTitle, content: uzContent },
                ],
            };

            if (initialData) {
                await api.posts.update(initialData.id, postData, token);
            } else {
                await api.posts.create(postData, token);
            }
            onSuccess();
        } catch (error) {
            console.error("Failed to save post:", error);
            alert("Saqlashda xatolik yuz berdi");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass p-1 rounded-2xl flex max-w-fit">
                        <button
                            type="button"
                            onClick={() => setActiveTab("RU")}
                            className={`px-8 py-3 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === "RU" ? "bg-primary text-primary-foreground shadow-lg" : "text-foreground/40 hover:text-foreground"}`}
                        >
                            🇷🇺 RUSSIAN
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab("UZ")}
                            className={`px-8 py-3 rounded-xl text-xs font-bold transition-all duration-300 ${activeTab === "UZ" ? "bg-primary text-primary-foreground shadow-lg" : "text-foreground/40 hover:text-foreground"}`}
                        >
                            🇺🇿 UZBEK
                        </button>
                    </div>

                    <div className="glass p-10 rounded-3xl shadow-xl space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {activeTab === "RU" ? (
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Maqola sarlavhasi (RU)</label>
                                    <input
                                        required
                                        value={ruTitle}
                                        onChange={(e) => setRuTitle(e.target.value)}
                                        placeholder="Sarlavhani kiriting..."
                                        className="w-full bg-foreground/[0.03] border-none rounded-2xl px-8 py-6 text-xl font-bold placeholder:text-foreground/40 placeholder:italic focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Kontent (RU)</label>
                                    <textarea
                                        required
                                        rows={15}
                                        value={ruContent}
                                        onChange={(e) => setRuContent(e.target.value)}
                                        placeholder="Maqola matnini kiriting..."
                                        className="w-full bg-foreground/[0.03] border-none rounded-3xl px-8 py-6 text-lg leading-relaxed placeholder:text-foreground/40 placeholder:italic focus:ring-2 focus:ring-primary resize-none"
                                    ></textarea>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Maqola sarlavhasi (UZ)</label>
                                    <input
                                        required
                                        value={uzTitle}
                                        onChange={(e) => setUzTitle(e.target.value)}
                                        placeholder="Sarlavhani kiriting..."
                                        className="w-full bg-foreground/[0.03] border-none rounded-2xl px-8 py-6 text-xl font-bold placeholder:text-foreground/40 placeholder:italic focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Kontent (UZ)</label>
                                    <textarea
                                        required
                                        rows={15}
                                        value={uzContent}
                                        onChange={(e) => setUzContent(e.target.value)}
                                        placeholder="Maqola matnini kiriting..."
                                        className="w-full bg-foreground/[0.03] border-none rounded-3xl px-8 py-6 text-lg leading-relaxed placeholder:text-foreground/40 placeholder:italic focus:ring-2 focus:ring-primary resize-none"
                                    ></textarea>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Settings */}
                <div className="space-y-8">
                    <div className="glass p-10 rounded-3xl shadow-xl space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Slug (URL)</label>
                            <input
                                required
                                value={slug}
                                onChange={(e) => setSlug(e.target.value)}
                                placeholder="news-slug-here"
                                className="w-full bg-foreground/[0.03] border-none rounded-xl px-6 py-4 font-mono text-sm placeholder:text-foreground/20 focus:ring-2 focus:ring-primary"
                            />
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Kategoriya</label>
                            <select
                                required
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                                className="w-full bg-foreground/[0.03] border-none rounded-xl px-6 py-4 text-sm font-bold focus:ring-2 focus:ring-primary cursor-pointer"
                            >
                                <option value="">Tanlang...</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.translations?.[0]?.name || cat.slug}</option>
                                ))}
                            </select>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Thumbnail URL</label>
                            <input
                                value={thumbnailUrl}
                                onChange={(e) => setThumbnailUrl(e.target.value)}
                                placeholder="https://..."
                                className="w-full bg-foreground/[0.03] border-none rounded-xl px-6 py-4 text-sm placeholder:text-foreground/40 placeholder:italic focus:ring-2 focus:ring-primary"
                            />

                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-border/50"></div>
                                </div>
                                <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
                                    <span className="bg-background px-4 text-foreground/30">yoki</span>
                                </div>
                            </div>

                            <label className="w-full cursor-pointer">
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={async (e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;

                                        try {
                                            const token = localStorage.getItem("token");
                                            if (!token) {
                                                alert("Iltimos, tizimga kiring");
                                                return;
                                            }

                                            const formData = new FormData();
                                            formData.append("file", file);

                                            const uploadedFile = await api.files.upload(formData, token);
                                            setThumbnailUrl(uploadedFile.url);
                                        } catch (error) {
                                            console.error("Upload failed:", error);
                                            alert("Rasm yuklashda xatolik yuz berdi");
                                        }
                                    }}
                                />
                                <div className="w-full py-4 px-6 bg-accent/5 border-2 border-dashed border-accent/30 rounded-xl text-center hover:bg-accent/10 hover:border-accent/50 transition-all group">
                                    <div className="flex items-center justify-center gap-3">
                                        <svg className="w-5 h-5 text-accent group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span className="text-xs font-bold text-accent uppercase tracking-widest">Rasm yuklash</span>
                                    </div>
                                </div>
                            </label>

                            {thumbnailUrl && (
                                <div className="mt-4 aspect-video rounded-xl overflow-hidden glass">
                                    <img src={thumbnailUrl} alt="Preview" className="w-full h-full object-cover" />
                                </div>
                            )}
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest pl-2">Holat</label>
                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={() => setStatus("DRAFT")}
                                    className={`flex-1 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all ${status === "DRAFT" ? "bg-orange-500/10 border-orange-500 text-orange-500 shadow-lg shadow-orange-500/10" : "bg-transparent border-border text-foreground/40 hover:border-foreground/20"}`}
                                >
                                    Qoralama
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStatus("PUBLISHED")}
                                    className={`flex-1 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest border transition-all ${status === "PUBLISHED" ? "bg-green-500/10 border-green-500 text-green-500 shadow-lg shadow-green-500/10" : "bg-transparent border-border text-foreground/40 hover:border-foreground/20"}`}
                                >
                                    Chop etish
                                </button>
                            </div>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-6 bg-primary text-primary-foreground font-black uppercase tracking-[0.2em] rounded-3xl hover-lift shadow-2xl shadow-primary/40 disabled:opacity-50 text-sm"
                    >
                        {loading ? "SAQLANMOQDA..." : initialData ? "YANGILASH" : "CHOP ETISH"}
                    </button>
                </div>
            </div>
        </form>
    );
}