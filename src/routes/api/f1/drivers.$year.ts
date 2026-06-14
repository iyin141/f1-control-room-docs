import { createFileRoute } from "@tanstack/react-router";
import { DriverStandingsResponseSchema } from "@/schemas/f1/drivers";
import { badRequest, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/drivers/$year")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        if (year === null || year < 1950)
          return badRequest("year must be an integer >= 1950");
        return proxyF1(`/api/drivers/${year}/`, DriverStandingsResponseSchema);
      },
    },
  },
});