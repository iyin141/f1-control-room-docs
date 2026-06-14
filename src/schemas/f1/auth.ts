import { z } from "zod";
import { ReadinessSchema, exampleReadiness } from "./common";

export const RegisterResponseSchema = z
  .object({
    message: z.string(),
    email: z.string().email(),
    api_key: z.string(),
  })
  .passthrough();
export type RegisterResponse = z.infer<typeof RegisterResponseSchema>;

export const MeResponseSchema = z
  .object({
    api_key: z.string().optional(),
    tier: z.string(),
    request_count: z.number().int().nonnegative(),
    quota_window: z.string().optional(),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type MeResponse = z.infer<typeof MeResponseSchema>;

export const exampleMeResponse: MeResponse = {
  api_key: "00000000-0000-0000-0000-000000000000",
  tier: "free",
  request_count: 12,
  quota_window: "2026-06-01T00:00:00Z",
  readiness: exampleReadiness,
};

export const exampleRegisterResponse: RegisterResponse = {
  message: "created",
  email: "you@example.com",
  api_key: "00000000-0000-0000-0000-000000000000",
};