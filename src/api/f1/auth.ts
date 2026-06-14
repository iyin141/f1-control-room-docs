import { MeResponseSchema, type MeResponse } from "@/schemas/f1/auth";
import { f1Fetch } from "./client";

/** GET /api/auth/me/ — current key tier, request count, quota window. */
export function getMe(): Promise<MeResponse> {
  return f1Fetch("/auth/me", MeResponseSchema);
}