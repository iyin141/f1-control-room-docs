import { useEffect, useMemo, useState } from "react";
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

const PUBLIC_BASE = "https://api.f1controlroomdocs.com";
const STORE = "f1docs-tryit:";

/** The public URL a client would call (the page itself goes through /api/proxy so the key stays server-side). */
function publicUrl(path: string, params: Record<string, string>, query: Record<string, string>) {
  let p = path;
  for (const [k, v] of Object.entries(params)) if (v) p = p.replaceAll(`{${k}}`, encodeURIComponent(v));
  const qs = new URLSearchParams(Object.entries(query).filter(([, v]) => v));
  const tail = qs.toString();
  return `${PUBLIC_BASE}${p}${tail ? `?${tail}` : ""}`;
}

function snippet(lang: "curl" | "python" | "js", method: string, url: string) {
  if (lang === "curl") return `curl -X ${method} "${url}" \\\n  -H "X-API-Key: YOUR_API_KEY"`;
  if (lang === "python")
    return `import requests\n\nres = requests.request(\n    "${method}",\n    "${url}",\n    headers={"X-API-Key": "YOUR_API_KEY"},\n)\nprint(res.json())`;
  return `const res = await fetch("${url}", {\n  method: "${method}",\n  headers: { "X-API-Key": "YOUR_API_KEY" },\n});\nconsole.log(await res.json());`;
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
  const [copied, setCopied] = useState<string | null>(null);

  // Parameters are remembered per endpoint in this browser, so a reload or a later visit starts where you left off.
  const storeKey = STORE + endpoint.method + endpoint.path;
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storeKey) ?? "null");
      if (saved) { setValues(saved.values ?? {}); setQueryValues(saved.query ?? {}); }
    } catch {}
  }, [storeKey]);
  useEffect(() => {
    try {
      if (Object.keys(values).length || Object.keys(queryValues).length)
        localStorage.setItem(storeKey, JSON.stringify({ values, query: queryValues }));
    } catch {}
  }, [storeKey, values, queryValues]);

  const copy = async (lang: "curl" | "python" | "js") => {
    try {
      await navigator.clipboard.writeText(snippet(lang, endpoint.method, publicUrl(endpoint.path, values, queryValues)));
      setCopied(lang);
      setTimeout(() => setCopied(null), 1500);
    } catch {}
  };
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
        <div className="grid grid-cols-1 gap-3 mb-3 sm:grid-cols-2">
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
                className="mt-1 w-full font-mono text-[12px] text-text outline-none"
                style={inputStyle}
              />
            </label>
          ))}
        </div>
      )}

      {queryParams.length > 0 && (
        <div className="grid grid-cols-1 gap-3 mb-3 sm:grid-cols-2">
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
                className="mt-1 w-full font-mono text-[12px] text-text outline-none"
                style={inputStyle}
              />
            </label>
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={send}
          disabled={loading}
          className="flex items-center justify-center gap-2 text-white text-[12px] font-bold rounded-[4px] py-2 px-4 disabled:opacity-70"
          style={{ background: "var(--brand)" }}
        >
          {loading && <Loader2 size={12} className="animate-spin" />}
          Run request
        </button>
        <span className="ml-1 text-[11px] text-text/45">Copy as</span>
        {(["curl", "python", "js"] as const).map((l) => (
          <button
            key={l}
            type="button"
            onClick={() => copy(l)}
            className="rounded-[4px] border border-text/[0.14] px-2 py-1 font-mono text-[11px] text-text/70 transition-colors duration-100 hover:text-text"
          >
            {copied === l ? "Copied" : l === "js" ? "JavaScript" : l === "python" ? "Python" : "curl"}
          </button>
        ))}
        <span className="sr-only" aria-live="polite">{copied ? `Copied as ${copied}` : ""}</span>
      </div>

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