import { createFileRoute } from "@tanstack/react-router";
import { SectorAnalysisResponseSchema } from "@/schemas/f1/analysis";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/analysis/races/$year/$round/sector-analysis")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(
          `/api/analysis/races/${year}/${round}/sector-analysis/`,
          SectorAnalysisResponseSchema,
        );
      },
    },
  },
});