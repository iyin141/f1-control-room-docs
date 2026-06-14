import { createFileRoute } from "@tanstack/react-router";

import { getF1Config } from "../../lib/f1/config.server";
export const Route = createFileRoute("/api/proxy/$")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const splat = (params as { _splat?: string })._splat ?? "";
        const url = new URL(request.url);
        const search = url.search;
        const cleanPath = splat.replace(/^\/+/, "");
        const trailing = cleanPath.endsWith("/") ? "" : "/";
        const { base, key } = getF1Config();
        const target = `${base}/api/${cleanPath}${trailing}${search}`;

        const apiKey = request.headers.get("X-API-Key") || key;
        try {
          const upstream = await fetch(target, {
            method: "GET",
            headers: apiKey ? { "X-API-Key": apiKey } : {},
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