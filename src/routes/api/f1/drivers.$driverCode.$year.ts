import { createFileRoute } from "@tanstack/react-router";
import { DriverSeasonResponseSchema } from "@/schemas/f1/drivers";
import { badRequest, normalizeDriverCode, parseIntParam, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/drivers/$driverCode/$year")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        if (year === null) return badRequest("year must be an integer");
        const code = normalizeDriverCode(params.driverCode);
        return proxyF1(
          `/api/drivers/${encodeURIComponent(code)}/${year}/`,
          DriverSeasonResponseSchema,
        );
      },
    },
  },
});