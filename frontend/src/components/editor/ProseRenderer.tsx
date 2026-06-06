export function ProseRenderer({ html }: { html: string }) {
  return (
    <div
      className="prose prose-neutral max-w-none dark:prose-invert
        prose-headings:font-serif prose-headings:font-semibold
        prose-p:text-[19px] prose-p:leading-[1.85] prose-p:mb-6
        prose-blockquote:border-l-[3px] prose-blockquote:border-[var(--amber)] prose-blockquote:italic prose-blockquote:text-muted-foreground
        prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
        prose-pre:bg-muted prose-pre:rounded-lg
        prose-a:text-[var(--amber)] prose-a:no-underline hover:prose-a:underline"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
