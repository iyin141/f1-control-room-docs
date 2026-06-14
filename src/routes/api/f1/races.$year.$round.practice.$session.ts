import { createFileRoute } from "@tanstack/react-router";
import { PracticeResponseSchema } from "@/schemas/f1/results";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/races/$year/$round/practice/$session")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        const session = params.session;
        if (year === null || round === null) return badRequest("year and round must be integers");
        if (!session) return badRequest("session is required (e.g. FP1, FP2, FP3)");
        return proxyF1(
          `/api/races/${year}/${round}/practice/${encodeURIComponent(session)}/`,
          PracticeResponseSchema,
        );
      },
    },
  },
});