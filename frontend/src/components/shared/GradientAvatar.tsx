import { getGradient, getInitials } from "@/lib/utils";

const SIZES = { sm: 32, md: 40, lg: 80, xl: 128 } as const;
type Size = keyof typeof SIZES;

export function GradientAvatar({
  email,
  name,
  size = "md",
}: {
  email: string;
  name?: string;
  size?: Size;
}) {
  const [from, to] = getGradient(email);
  const px = SIZES[size];
  const fontSize = size === "xl" ? 48 : size === "lg" ? 28 : size === "sm" ? 13 : 16;
  const initials = name ? getInitials(name) : getInitials(email);
  return (
    <div
      style={{
        width: px, height: px,
        background: `linear-gradient(135deg, ${from}, ${to})`,
        borderRadius: "50%",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <span style={{ color: "#fff", fontWeight: 700, fontSize, lineHeight: 1, fontFamily: "inherit" }}>
        {initials}
      </span>
    </div>
  );
}
