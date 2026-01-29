"use client";

import { useState } from "react";
import { Post } from "../types";

import CommentsSection from "./CommentsSection";

interface PostContentProps {
    post: Post;
}

export default function PostContent({ post }: PostContentProps) {
    const [currentLang, setCurrentLang] = useState<"RU" | "UZ_LATIN">("RU");

    // Get translations
    const ruTranslation = post.translations?.find(t => t.language === "RU");
    const uzTranslation = post.translations?.find(t => t.language === "UZ_LATIN");

    const translation = currentLang === "RU" ? ruTranslation : uzTranslation;

    // Check if both languages are available
    const hasRussian = !!ruTranslation;
    const hasUzbek = !!uzTranslation;

    const handleDownload = () => {
        if (!translation) return;

        const content = `
${translation.title}

${post.category?.translations?.[0]?.title} | ${new Date(post.createdAt).toLocaleDateString("uz-UZ")}
Muallif: ${post.author?.name}

${translation.content}

Manba: Gazeta.uz
`;

        const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${post.slug}-${currentLang.toLowerCase()}.txt`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            <div className="flex justify-between items-start mb-8">
                {/* Download Button */}
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-6 py-2 bg-foreground/5 hovering:bg-foreground/10 text-foreground/60 rounded-xl font-bold text-sm transition-all hover-lift"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    YUKLAB OLISH
                </button>

                {/* Language Switcher - only show if both languages available */}
                {hasRussian && hasUzbek && (
                    <div className="inline-flex gap-2 p-1 bg-foreground/5 rounded-xl">
                        <button
                            onClick={() => setCurrentLang("RU")}
                            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${currentLang === "RU"
                                ? "bg-primary text-primary-foreground shadow-lg"
                                : "text-foreground/40 hover:text-foreground/60"
                                }`}
                        >
                            Русский
                        </button>
                        <button
                            onClick={() => setCurrentLang("UZ_LATIN")}
                            className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${currentLang === "UZ_LATIN"
                                ? "bg-primary text-primary-foreground shadow-lg"
                                : "text-foreground/40 hover:text-foreground/60"
                                }`}
                        >
                            O'zbekcha
                        </button>
                    </div>
                )}
            </div>

            {/* Post Header */}
            <header className="mb-12 space-y-6">
                <div className="flex items-center gap-4">
                    <span className="px-4 py-1.5 bg-accent/10 text-accent text-xs font-bold rounded-full uppercase tracking-tighter">
                        {post.category?.translations?.[0]?.title}
                    </span>
                    <time className="text-sm text-foreground/40 font-medium" suppressHydrationWarning>
                        {new Date(post.createdAt).toLocaleDateString("uz-UZ", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </time>
                </div>

                <h1 className="text-5xl font-bold tracking-tighter leading-tight">
                    {translation?.title || "Sarlavha topilmadi"}
                </h1>

                <div className="flex items-center gap-4 pt-6 border-t border-border">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-foreground font-bold text-lg">
                            {post.author?.name?.[0]?.toUpperCase() || "A"}
                        </div>
                        <div>
                            <p className="font-bold text-sm">{post.author?.name || "Muallif"}</p>
                            <p className="text-xs text-foreground/40">Muallif</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Thumbnail */}
            {post.thumbnailUrl && (
                <figure className="mb-12 rounded-3xl overflow-hidden shadow-2xl">
                    <img
                        src={post.thumbnailUrl}
                        alt={translation?.title || "Post image"}
                        className="w-full h-auto object-cover"
                    />
                </figure>
            )}

            {/* Content */}
            <section className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-6 mb-16">
                {translation?.content?.split('\n').map((para, i) => para && (
                    <p key={i}>{para}</p>
                ))}
            </section>

            {/* Comments Section */}
            <CommentsSection postId={post.id} />
        </>
    );
}
