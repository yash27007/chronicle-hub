import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border mt-20 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <Link href="/" className="font-serif font-bold text-base text-foreground">ChronicleHub</Link>
        <p className="text-center">Ideas worth sharing.</p>
        <div className="flex gap-4">
          <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
          <Link href="/feed" className="hover:text-foreground transition-colors">Feed</Link>
          <Link href="/write" className="hover:text-foreground transition-colors">Write</Link>
        </div>
      </div>
    </footer>
  );
}
