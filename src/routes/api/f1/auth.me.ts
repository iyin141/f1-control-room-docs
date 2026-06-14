import { createFileRoute } from "@tanstack/react-router";
import { MeResponseSchema } from "@/schemas/f1/auth";
import { proxyF1 } from "@/lib/f1/proxy.server";

export const Route = createFileRoute("/api/f1/auth/me")({
  server: {
    handlers: {
      GET: async () => proxyF1("/api/auth/me/", MeResponseSchema),
    },
  },
});