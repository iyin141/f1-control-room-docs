import { z } from "zod";
import { ReadinessSchema, exampleReadiness } from "./common";

export const RaceSchema = z
  .object({
    round: z.number().int().positive(),
    name: z.string(),
    date: z.string().optional(),
    time: z.string().optional(),
    circuit: z
      .object({
        id: z.string().optional(),
        name: z.string().optional(),
        location: z
          .object({ lat: z.number(), lng: z.number(), country: z.string().optional() })
          .passthrough()
          .optional(),
      })
      .passthrough()
      .optional(),
  })
  .passthrough();
export type Race = z.infer<typeof RaceSchema>;

export const RaceScheduleResponseSchema = z
  .object({
    year: z.number().int(),
    races: z.array(RaceSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type RaceScheduleResponse = z.infer<typeof RaceScheduleResponseSchema>;

export const RaceDetailResponseSchema = z
  .object({
    year: z.number().int(),
    round: z.number().int(),
    name: z.string().optional(),
    sessions: z.record(z.string(), z.unknown()).optional(),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type RaceDetailResponse = z.infer<typeof RaceDetailResponseSchema>;

export const exampleRaceSchedule: RaceScheduleResponse = {
  year: 2024,
  races: [
    {
      round: 1,
      name: "Bahrain Grand Prix",
      date: "2024-03-02",
      circuit: {
        id: "bahrain",
        name: "Bahrain International Circuit",
        location: { lat: 26.0325, lng: 50.5106, country: "BH" },
      },
    },
  ],
  readiness: exampleReadiness,
};

export const exampleRaceDetail: RaceDetailResponse = {
  year: 2024,
  round: 1,
  name: "Bahrain Grand Prix",
  sessions: { fp1: "2024-02-29T11:30:00Z", qualifying: "2024-03-01T16:00:00Z", race: "2024-03-02T15:00:00Z" },
  readiness: exampleReadiness,
};