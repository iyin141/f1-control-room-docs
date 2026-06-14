import { createFileRoute } from "@tanstack/react-router";
import { UnifiedFullSessionResponseSchema } from "@/schemas/f1/unified";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/unified/races/$year/$round/full-session")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(
          `/api/unified/races/${year}/${round}/full-session/`,
          UnifiedFullSessionResponseSchema,
        );
      },
    },
  },
});