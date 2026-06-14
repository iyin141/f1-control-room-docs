import { z } from "zod";

export const ReadinessSchema = z
  .object({
    can_proceed: z.boolean().optional(),
    available_data: z.array(z.string()).optional(),
    missing: z.array(z.string()).optional(),
    message: z.string().optional(),
  })
  .passthrough();

export type Readiness = z.infer<typeof ReadinessSchema>;

export const ErrorResponseSchema = z.object({
  error: z.string(),
  message: z.string().optional(),
});

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>;

export const exampleReadiness: Readiness = {
  can_proceed: true,
  available_data: ["season_breakdown", "race_results"],
};