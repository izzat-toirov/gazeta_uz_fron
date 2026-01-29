import { Metadata, ResolvingMetadata } from "next";
import { api } from "../../lib/api";
import { Post } from "../../types";
import Link from "next/link";
import PostContent from "../../components/PostContent";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata(
    { params }: Props,
    parent: ResolvingMetadata
): Promise<Metadata> {
    try {
        const { id } = await params;
        const post: Post = await api.posts.get(Number(id));
        const translation = post.translations?.[0];

        return {
            title: `${translation?.title || 'Maqola'} | Gazeta.uz`,
            description: translation?.content?.substring(0, 160) || '',
            openGraph: {
                title: translation?.title,
                description: translation?.content?.substring(0, 160),
                type: "article",
                publishedTime: post.createdAt,
                authors: [post.author?.name],
            },
        };
    } catch (error) {
        return {
            title: 'Maqola | Gazeta.uz',
            description: 'Gazeta.uz - yangiliklar portali',
        };
    }
}

export default async function PostDetail({ params }: Props) {
    const { id } = await params;
    let post: Post;
    try {
        post = await api.posts.get(Number(id));
    } catch (error) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-4xl font-bold mb-4 tracking-tighter">Maqola topilmadi</h1>
                <Link href="/" className="text-primary font-bold hover:underline">Bosh sahifaga qaytish</Link>
            </div>
        );
    }

    return (
        <article className="container mx-auto px-6 py-12 max-w-4xl">
            <PostContent post={post} />

            {/* Back to Home */}
            <div className="mt-16 pt-8 border-t border-border text-center">
                <Link href="/" className="inline-flex items-center gap-2 text-primary font-bold hover:underline">
                    ← Bosh sahifaga qaytish
                </Link>
            </div>
        </article>
    );
}
