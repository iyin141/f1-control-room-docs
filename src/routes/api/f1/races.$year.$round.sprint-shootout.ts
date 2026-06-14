import { createFileRoute } from "@tanstack/react-router";
import { SprintShootoutResponseSchema } from "@/schemas/f1/results";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/races/$year/$round/sprint-shootout")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/races/${year}/${round}/sprint-shootout/`, SprintShootoutResponseSchema);
      },
    },
  },
});