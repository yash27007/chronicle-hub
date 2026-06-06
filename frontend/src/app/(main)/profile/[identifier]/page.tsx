"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { api, type Article, type Profile } from "@/lib/api";
import { GradientAvatar } from "@/components/shared/GradientAvatar";
import { ArticleCard } from "@/components/shared/ArticleCard";
import { SkeletonCard } from "@/components/shared/SkeletonCard";
import { buttonVariants } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getGradient } from "@/lib/utils";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
  const { identifier } = useParams<{ identifier: string }>();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [myArticles, setMyArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOwn, setIsOwn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("access");

    const loadData = async () => {
      try {
        // Load profile (own profile via API if it's us, otherwise show public data)
        if (token) {
          const p = await api.getProfile();
          const handle = p.email.split("@")[0];
          if (handle === identifier || p.email === identifier) {
            setProfile(p);
            setIsOwn(true);
            const [pub, priv] = await Promise.all([api.listArticles(), api.myArticles()]);
            setArticles(pub.filter(a => a.author.email === p.email));
            setMyArticles(priv);
          } else {
            // viewing another user — show public articles only
            const pub = await api.listArticles();
            const authored = pub.filter(a => {
              const h = a.author.email.split("@")[0];
              return h === identifier || a.author.email === identifier;
            });
            setArticles(authored);
            if (authored.length > 0) {
              setProfile({ id: 0, email: authored[0].author.email, first_name: "", last_name: "", bio: "", instagram_url: "", twitter_url: "" });
            }
          }
        } else {
          const pub = await api.listArticles();
          const authored = pub.filter(a => a.author.email.split("@")[0] === identifier || a.author.email === identifier);
          setArticles(authored);
          if (authored.length > 0) {
            setProfile({ id: 0, email: authored[0].author.email, first_name: "", last_name: "", bio: "", instagram_url: "", twitter_url: "" });
          }
        }
      } catch {}
      setLoading(false);
    };
    loadData();
  }, [identifier]);

  if (loading) return <div className="max-w-3xl mx-auto px-6 py-12 text-muted-foreground text-sm">Loading…</div>;
  if (!profile && articles.length === 0) return <div className="max-w-3xl mx-auto px-6 py-20 text-center text-muted-foreground">Profile not found.</div>;

  const email = profile?.email ?? `${identifier}@...`;
  const [from, to] = getGradient(email);
  const displayName = profile ? [profile.first_name, profile.last_name].filter(Boolean).join(" ") || email.split("@")[0] : identifier;

  return (
    <div>
      {/* Banner */}
      <div className="h-48 w-full" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }} />

      {/* Profile block */}
      <div className="max-w-3xl mx-auto px-6">
        <div className="-mt-16 mb-6 flex items-end justify-between gap-4">
          <div className="ring-4 ring-background rounded-full">
            <GradientAvatar email={email} size="xl" />
          </div>
          {isOwn && (
            <Link href="/profile/edit" className={cn(buttonVariants({ variant: "outline", size: "sm" }), "rounded-full mb-2")}>
              Edit profile
            </Link>
          )}
        </div>

        <h1 className="font-serif font-bold text-3xl">{displayName}</h1>
        <p className="text-muted-foreground text-sm mt-1">{email}</p>
        {profile?.bio && <p className="mt-3 text-base leading-relaxed max-w-lg">{profile.bio}</p>}
        <div className="flex gap-4 mt-3">
          {profile?.instagram_url && (
            <a href={profile.instagram_url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>
              Instagram
            </a>
          )}
          {profile?.twitter_url && (
            <a href={profile.twitter_url} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors text-sm flex items-center gap-1">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              Twitter
            </a>
          )}
        </div>

        {/* Tabs */}
        <Tabs defaultValue="articles" className="mt-8">
          <TabsList className="mb-6">
            <TabsTrigger value="articles">Articles ({articles.length})</TabsTrigger>
            {isOwn && <TabsTrigger value="drafts">Drafts ({myArticles.filter(a => !a.is_published).length})</TabsTrigger>}
          </TabsList>
          <TabsContent value="articles">
            {articles.length === 0 ? (
              <p className="text-muted-foreground text-sm py-8 text-center font-serif italic">No published articles yet.</p>
            ) : (
              <div className="divide-y">
                {articles.map(a => <ArticleCard key={a.id} article={a} variant="horizontal" />)}
              </div>
            )}
          </TabsContent>
          {isOwn && (
            <TabsContent value="drafts">
              {myArticles.filter(a => !a.is_published).length === 0 ? (
                <p className="text-muted-foreground text-sm py-8 text-center font-serif italic">No drafts.</p>
              ) : (
                <div className="divide-y">
                  {myArticles.filter(a => !a.is_published).map(a => <ArticleCard key={a.id} article={a} variant="horizontal" />)}
                </div>
              )}
            </TabsContent>
          )}
        </Tabs>
      </div>
    </div>
  );
}
