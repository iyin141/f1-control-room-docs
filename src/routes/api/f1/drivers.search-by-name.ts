import { createFileRoute } from "@tanstack/react-router";
import { DriverSearchByNameResponseSchema } from "@/schemas/f1/drivers";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/drivers/search-by-name")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const q = url.searchParams.get("q") ?? "";
        if (q.length < 2) return badRequest("q query param must be at least 2 characters");
        const yearRaw = url.searchParams.get("year");
        const year = yearRaw ? parseIntParam(yearRaw) : null;
        return proxyF1("/api/drivers/search-by-name/", DriverSearchByNameResponseSchema, {
          query: { q, year: year ?? undefined },
        });
      },
    },
  },
});