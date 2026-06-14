import { useMemo, useState } from "react";
import { Loader2 } from "lucide-react";
import type { Endpoint } from "@/content/types";
import { CodeBlock } from "./CodeBlock";

function extractPathParams(path: string): string[] {
  return Array.from(path.matchAll(/\{([^}]+)\}/g)).map((m) => m[1]);
}

function buildUrl(path: string, params: Record<string, string>, query: Record<string, string>) {
  let rewritten = path;
  for (const [k, v] of Object.entries(params)) {
    rewritten = rewritten.replaceAll(`{${k}}`, encodeURIComponent(v));
  }
  const stripped = rewritten.replace(/^\/api\//, "").replace(/^\/+/, "");
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v) qs.append(k, v);
  }
  const tail = qs.toString();
  return `/api/proxy/${stripped}${tail ? `?${tail}` : ""}`;
}

export function InlineTryIt({
  endpoint,
}: {
  endpoint: Endpoint;
}) {
  const pathParams = useMemo(() => extractPathParams(endpoint.path), [endpoint.path]);
  const queryParams = endpoint.queryParams ?? [];
  const [values, setValues] = useState<Record<string, string>>({});
  const [queryValues, setQueryValues] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<number | null>(null);
  const [body, setBody] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = buildUrl(endpoint.path, values, queryValues);
      const res = await fetch(url, {
        method: endpoint.method,
      });
      setStatus(res.status);
      const text = await res.text();
      try {
        setBody(JSON.parse(text));
      } catch {
        setBody(text);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    background: "var(--background)",
    border: "1px solid var(--border)",
    borderRadius: 6,
    padding: "8px 10px",
  } as const;

  return (
    <div
      className="mt-8 rounded-[8px] p-4"
      style={{ background: "var(--background)", border: "1px solid var(--border)" }}
    >
      <div
        className="text-[10px] font-medium uppercase mb-3"
        style={{ color: "var(--muted-foreground)", letterSpacing: "1.2px" }}
      >
        Try It
      </div>



      {pathParams.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-3">
          {pathParams.map((name) => (
            <label key={name} className="block">
              <span
                className="text-[10px] font-mono"
                style={{ color: "var(--muted-foreground)" }}
              >
                {name}
              </span>
              <input
                type="text"
                value={values[name] ?? ""}
                onChange={(e) => setValues((v) => ({ ...v, [name]: e.target.value }))}
                placeholder={name}
                className="mt-1 w-full font-mono text-[12px] text-white outline-none"
                style={inputStyle}
              />
            </label>
          ))}
        </div>
      )}

      {queryParams.length > 0 && (
        <div className="grid grid-cols-2 gap-3 mb-3">
          {queryParams.map((q) => (
            <label key={q.name} className="block">
              <span
                className="text-[10px] font-mono"
                style={{ color: "var(--muted-foreground)" }}
              >
                ?{q.name}
              </span>
              <input
                type="text"
                value={queryValues[q.name] ?? ""}
                onChange={(e) =>
                  setQueryValues((v) => ({ ...v, [q.name]: e.target.value }))
                }
                placeholder={q.required ? `${q.name} (required)` : q.name}
                className="mt-1 w-full font-mono text-[12px] text-white outline-none"
                style={inputStyle}
              />
            </label>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={send}
        disabled={loading}
        className="flex items-center justify-center gap-2 text-white text-[12px] font-medium rounded-[6px] py-2 px-4 disabled:opacity-70"
        style={{ background: "var(--brand)" }}
      >
        {loading && <Loader2 size={12} className="animate-spin" />}
        Send →
      </button>

      {error && (
        <div
          className="mt-3 text-[12px] rounded-[6px] px-3 py-2"
          style={{
            background: "rgba(255,77,77,0.08)",
            color: "#ffb3b3",
            border: "1px solid rgba(255,77,77,0.3)",
          }}
        >
          {error}
        </div>
      )}

      {status !== null && (
        <div className="mt-4">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded-[4px]"
              style={{
                background: status < 400 ? "var(--method-get-bg)" : "rgba(255,77,77,0.15)",
                color: status < 400 ? "var(--method-get-fg)" : "#ff9b9b",
              }}
            >
              {status} {status < 400 ? "OK" : "ERR"}
            </span>
          </div>
          <CodeBlock value={body} />
        </div>
      )}
    </div>
  );
}