import type { z } from "zod";
import { getF1Config } from "./config.server";

export interface ProxyOptions {
  query?: Record<string, string | number | undefined | null>;
  /** Override path validation; return a Response to short-circuit. */
  validate?: () => Response | null;
}

function buildQuery(query: ProxyOptions["query"]): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null || v === "") continue;
    params.append(k, String(v));
  }
  const s = params.toString();
  return s ? `?${s}` : "";
}

/**
 * Proxy a GET request to the upstream F1 API.
 * - `path` should start with `/api/...` (i.e. the path as documented).
 * - Parses the upstream JSON with `schema`; returns a `Response`.
 */
export async function proxyF1<T>(
  path: string,
  schema: z.ZodType<T>,
  opts: ProxyOptions = {},
): Promise<Response> {
  if (opts.validate) {
    const earlyExit = opts.validate();
    if (earlyExit) return earlyExit;
  }

  const { base, key } = getF1Config();

  console.log(base, key)

  if (!key) {
    return Response.json(
      {
        error: "missing_internal_api_key",
        message:
          "Server is missing BACKEND_INTERNAL_API_KEY — add it in Project Settings → Secrets.",
      },
      { status: 503 },
    );
  }

  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${cleanPath}${buildQuery(opts.query)}`;

  let upstream: Response;
  try {
    upstream = await fetch(url, {
      method: "GET",
      headers: { "X-API-Key": key, Accept: "application/json" },
    });
  } catch (err) {
    return Response.json(
      { error: "upstream_unreachable", message: err instanceof Error ? err.message : String(err) },
      { status: 502 },
    );
  }

  const text = await upstream.text();
  if (!upstream.ok) {
    return new Response(text, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "application/json",
      },
    });
  }

  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return Response.json(
      { error: "invalid_upstream_json", message: "Upstream returned non-JSON body." },
      { status: 502 },
    );
  }

  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      {
        error: "invalid_upstream_response",
        message: "Upstream response did not match the expected schema.",
        issues: parsed.error.issues,
      },
      { status: 502 },
    );
  }

  return Response.json(parsed.data);
}

export function parseIntParam(raw: string | undefined): number | null {
  if (raw === undefined) return null;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n) || String(n) !== raw) return null;
  return n;
}

export function badRequest(message: string): Response {
  return Response.json({ error: "bad_request", message }, { status: 400 });
}

export function normalizeDriverCode(raw: string): string {
  // 3-letter FIA codes are uppercased; anything else passed through.
  if (/^[A-Za-z]{3}$/.test(raw)) return raw.toUpperCase();
  return raw;
}