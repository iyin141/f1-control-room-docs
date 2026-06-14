import { createFileRoute } from "@tanstack/react-router";
import { TelemetryOverlayResponseSchema } from "@/schemas/f1/analysis";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/analysis/races/$year/$round/telemetry/overlay")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        const url = new URL(request.url);
        return proxyF1(
          `/api/analysis/races/${year}/${round}/telemetry/overlay/`,
          TelemetryOverlayResponseSchema,
          {
            query: {
              drivers: url.searchParams.get("drivers") ?? undefined,
              lap: url.searchParams.get("lap") ?? undefined,
            },
          },
        );
      },
    },
  },
});