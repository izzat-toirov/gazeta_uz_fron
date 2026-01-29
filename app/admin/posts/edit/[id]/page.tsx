"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { api } from "../../../lib/api";
import { Post } from "../../../types";
import PostForm from "../../../components/PostForm";

export default function EditPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await api.posts.get(id);
                setPost(data);
            } catch (error) {
                console.error("Failed to fetch post:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    if (loading) return <div className="animate-pulse p-12">Yuklanmoqda...</div>;
    if (!post) return <div className="p-12 text-center font-bold">Maqola topilmadi.</div>;

    return (
        <div className="space-y-12">
            <header>
                <h1 className="text-4xl font-bold tracking-tighter uppercase">Maqolani tahrirlash</h1>
                <p className="text-foreground/40 mt-2 font-medium">Maqola mazmunini o&apos;zgartirish</p>
            </header>

            <PostForm
                initialData={post}
                onSuccess={() => router.push("/admin/posts")}
            />
        </div>
    );
}
