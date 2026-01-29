import Link from "next/link";
import { Post } from "../types";

interface PostCardProps {
    post: Post;
    layout?: "large" | "small";
}

export default function PostCard({ post, layout = "small" }: PostCardProps) {
    // Basic logic to get title and description from translations (defaulting to first)
    const translation = post.translations?.[0] || { title: "No Title", content: "" };

    if (layout === "large") {
        return (
            <div className="group grid md:grid-cols-2 gap-8 items-center bg-card rounded-xl overflow-hidden shadow-lg hover-lift">
                <div className="relative aspect-video bg-foreground/5 overflow-hidden">
                    {post.thumbnailUrl ? (
                        <img src={post.thumbnailUrl} alt={translation.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-foreground/20 font-bold text-4xl">
                            GAZETA
                        </div>
                    )}
                </div>
                <div className="p-8 space-y-4">
                    <div className="flex items-center gap-3">
                        <span className="px-3 py-1 bg-accent/10 text-accent text-xs font-bold rounded-full uppercase tracking-tighter">
                            {post.category?.translations?.[0]?.title || "Mavzu"}
                        </span>
                        <span className="text-xs text-foreground/40 font-medium font-mono uppercase tracking-widest">
                            {new Date(post.createdAt).toLocaleDateString("uz-UZ")} • 👁️ {post.viewCount}
                        </span>
                    </div>
                    <Link href={`/post/${post.id}`}>
                        <h2 className="text-3xl md:text-4xl font-bold leading-tight group-hover:text-primary transition-colors tracking-tight">
                            {translation.title}
                        </h2>
                    </Link>
                    <p className="text-foreground/60 line-clamp-3 text-lg">
                        {(translation.content || "").substring(0, 200)}...
                    </p>
                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xs">
                            {post.author?.name?.charAt(0)}
                        </div>
                        <span className="text-sm font-semibold">{post.author?.name}</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="group flex flex-col bg-card rounded-lg overflow-hidden border border-border/50 hover-lift">
            <div className="relative aspect-[16/10] bg-foreground/5 overflow-hidden">
                {post.thumbnailUrl ? (
                    <img src={post.thumbnailUrl} alt={translation.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-foreground/10 font-bold text-2xl">
                        GAZETA
                    </div>
                )}
            </div>
            <div className="p-5 flex-grow flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest px-2 py-0.5 bg-accent/5 rounded">
                        {post.category?.translations?.[0]?.title}
                    </span>
                    <span className="text-[10px] text-foreground/30 font-bold font-mono tracking-tighter uppercase">
                        {new Date(post.createdAt).toLocaleDateString("uz-UZ")} • 👁️ {post.viewCount}
                    </span>
                </div>
                <Link href={`/post/${post.id}`} className="block mb-3">
                    <h3 className="text-lg font-bold leading-snug group-hover:text-primary transition-colors line-clamp-2 tracking-tight">
                        {translation.title}
                    </h3>
                </Link>
                <div className="mt-auto flex items-center gap-2 pt-3 border-t border-border/40">
                    <span className="text-[10px] font-bold text-foreground/60">{post.author?.name}</span>
                </div>
            </div>
        </div>
    );
}
