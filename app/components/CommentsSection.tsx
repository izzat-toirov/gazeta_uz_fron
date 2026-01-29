"use client";

import { useState, useEffect } from "react";
import { api } from "../lib/api";
import { Comment, User } from "../types";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface CommentsSectionProps {
    postId: number;
}

export default function CommentsSection({ postId }: CommentsSectionProps) {
    const [comments, setComments] = useState<Comment[]>([]);
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState<User | null>(null);
    const router = useRouter();

    useEffect(() => {
        fetchComments();
        checkUser();
    }, [postId]);

    const checkUser = async () => {
        const token = localStorage.getItem("token");
        if (token) {
            try {
                const userData = await api.auth.profile(token);
                setUser(userData);
            } catch (error) {
                console.error("Failed to fetch user profile", error);
            }
        }
    };

    const fetchComments = async () => {
        try {
            const data = await api.comments.list(postId);
            setComments(data);
        } catch (error) {
            console.error("Failed to fetch comments:", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim()) return;

        const token = localStorage.getItem("token");
        if (!token) {
            router.push("/auth/login");
            return;
        }

        setLoading(true);
        try {
            await api.comments.create({ content, postId }, token);
            setContent("");
            fetchComments();
            router.refresh(); // Refresh to update comment counts if displayed elsewhere
        } catch (error) {
            console.error("Failed to post comment:", error);
            alert("Izoh qoldirishda xatolik yuz berdi");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (commentId: number) => {
        if (!confirm("Haqiqatan ham bu izohni o'chirmoqchimisiz?")) return;

        const token = localStorage.getItem("token");
        if (!token) return;

        try {
            await api.comments.delete(commentId, token);
            fetchComments();
        } catch (error) {
            console.error("Failed to delete comment:", error);
            alert("O'chirishda xatolik yuz berdi");
        }
    };

    return (
        <section className="pt-16 border-t border-border mt-12">
            <h2 className="text-3xl font-bold mb-8 tracking-tighter flex items-center gap-3">
                IZOHLAR
                <span className="text-sm px-3 py-1 bg-accent/10 text-accent rounded-full font-bold">
                    {comments.length}
                </span>
            </h2>

            {/* Comment Form */}
            {user ? (
                <form onSubmit={handleSubmit} className="mb-12 glass p-6 rounded-3xl">
                    <div className="flex gap-4 mb-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary flex-shrink-0">
                            {user.name[0].toUpperCase()}
                        </div>
                        <div className="flex-1">
                            <textarea
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                placeholder="Fikringizni yozib qoldiring..."
                                className="w-full bg-transparent border-0 focus:ring-0 p-0 text-foreground placeholder:text-foreground/30 min-h-[100px] resize-y"
                                required
                            />
                        </div>
                    </div>
                    <div className="flex justify-between items-center pt-4 border-t border-border/50">
                        <span className="text-xs text-foreground/40 font-medium uppercase tracking-wider">
                            {user.name} sifatida
                        </span>
                        <button
                            type="submit"
                            disabled={loading || !content.trim()}
                            className="bg-primary text-primary-foreground px-6 py-2 rounded-xl font-bold text-sm hover-lift disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {loading ? "YUBORILMOQDA..." : "YUBORISH"}
                        </button>
                    </div>
                </form>
            ) : (
                <div className="p-10 glass rounded-3xl text-center mb-12">
                    <p className="text-foreground/40 font-medium mb-6 text-lg">Izoh qoldirish uchun tizimga kiring</p>
                    <Link href="/auth/login" className="px-8 py-3 bg-primary text-primary-foreground font-bold rounded-xl hover-lift inline-block shadow-lg shadow-primary/20">
                        KIRISH
                    </Link>
                </div>
            )}

            {/* Comments List */}
            <div className="space-y-8">
                {comments.length > 0 ? (
                    comments.map((comment) => (
                        <div key={comment.id} className="flex gap-4 group">
                            <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center font-bold text-foreground/40 text-lg flex-shrink-0">
                                {comment.user.name[0].toUpperCase()}
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold">{comment.user.name}</h4>
                                        <time className="text-xs text-foreground/40 font-medium" suppressHydrationWarning>
                                            {new Date(comment.createdAt).toLocaleString("uz-UZ")}
                                        </time>
                                    </div>
                                    {(user?.id === comment.userId || user?.role === 'ADMIN' || user?.role === 'SUPER_ADMIN') && (
                                        <button
                                            onClick={() => handleDelete(comment.id)}
                                            className="text-red-500 opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium hover:underline"
                                        >
                                            O'chirish
                                        </button>
                                    )}
                                </div>
                                <p className="text-foreground/80 leading-relaxed bg-foreground/5 p-4 rounded-xl rounded-tl-none">
                                    {comment.content}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-foreground/30 italic py-8">Hozircha izohlar yo'q. Birinchi bo'lib fikr bildiring!</p>
                )}
            </div>
        </section>
    );
}
