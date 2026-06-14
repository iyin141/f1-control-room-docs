import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { getF1Config } from "../../lib/f1/config.server";
const Body = z.object({
  email: z.string().email().max(320),
});

export const Route = createFileRoute("/api/register")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let parsed;
        try {
          const json = await request.json();
          parsed = Body.parse(json);
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Invalid request body" },
            { status: 400 },
          );
        }

        const { base, key } = getF1Config();
        if (!key) {
          return Response.json(
            {
              error:
                "Server is missing BACKEND_INTERNAL_API_KEY — add it in Project Settings → Secrets.",
            },
            { status: 503 },
          );
        }

        try {
          const upstream = await fetch(`${base}/api/auth/register/`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-API-Key": key,
            },
            body: JSON.stringify({ email: parsed.email }),
          });
          const text = await upstream.text();
          return new Response(text, {
            status: upstream.status,
            headers: {
              "Content-Type":
                upstream.headers.get("content-type") ?? "application/json",
            },
          });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Upstream request failed" },
            { status: 502 },
          );
        }
      },
    },
  },
});