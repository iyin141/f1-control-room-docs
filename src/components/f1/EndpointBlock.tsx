import type { Endpoint } from "@/content/types";
import { JsonRenderer } from "./JsonRenderer";
import { getExampleFor, getSchemaFor } from "@/content/endpointSchemas";
import { Link } from "@tanstack/react-router";
import { InlineTryIt } from "./InlineTryIt";

export function EndpointBlock({
  endpoint,
}: {
  endpoint: Endpoint;
}) {
  const hasPath = (endpoint.pathParams ?? []).length > 0;
  const hasQuery = (endpoint.queryParams ?? []).length > 0;
  const example = endpoint.exampleResponse ?? getExampleFor(endpoint.schemaKey);
  const schema = getSchemaFor(endpoint.schemaKey);

  return (
    <div id={endpoint.method + endpoint.path.replace(/\//g, '-')} data-endpoint-id={endpoint.path} className="border-t border-text/[0.06] pt-8 pb-10">
      <div className="flex items-center gap-3 mb-1 cursor-pointer group">
        <span className={
          endpoint.method === "GET" 
            ? "px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wide text-text/70 bg-text/[0.06] border border-text/[0.10] rounded-[4px]"
            : "px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wide text-text/70 bg-text/[0.06] border border-text/[0.14] rounded-[4px]"
        }>
          {endpoint.method}
        </span>
        <div className="flex items-center text-[13px] font-mono">
          <span className="text-text/40">https://api.f1controlroomdocs.com</span>
          <span className="text-text">{endpoint.path}</span>
        </div>
        {endpoint.description && (
          <span className="ml-auto text-text/40 text-[12px] font-sans truncate max-w-[200px]">
            {endpoint.description}
          </span>
        )}
      </div>

      {endpoint.description && (
        <p className="text-[13px] text-text/55 leading-relaxed mt-4 mb-6">
          {endpoint.description}
        </p>
      )}

      {(hasPath || hasQuery) && (
        <>
          <div className="text-[10px] uppercase tracking-[0.12em] text-text/30 font-medium mb-3 mt-6">
            PARAMETERS
          </div>
          <table className="w-full text-[12px] text-left border-collapse">
            <thead>
              <tr>
                <th className="font-normal text-[10px] uppercase tracking-[0.10em] text-text/30 pb-2 border-b border-text/[0.06]">Parameter</th>
                <th className="font-normal text-[10px] uppercase tracking-[0.10em] text-text/30 pb-2 border-b border-text/[0.06]">Type</th>
                <th className="font-normal text-[10px] uppercase tracking-[0.10em] text-text/30 pb-2 border-b border-text/[0.06]">Description</th>
              </tr>
            </thead>
            <tbody>
              {endpoint.pathParams?.map(p => (
                <tr key={p.name} className="border-b border-text/[0.04] align-top">
                  <td className="py-2.5 font-mono text-text text-[12px] w-40 pr-4">
                    {p.name} {p.required && <span className="text-accent text-[10px] ml-1">*</span>}
                  </td>
                  <td className="py-2.5 font-mono text-text/40 text-[11px] w-24 pr-4">{p.type}</td>
                  <td className="py-2.5 text-text/55 text-[12px] leading-relaxed">{p.description} (path)</td>
                </tr>
              ))}
              {endpoint.queryParams?.map(p => (
                <tr key={p.name} className="border-b border-text/[0.04] align-top">
                  <td className="py-2.5 font-mono text-text text-[12px] w-40 pr-4">
                    {p.name} {p.required && <span className="text-accent text-[10px] ml-1">*</span>}
                  </td>
                  <td className="py-2.5 font-mono text-text/40 text-[11px] w-24 pr-4">{p.type}</td>
                  <td className="py-2.5 text-text/55 text-[12px] leading-relaxed">{p.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {example !== undefined && (
        <>
          <div className="text-[10px] uppercase tracking-[0.12em] text-text/30 font-medium mb-3 mt-7">
            RESPONSE
          </div>
          <div className="bg-code-bg rounded-[6px] p-5 overflow-x-auto border border-text/[0.06] relative">
            <button className="absolute top-3 right-4 text-[11px] font-mono text-text/25 hover:text-text/50 transition-colors">
              copy
            </button>
            {(() => {
              if (typeof example !== "string") return <JsonRenderer data={example} />;
              try { return <JsonRenderer data={JSON.parse(example)} />; }
              catch { return <pre className="font-mono text-[12px] text-text/70 whitespace-pre-wrap">{example}</pre>; } // SSE stream, not JSON
            })()}
          </div>
        </>
      )}

      <div className="mt-8">
        {/* The proxy only forwards GET, and the assistant streams SSE, so its routes have no inline runner. */}
        {endpoint.method === "GET" && !endpoint.path.startsWith("/api/assistant/") && <InlineTryIt endpoint={endpoint} />}
      </div>

      <div className="mt-6 text-right">
        <Link to="/errors" className="text-[12px] text-text/35 hover:text-text/55 transition-colors">
          See error reference →
        </Link>
      </div>
    </div>
  );
}