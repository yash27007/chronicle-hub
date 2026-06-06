"use client";
import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { api, type Topic } from "@/lib/api";
import { TipTapEditor } from "@/components/editor/TipTapEditor";
import { TopicChip } from "@/components/shared/TopicChip";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { toast } from "sonner";

function WritePageInner() {
  const searchParams = useSearchParams();
  const editSlug = searchParams.get("edit");

  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("<p></p>");
  const [topics, setTopics] = useState<Topic[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<number[]>([]);
  const [currentSlug, setCurrentSlug] = useState<string | null>(editSlug);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState("");
  const [loaded, setLoaded] = useState(!editSlug);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("access")) { window.location.href = "/login"; return; }
    api.listTopics().then(setTopics).catch(() => {});
    if (editSlug) {
      api.getArticle(editSlug)
        .then(a => {
          setHeadline(a.headline);
          setBody(a.body || "<p></p>");
          setSelectedTopics(a.topics.map(t => t.id));
          setLoaded(true);
        })
        .catch(() => { toast.error("Could not load article."); window.location.href = "/feed"; });
    }
  }, [editSlug]);

  function toggleTopic(id: number) {
    setSelectedTopics(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  async function saveDraft() {
    if (!headline.trim()) { toast.error("Add a headline first."); return; }
    setSaving(true);
    setSaveStatus("Saving…");
    try {
      if (currentSlug) {
        await api.updateArticle(currentSlug, { headline, body, topic_ids: selectedTopics });
      } else {
        const created = await api.createArticle({ headline, body, topic_ids: selectedTopics });
        setCurrentSlug(created.slug);
      }
      setSaveStatus("Draft saved");
      setTimeout(() => setSaveStatus(""), 3000);
    } catch { toast.error("Save failed."); setSaveStatus(""); }
    setSaving(false);
  }

  async function publish() {
    if (!headline.trim()) { toast.error("Add a headline first."); return; }
    setSaving(true);
    setSaveStatus("Saving…");
    try {
      let slug = currentSlug;
      if (slug) {
        await api.updateArticle(slug, { headline, body, topic_ids: selectedTopics });
      } else {
        const created = await api.createArticle({ headline, body, topic_ids: selectedTopics });
        slug = created.slug;
        setCurrentSlug(slug);
      }
      await api.publishArticle(slug!);
      toast.success("Published!");
      setSheetOpen(false);
      window.location.href = `/article/${slug}`;
    } catch { toast.error("Publish failed."); setSaveStatus(""); }
    setSaving(false);
  }

  if (!loaded) return (
    <div className="max-w-3xl mx-auto px-6 py-16 text-muted-foreground text-sm">Loading…</div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <Link href="/" className="font-serif font-bold text-lg">ChronicleHub</Link>
          <div className="flex items-center gap-3">
            {saveStatus && <span className="text-xs text-muted-foreground">{saveStatus}</span>}
            <Button variant="ghost" size="sm" onClick={saveDraft} disabled={saving}>
              Save draft
            </Button>
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                disabled={!headline.trim()}
                className="inline-flex items-center justify-center rounded-full text-sm font-medium h-9 px-4 text-white disabled:opacity-50 disabled:pointer-events-none"
                style={{ background: "var(--amber)", border: "none" }}
              >
                Publish
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Publish your story</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <div>
                    <p className="text-sm font-medium mb-1">Preview headline</p>
                    <p className="font-serif text-lg font-semibold line-clamp-2">{headline || "No headline yet"}</p>
                  </div>
                  <Button
                    className="w-full rounded-full text-white"
                    style={{ background: "var(--amber)", border: "none" }}
                    onClick={publish}
                    disabled={saving}
                  >
                    Publish now
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Editor */}
      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-10">
        <input
          value={headline}
          onChange={e => setHeadline(e.target.value)}
          placeholder="Title"
          className="w-full bg-transparent border-none outline-none font-serif font-bold text-4xl sm:text-5xl placeholder:text-muted-foreground/40 mb-6 resize-none"
        />

        {/* Topic selector — always visible */}
        {topics.length > 0 && (
          <div className="mb-6">
            <p className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wider">Topics</p>
            <div className="flex flex-wrap gap-2">
              {topics.map(t => (
                <TopicChip
                  key={t.id}
                  name={t.name}
                  active={selectedTopics.includes(t.id)}
                  onClick={() => toggleTopic(t.id)}
                />
              ))}
            </div>
          </div>
        )}

        <div className="border-t border-border/50 pt-6">
          {loaded && <TipTapEditor content={body} onChange={setBody} />}
        </div>
      </main>
    </div>
  );
}

export default function WritePage() {
  return <Suspense><WritePageInner /></Suspense>;
}
