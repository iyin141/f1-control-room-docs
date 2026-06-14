import { z } from "zod";
import { ReadinessSchema, exampleReadiness } from "./common";

export const QualifyingResultSchema = z
  .object({
    position: z.number().int().positive(),
    driver_code: z.string().optional(),
    driver_name: z.string().optional(),
    team: z.string().optional(),
    q1: z.string().nullable().optional(),
    q2: z.string().nullable().optional(),
    q3: z.string().nullable().optional(),
  })
  .passthrough();
export type QualifyingResult = z.infer<typeof QualifyingResultSchema>;

export const RaceResultSchema = z
  .object({
    position: z.number().int().positive().nullable(),
    driver_code: z.string().optional(),
    driver_name: z.string().optional(),
    team: z.string().optional(),
    points: z.number().nonnegative().optional(),
    grid: z.number().int().optional(),
    status: z.string().optional(),
    time: z.string().nullable().optional(),
  })
  .passthrough();
export type RaceResult = z.infer<typeof RaceResultSchema>;

export const PracticeResultSchema = z
  .object({
    driver_code: z.string(),
    driver_name: z.string().optional(),
    lap_time: z.string().nullable().optional(),
    laps: z.number().int().optional(),
  })
  .passthrough();
export type PracticeResult = z.infer<typeof PracticeResultSchema>;

export const RaceResultsResponseSchema = z
  .object({
    year: z.number().int(),
    round: z.number().int(),
    results: z
      .object({
        qualifying: z.array(QualifyingResultSchema).optional(),
        race: z.array(RaceResultSchema).optional(),
      })
      .passthrough(),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type RaceResultsResponse = z.infer<typeof RaceResultsResponseSchema>;

export const QualifyingResponseSchema = z
  .object({
    year: z.number().int(),
    round: z.number().int(),
    qualifying: z.array(QualifyingResultSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type QualifyingResponse = z.infer<typeof QualifyingResponseSchema>;

export const PracticeResponseSchema = z
  .object({
    year: z.number().int(),
    round: z.number().int(),
    session: z.string(),
    practice: z.array(PracticeResultSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type PracticeResponse = z.infer<typeof PracticeResponseSchema>;

export const SprintResultSchema = z
  .object({
    position: z.number().int().nullable().optional(),
    driver_code: z.string().optional(),
    driver_name: z.string().optional(),
    team: z.string().optional(),
    points: z.number().nonnegative().optional(),
    grid: z.number().int().optional(),
    status: z.string().optional(),
    time: z.string().nullable().optional(),
  })
  .passthrough();
export type SprintResult = z.infer<typeof SprintResultSchema>;

export const SprintResponseSchema = z
  .object({
    year: z.number().int(),
    round: z.number().int(),
    sprint: z.array(SprintResultSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type SprintResponse = z.infer<typeof SprintResponseSchema>;

export const SprintShootoutResponseSchema = z
  .object({
    year: z.number().int(),
    round: z.number().int(),
    sprint_shootout: z.array(QualifyingResultSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type SprintShootoutResponse = z.infer<typeof SprintShootoutResponseSchema>;

export const exampleRaceResults: RaceResultsResponse = {
  year: 2024,
  round: 1,
  results: {
    qualifying: [{ position: 1, driver_code: "VER", driver_name: "Max Verstappen", q3: "1:29.179" }],
    race: [{ position: 1, driver_code: "VER", driver_name: "Max Verstappen", points: 25, grid: 1, status: "Finished" }],
  },
  readiness: exampleReadiness,
};

export const exampleQualifying: QualifyingResponse = {
  year: 2024,
  round: 1,
  qualifying: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", q1: "1:30.031", q2: "1:29.374", q3: "1:29.179" },
  ],
  readiness: exampleReadiness,
};

export const examplePractice: PracticeResponse = {
  year: 2024,
  round: 1,
  session: "FP1",
  practice: [{ driver_code: "VER", driver_name: "Max Verstappen", lap_time: "1:31.000", laps: 22 }],
  readiness: exampleReadiness,
};

export const exampleSprint: SprintResponse = {
  year: 2024,
  round: 5,
  sprint: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", points: 8, grid: 1, status: "Finished" },
  ],
  readiness: exampleReadiness,
};

export const exampleSprintShootout: SprintShootoutResponse = {
  year: 2024,
  round: 5,
  sprint_shootout: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", q1: "1:30.500", q2: "1:30.020", q3: "1:29.780" },
  ],
  readiness: exampleReadiness,
};