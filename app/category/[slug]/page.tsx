import { api } from "../../lib/api";
import PostCardComp from "../../components/PostCard";
import { Post, Category } from "../../types";

interface Props {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ id?: string }>;
}

export default async function CategoryPage({ params, searchParams }: Props) {
    const { slug } = await params;
    const { id: categoryId } = await searchParams;
    let posts: Post[] = [];
    let categories: Category[] = [];

    try {
        categories = await api.categories.list();
        const category = categories.find(c => c.slug === slug);

        // Filter posts by category ID if provided via searchParams or slug match
        const effectiveId = categoryId || category?.id;
        if (effectiveId) {
            posts = await api.posts.list(`categoryId=${effectiveId}`);
        }
    } catch (error) {
        console.error("Failed to fetch category data:", error);
    }

    const currentCategory = categories.find(c => c.slug === slug);
    const categoryTitle = currentCategory?.translations?.[0]?.title || slug;

    return (
        <div className="container mx-auto px-6 py-12">
            <header className="mb-16 pb-8 border-b border-border">
                <h1 className="text-5xl font-bold tracking-tighter uppercase">
                    {categoryTitle}
                </h1>
                <p className="mt-4 text-foreground/40 font-medium">
                    {posts.length} ta maqola topildi
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.length > 0 ? (
                    posts.map((post) => (
                        <PostCardComp key={post.id} post={post} />
                    ))
                ) : (
                    <div className="col-span-full py-32 text-center glass rounded-3xl">
                        <h2 className="text-2xl font-bold text-foreground/20 italic">
                            Ushbu ruknda hozircha maqolalar yo&apos;q
                        </h2>
                    </div>
                )}
            </div>
        </div>
    );
}
