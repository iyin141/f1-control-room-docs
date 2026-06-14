import { useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";

function highlightJson(value: unknown): ReactNode {
  const json = JSON.stringify(value, null, 2);
  const nodes: ReactNode[] = [];
  const regex =
    /("(?:\\.|[^"\\])*")(\s*:)?|(\b-?\d+(?:\.\d+)?\b)|(\btrue\b|\bfalse\b|\bnull\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = regex.exec(json)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(json.slice(lastIndex, match.index));
    }
    const [, str, colon, num, bool] = match;
    if (str) {
      if (colon) {
        nodes.push(
          <span key={key++} style={{ color: "var(--json-key)" }}>
            {str}
          </span>,
        );
        nodes.push(colon);
      } else {
        nodes.push(
          <span key={key++} style={{ color: "var(--json-string)" }}>
            {str}
          </span>,
        );
      }
    } else if (num) {
      nodes.push(
        <span key={key++} style={{ color: "var(--json-number)" }}>
          {num}
        </span>,
      );
    } else if (bool) {
      nodes.push(
        <span key={key++} style={{ color: "var(--json-bool)" }}>
          {bool}
        </span>,
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < json.length) nodes.push(json.slice(lastIndex));
  return nodes;
}

interface CodeBlockProps {
  value: unknown;
  language?: "json" | "http" | "text";
  rawText?: string;
}

export function CodeBlock({ value, language = "json", rawText }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const text =
    rawText ?? (language === "json" ? JSON.stringify(value, null, 2) : String(value));

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div
      className="relative rounded-[8px] overflow-hidden"
      style={{
        background: "var(--code-bg)",
        border: "1px solid var(--border)",
      }}
    >
      <button
        type="button"
        onClick={onCopy}
        className="absolute top-2.5 right-2.5 flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded-[4px] transition-colors"
        style={{
          color: copied ? "var(--method-get-fg)" : "var(--muted-foreground)",
          background: "rgba(255,255,255,0.04)",
        }}
      >
        {copied ? <Check size={11} /> : <Copy size={11} />}
        {copied ? "Copied" : "Copy"}
      </button>
      <pre className="p-5 pr-16 text-[12px] leading-relaxed overflow-x-auto font-mono text-white whitespace-pre">
        {language === "json" ? highlightJson(value) : text}
      </pre>
    </div>
  );
}