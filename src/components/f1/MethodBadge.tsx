import type { HttpMethod } from "@/content/types";
import { cn } from "@/lib/utils";

export function MethodBadge({
  method,
  className,
}: {
  method: HttpMethod;
  className?: string;
}) {
  const isGet = method === "GET";
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center font-mono font-medium tracking-wider uppercase",
        "rounded-[4px] px-1.5 py-0.5 text-[10px] leading-none",
        className,
      )}
      style={{
        background: isGet ? "var(--method-get-bg)" : "var(--method-post-bg)",
        color: isGet ? "var(--method-get-fg)" : "var(--method-post-fg)",
      }}
    >
      {method}
    </span>
  );
}