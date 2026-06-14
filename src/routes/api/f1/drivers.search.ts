import { createFileRoute } from "@tanstack/react-router";
import { DriverListResponseSchema } from "@/schemas/f1/drivers";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/drivers/search")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const yearRaw = url.searchParams.get("year");
        const year = parseIntParam(yearRaw ?? undefined);
        if (year === null) return badRequest("year query param is required");
        return proxyF1("/api/drivers/search/", DriverListResponseSchema, { query: { year } });
      },
    },
  },
});