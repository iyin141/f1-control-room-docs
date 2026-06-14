import type { ReactNode } from "react";

type Variant = "amber" | "red" | "green";

const STYLES: Record<Variant, { border: string; bg: string; color: string }> = {
  amber: { border: "#f5a623", bg: "rgba(245,166,35,0.08)", color: "#f5cf91" },
  red: { border: "#ff4d4d", bg: "rgba(255,77,77,0.08)", color: "#ffb3b3" },
  green: { border: "#3dd68c", bg: "rgba(61,214,140,0.08)", color: "#a8f0c8" },
};

export function Callout({
  children,
  variant = "amber",
}: {
  children: ReactNode;
  variant?: Variant;
}) {
  const s = STYLES[variant];
  return (
    <div
      className="rounded-[6px] px-4 py-3 text-[12px] leading-relaxed"
      style={{ borderLeft: `2px solid ${s.border}`, background: s.bg, color: s.color }}
    >
      {children}
    </div>
  );
}