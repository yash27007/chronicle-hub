import Link from "next/link";
import type { Article } from "@/lib/api";
import { GradientAvatar } from "./GradientAvatar";
import { TopicChip } from "./TopicChip";
import { formatDate, readTime, displayName, authorHandle } from "@/lib/utils";

export function ArticleCard({ article, variant = "vertical" }: { article: Article; variant?: "vertical" | "horizontal" }) {
  const mins = readTime(article.body);
  const date = article.pub_date ? formatDate(article.pub_date) : "";
  const name = displayName(article.author);
  const handle = authorHandle(article.author);

  if (variant === "horizontal") {
    return (
      <article className="py-6 border-b border-border group">
        <div className="flex items-center gap-2 mb-3">
          <Link href={`/profile/${handle}`}>
            <GradientAvatar email={article.author.email} name={name} size="sm" />
          </Link>
          <Link href={`/profile/${handle}`} className="text-sm font-medium hover:text-[var(--amber)] transition-colors">
            {name}
          </Link>
          {date && <><span className="text-muted-foreground/40">·</span><span className="text-sm text-muted-foreground">{date}</span></>}
          <span className="text-muted-foreground/40">·</span>
          <span className="text-sm text-muted-foreground">{mins} min read</span>
        </div>
        <Link href={`/article/${article.slug}`}>
          <h2 className="font-bold text-xl leading-snug mb-2 line-clamp-2 font-serif group-hover:text-[var(--amber)] transition-colors">
            {article.headline}
          </h2>
        </Link>
        {article.topics.length > 0 && (
          <div className="flex gap-2 flex-wrap mt-3">
            {article.topics.map((t) => <TopicChip key={t.id} name={t.name} />)}
          </div>
        )}
      </article>
    );
  }

  return (
    <article className="bg-card rounded-xl border border-border p-5 flex flex-col gap-3 hover:shadow-md transition-all duration-200 group">
      <div className="flex items-center gap-2">
        <Link href={`/profile/${handle}`}>
          <GradientAvatar email={article.author.email} name={name} size="sm" />
        </Link>
        <Link href={`/profile/${handle}`} className="text-xs font-medium hover:text-[var(--amber)] transition-colors truncate">
          {name}
        </Link>
      </div>
      <Link href={`/article/${article.slug}`}>
        <h2 className="font-bold text-lg leading-snug line-clamp-2 font-serif group-hover:text-[var(--amber)] transition-colors">
          {article.headline}
        </h2>
      </Link>
      {article.topics.length > 0 && (
        <div className="flex gap-1.5 flex-wrap mt-auto pt-2">
          {article.topics.slice(0, 2).map((t) => <TopicChip key={t.id} name={t.name} />)}
        </div>
      )}
      <div className="flex items-center gap-2 text-xs text-muted-foreground pt-1 border-t border-border">
        {date && <span>{date}</span>}
        <span>{mins} min read</span>
      </div>
    </article>
  );
}
