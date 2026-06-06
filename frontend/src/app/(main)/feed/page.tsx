"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { api, type Article, type Topic } from "@/lib/api";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { TopicChip } from "@/components/shared/TopicChip";
import { SkeletonCard } from "@/components/shared/SkeletonCard";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function FeedPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!localStorage.getItem("access")) { window.location.href = "/login"; return; }
    Promise.all([api.myArticles(), api.listTopics()])
      .then(([arts, tops]) => { setArticles(arts); setTopics(tops); })
      .catch((err) => {
        if (err?.response?.status === 401) { window.location.href = "/login"; }
        else setError("Could not load your articles.");
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(slug: string) {
    if (!confirm("Delete this article?")) return;
    await api.deleteArticle(slug).catch(() => toast.error("Delete failed."));
    setArticles(prev => prev.filter(a => a.slug !== slug));
    toast.success("Article deleted.");
  }

  async function handlePublish(slug: string) {
    const updated = await api.publishArticle(slug).catch(() => null);
    if (updated) { setArticles(prev => prev.map(a => a.slug === slug ? updated : a)); toast.success("Published!"); }
  }

  async function handleUnpublish(slug: string) {
    const updated = await api.updateArticle(slug, { is_published: false }).catch(() => null);
    if (updated) { setArticles(prev => prev.map(a => a.slug === slug ? updated : a)); toast.success("Moved to drafts."); }
  }

  const published = articles.filter(a => a.is_published);
  const drafts = articles.filter(a => !a.is_published);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif font-bold text-3xl">Your stories</h1>
          {!loading && <p className="text-muted-foreground mt-1">{articles.length} total · {published.length} published · {drafts.length} drafts</p>}
        </div>
        <Link href="/write" className={cn(buttonVariants({ size: "sm" }), "rounded-full gap-1.5 text-white")} style={{ background: "var(--amber)", border: "none" }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>
          New story
        </Link>
      </div>

      {loading && <div className="divide-y">{[0,1,2].map(i => <SkeletonCard key={i} />)}</div>}
      {error && <p className="text-destructive text-sm">{error}</p>}

      {!loading && !error && articles.length === 0 && (
        <div className="py-24 text-center">
          <p className="font-serif italic text-2xl text-muted-foreground mb-4">Nothing written yet.</p>
          <Link href="/write" className={cn(buttonVariants(), "rounded-full text-white")} style={{ background: "var(--amber)", border: "none" }}>
            Write your first story
          </Link>
        </div>
      )}

      {!loading && articles.length > 0 && (
        <div className="divide-y border-t border-border">
          {articles.map(article => (
            <div key={article.id} className="py-5 flex items-start gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant={article.is_published ? "default" : "secondary"} className="text-[11px] h-4 px-1.5">
                    {article.is_published ? "Published" : "Draft"}
                  </Badge>
                  {article.pub_date && (
                    <span className="text-xs text-muted-foreground">
                      {new Date(article.pub_date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                    </span>
                  )}
                </div>
                <Link href={`/article/${article.slug}`}>
                  <h3 className="font-serif font-semibold text-lg leading-snug hover:text-[var(--amber)] transition-colors">{article.headline}</h3>
                </Link>
                {article.topics.length > 0 && (
                  <div className="flex gap-1.5 mt-2 flex-wrap">
                    {article.topics.map(t => <TopicChip key={t.id} name={t.name} />)}
                  </div>
                )}
              </div>
              <div className="flex items-center gap-1 shrink-0 mt-1">
                {article.is_published ? (
                  <Button variant="ghost" size="sm" className="text-xs text-muted-foreground" onClick={() => handleUnpublish(article.slug)}>Unpublish</Button>
                ) : (
                  <Button variant="ghost" size="sm" className="text-xs" onClick={() => handlePublish(article.slug)}>Publish</Button>
                )}
                <Link href={`/write?edit=${article.slug}`} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "text-xs")}>Edit</Link>
                <Button variant="ghost" size="sm" className="text-xs text-destructive hover:text-destructive" onClick={() => handleDelete(article.slug)}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
