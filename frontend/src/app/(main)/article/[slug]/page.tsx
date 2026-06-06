import Link from "next/link";
import { api } from "@/lib/api";
import { notFound } from "next/navigation";
import { GradientAvatar } from "@/components/shared/GradientAvatar";
import { TopicChip } from "@/components/shared/TopicChip";
import { ProseRenderer } from "@/components/editor/ProseRenderer";
import { ReadingProgressBar } from "@/components/shared/ReadingProgressBar";
import { formatDate, readTime, getGradient, displayName, authorHandle } from "@/lib/utils";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await api.getArticle(slug).catch(() => null);
  if (!article) return notFound();

  const mins = readTime(article.body);
  const date = article.pub_date ? formatDate(article.pub_date) : "";
  const name = displayName(article.author);
  const handle = authorHandle(article.author);
  const [from, to] = getGradient(article.author.email);

  return (
    <>
      <ReadingProgressBar />
      <article className="max-w-[680px] mx-auto px-6 py-12">
        {/* Author bar */}
        <div className="flex items-center gap-3 mb-8">
          <Link href={`/profile/${handle}`}>
            <GradientAvatar email={article.author.email} name={name} size="md" />
          </Link>
          <div>
            <Link href={`/profile/${handle}`} className="font-medium text-sm hover:text-[var(--amber)] transition-colors">
              {name}
            </Link>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              {date && <span>{date}</span>}
              <span>·</span>
              <span>{mins} min read</span>
            </div>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-serif font-black text-4xl sm:text-5xl leading-tight mb-4">
          {article.headline}
        </h1>

        {/* Topics */}
        {article.topics.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-8">
            {article.topics.map(t => <TopicChip key={t.id} name={t.name} />)}
          </div>
        )}

        <hr className="border-border mb-8" />

        {/* Body */}
        <ProseRenderer html={article.body} />

        {/* Author card */}
        <hr className="border-border mt-12 mb-8" />
        <Link href={`/profile/${handle}`}>
          <div className="flex items-center gap-4 p-6 rounded-2xl border border-border hover:border-[var(--amber)] transition-colors" style={{ background: `linear-gradient(135deg, ${from}18, ${to}18)` }}>
            <GradientAvatar email={article.author.email} name={name} size="lg" />
            <div>
              <p className="font-semibold">{name}</p>
              <p className="text-sm text-muted-foreground mt-1">Writer on ChronicleHub</p>
            </div>
          </div>
        </Link>
      </article>
    </>
  );
}
