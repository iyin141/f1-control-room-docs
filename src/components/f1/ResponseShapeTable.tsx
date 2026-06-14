import type { ZodTypeAny } from "zod";
import { describeSchema } from "@/lib/f1/describeSchema";

export function ResponseShapeTable({ schema }: { schema: ZodTypeAny }) {
  const rows = describeSchema(schema);
  if (!rows.length) return null;
  return (
    <div className="mt-8">
      <div
        className="text-[10px] font-medium uppercase mb-3"
        style={{ color: "var(--muted-foreground)", letterSpacing: "1.2px" }}
      >
        Response Shape
      </div>
      <div className="w-full">
        <div
          className="grid grid-cols-[1.7fr_1.3fr_0.6fr_2.2fr] gap-4 pb-2 text-[10px] uppercase"
          style={{ color: "var(--text-muted)", letterSpacing: "1px" }}
        >
          <div>Field</div>
          <div>Type</div>
          <div>Optional</div>
          <div>Description</div>
        </div>
        {rows.map((r) => {
          const depth = (r.path.match(/\.|\[\]/g) ?? []).length;
          return (
            <div
              key={r.path}
              className="grid grid-cols-[1.7fr_1.3fr_0.6fr_2.2fr] gap-4 py-2 text-[12px] items-start"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <div
                className="font-mono text-white truncate"
                style={{ paddingLeft: depth * 10 }}
                title={r.path}
              >
                {r.path}
              </div>
              <div
                className="font-mono text-[11px] truncate"
                style={{ color: "var(--muted-foreground)" }}
                title={r.type}
              >
                {r.type}
              </div>
              <div>
                {r.optional ? (
                  <span style={{ color: "var(--text-muted)" }}>✓</span>
                ) : (
                  <span style={{ color: "var(--text-muted)" }}>—</span>
                )}
              </div>
              <div style={{ color: "var(--muted-foreground)" }}>{r.description ?? ""}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}