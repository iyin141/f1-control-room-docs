import type { z } from "zod";

const API_BASE = "/api/f1";

export class F1ApiError extends Error {
  constructor(public status: number, message: string, public body?: unknown) {
    super(message);
    this.name = "F1ApiError";
  }
}

export async function f1Fetch<T>(
  path: string,
  schema: z.ZodType<T>,
  query?: Record<string, string | number | undefined | null>,
): Promise<T> {
  const params = new URLSearchParams();
  if (query) {
    for (const [k, v] of Object.entries(query)) {
      if (v === undefined || v === null || v === "") continue;
      params.append(k, String(v));
    }
  }
  const qs = params.toString();
  const url = `${API_BASE}${path}${qs ? `?${qs}` : ""}`;

  console.log(url)

  const res = await fetch(url);
  const text = await res.text();
  let body: unknown = text;
  try {
    body = JSON.parse(text);
  } catch {
    /* keep as text */
  }

  if (!res.ok) {
    const message =
      (body as { message?: string; error?: string } | null)?.message ??
      (body as { error?: string } | null)?.error ??
      `Request failed (${res.status})`;
    throw new F1ApiError(res.status, message, body);
  }

  return schema.parse(body);
}