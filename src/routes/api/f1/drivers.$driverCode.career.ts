import { createFileRoute } from "@tanstack/react-router";
import { DriverCareerResponseSchema } from "@/schemas/f1/drivers";
import { normalizeDriverCode, proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/drivers/$driverCode/career")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const code = normalizeDriverCode(params.driverCode);
        return proxyF1(`/api/drivers/${encodeURIComponent(code)}/career/`, DriverCareerResponseSchema);
      },
    },
  },
});