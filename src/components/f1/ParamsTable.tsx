import type { Param } from "@/content/types";

export function ParamsTable({ label, params }: { label: string; params: Param[] }) {
  if (!params.length) return null;
  return (
    <div className="mt-8">
      <div
        className="text-[10px] font-medium uppercase mb-3"
        style={{ color: "var(--muted-foreground)", letterSpacing: "1.2px" }}
      >
        {label}
      </div>
      <div className="w-full">
        <div
          className="grid grid-cols-[1.3fr_0.7fr_0.7fr_2.5fr] gap-4 pb-2 text-[10px] uppercase"
          style={{ color: "var(--text-muted)", letterSpacing: "1px" }}
        >
          <div>Parameter</div>
          <div>Type</div>
          <div>Required</div>
          <div>Description</div>
        </div>
        {params.map((p) => (
          <div
            key={p.name}
            className="grid grid-cols-[1.3fr_0.7fr_0.7fr_2.5fr] gap-4 py-3 text-[12px] items-start"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div className="font-mono text-white">{p.name}</div>
            <div className="font-mono" style={{ color: "var(--muted-foreground)" }}>
              {p.type}
            </div>
            <div>
              {p.required ? (
                <span style={{ color: "var(--method-get-fg)" }}>✓</span>
              ) : (
                <span style={{ color: "var(--text-muted)" }}>—</span>
              )}
            </div>
            <div style={{ color: "var(--muted-foreground)" }}>{p.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}