import Link from "next/link";
import { api } from "@/lib/api";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { TopicChip } from "@/components/shared/TopicChip";
import { buttonVariants } from "@/components/ui/button";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { cn } from "@/lib/utils";

export default async function LandingPage() {
  const [articles, topics] = await Promise.all([
    api.listArticles().catch(() => []),
    api.listTopics().catch(() => []),
  ]);

  return (
    <>
      <Navbar />
      {/* Hero */}
      <section className="relative overflow-hidden bg-background">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: "linear-gradient(135deg, #E8763A, #f5576c)" }} />
          <div className="absolute top-20 right-0 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: "linear-gradient(135deg, #4facfe, #43e97b)" }} />
        </div>
        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 text-center">
          <h1 className="font-serif font-black text-6xl sm:text-7xl lg:text-8xl tracking-tight leading-[1.05] mb-6">
            Ideas worth<br />
            <span style={{ color: "var(--amber)" }}>sharing.</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
            A place where writers share their best thinking. Discover stories that matter.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/feed" className={cn(buttonVariants({ variant: "outline" }), "h-11 px-7 text-base rounded-full border-foreground")}>
              Start Reading
            </Link>
            <Link href="/register" className={cn(buttonVariants(), "h-11 px-7 text-base rounded-full text-white")} style={{ background: "var(--amber)", border: "none" }}>
              Start Writing
            </Link>
          </div>
        </div>
      </section>

      {/* Topics bar */}
      {topics.length > 0 && (
        <section className="border-y border-border py-4">
          <div className="max-w-5xl mx-auto px-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              <span className="text-sm font-medium text-muted-foreground shrink-0">Trending:</span>
              {topics.map((t) => <TopicChip key={t.id} name={t.name} />)}
            </div>
          </div>
        </section>
      )}

      {/* Articles grid */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="font-serif font-bold text-2xl mb-8">Latest stories</h2>
        {articles.length === 0 ? (
          <div className="py-20 text-center text-muted-foreground">
            <p className="text-lg font-serif italic">No stories yet. Be the first to write one.</p>
            <Link href="/register" className={cn(buttonVariants({ variant: "outline" }), "mt-6")}>Start writing</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((a) => <ArticleCard key={a.id} article={a} variant="vertical" />)}
          </div>
        )}
      </section>

      <Footer />
    </>
  );
}
