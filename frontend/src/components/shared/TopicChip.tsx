import { cn } from "@/lib/utils";

export function TopicChip({
  name,
  active,
  onClick,
}: {
  name: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap",
        active
          ? "bg-[var(--amber)] text-white"
          : "bg-secondary text-muted-foreground hover:bg-[var(--amber)] hover:text-white"
      )}
    >
      {name}
    </button>
  );
}
