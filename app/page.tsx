import { api } from "./lib/api";
import PostCardComp from "./components/PostCard";
import { Post } from "./types";
import Link from "next/link";

// Revalidate every 30 seconds to show new posts
export const revalidate = 30;

export default async function Home() {
  let posts: Post[] = [];
  let trending: Post[] = [];

  try {
    const [postsData, trendingData] = await Promise.all([
      api.posts.list(),
      api.posts.trending(5)
    ]);
    posts = postsData;
    trending = trendingData;
  } catch (error) {
    console.error("Failed to fetch data:", error);
  }

  const heroPost = posts[0];
  const recentPosts = posts.slice(1);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Main Feed */}
        <div className="lg:col-span-8">
          {heroPost && (
            <section className="mb-20">
              <PostCardComp post={heroPost} layout="large" />
            </section>
          )}

          <section>
            <div className="flex items-center justify-between mb-10 border-b border-border pb-4">
              <h2 className="text-2xl font-bold tracking-tighter uppercase">So&apos;nggi yangiliklar</h2>
              <div className="flex gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse"></span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {recentPosts.length > 0 ? (
                recentPosts.map((post) => (
                  <PostCardComp key={post.id} post={post} />
                ))
              ) : (
                <div className="col-span-full py-24 text-center glass rounded-2xl">
                  <h3 className="text-xl font-bold text-foreground/30">Hozircha yangiliklar yo&apos;q</h3>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* Sidebar - Trending or Top Stories */}
        <aside className="lg:col-span-4 space-y-12">
          <div className="glass p-8 rounded-3xl shadow-xl">
            <h2 className="text-xl font-bold mb-8 tracking-tighter uppercase border-b border-border pb-4 flex items-center justify-between">
              TOP YANGILIKLAR
              <span className="text-[10px] font-bold text-accent px-2 py-0.5 bg-accent/5 rounded animate-bounce">TOP</span>
            </h2>
            <div className="space-y-8">
              {trending.map((post, index) => (
                <Link key={post.id} href={`/post/${post.id}`} className="group flex gap-4">
                  <span className="text-4xl font-black text-foreground/5 group-hover:text-primary/20 transition-colors italic w-8 shrink-0">
                    {index + 1}
                  </span>
                  <div className="space-y-2">
                    <h3 className="font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2 underline-offset-4 decoration-primary/30 group-hover:underline">
                      {post.translations?.[0]?.title}
                    </h3>
                    <div className="flex items-center gap-3 text-[10px] font-bold text-foreground/30 uppercase tracking-widest">
                      <span>{post.category?.translations?.[0]?.title}</span>
                      <span>•</span>
                      <span>👁️ {post.viewCount}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-10 bg-primary rounded-3xl text-primary-foreground relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
            <h3 className="text-2xl font-bold tracking-tight mb-4 relative z-10">Gazeta.uz Mobil ilovasi</h3>
            <p className="text-sm opacity-60 mb-8 relative z-10 font-medium">Yangiliklarni birinchi bo&apos;lib ilovamizda o&apos;qing.</p>
            <button className="w-full py-4 bg-white text-primary rounded-2xl font-bold hover:bg-white/90 transition-colors uppercase text-sm tracking-widest relative z-10">YUKLAB OLISH</button>
          </div>
        </aside>
      </div>
    </div>
  );
}
