import { z } from "zod";
import { ReadinessSchema, exampleReadiness } from "./common";

export const DriverStandingSchema = z
  .object({
    position: z.number().int().positive(),
    driver_code: z.string(),
    driver_name: z.string().optional(),
    team: z.string().optional(),
    points: z.number().nonnegative(),
    wins: z.number().int().nonnegative().optional(),
  })
  .passthrough();
export type DriverStanding = z.infer<typeof DriverStandingSchema>;

export const DriverStandingsResponseSchema = z
  .object({
    year: z.number().int(),
    standings: z.array(DriverStandingSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type DriverStandingsResponse = z.infer<typeof DriverStandingsResponseSchema>;

export const DriverCareerResponseSchema = z
  .object({
    driver_code: z.string(),
    career_summary: z
      .object({
        seasons: z.array(z.unknown()).optional(),
        total_wins: z.number().int().nonnegative().optional(),
        total_podiums: z.number().int().nonnegative().optional(),
        total_points: z.number().nonnegative().optional(),
      })
      .passthrough()
      .optional(),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type DriverCareerResponse = z.infer<typeof DriverCareerResponseSchema>;

export const DriverSeasonRaceSchema = z
  .object({
    round: z.number().int().positive(),
    name: z.string().optional(),
    position: z.number().int().nullable().optional(),
    points: z.number().optional(),
  })
  .passthrough();

export const DriverSeasonResponseSchema = z
  .object({
    driver_code: z.string(),
    year: z.number().int(),
    races: z.array(DriverSeasonRaceSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type DriverSeasonResponse = z.infer<typeof DriverSeasonResponseSchema>;

export const DriverListItemSchema = z
  .object({
    driver_code: z.string(),
    driver_name: z.string(),
    team: z.string().optional(),
  })
  .passthrough();

export const DriverListResponseSchema = z.array(DriverListItemSchema);
export type DriverListResponse = z.infer<typeof DriverListResponseSchema>;

export const DriverSearchByNameResultSchema = z
  .object({
    driver_code: z.string(),
    driver_name: z.string(),
    year: z.number().int().optional(),
  })
  .passthrough();

export const DriverSearchByNameResponseSchema = z.array(DriverSearchByNameResultSchema);
export type DriverSearchByNameResponse = z.infer<typeof DriverSearchByNameResponseSchema>;

export const exampleDriverStandings: DriverStandingsResponse = {
  year: 2024,
  standings: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", points: 438, wins: 9 },
    { position: 2, driver_code: "NOR", driver_name: "Lando Norris", team: "McLaren", points: 374, wins: 4 },
    { position: 3, driver_code: "LEC", driver_name: "Charles Leclerc", team: "Ferrari", points: 356, wins: 3 },
  ],
  readiness: exampleReadiness,
};

export const exampleDriverCareer: DriverCareerResponse = {
  driver_code: "HAM",
  career_summary: { total_wins: 103, total_podiums: 202, total_points: 4753 },
  readiness: exampleReadiness,
};

export const exampleDriverSeason: DriverSeasonResponse = {
  driver_code: "LEC",
  year: 2024,
  races: [
    { round: 1, name: "Bahrain Grand Prix", position: 4, points: 12 },
    { round: 2, name: "Saudi Arabian Grand Prix", position: 3, points: 15 },
  ],
  readiness: exampleReadiness,
};

export const exampleDriverList: DriverListResponse = [
  { driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing" },
  { driver_code: "HAM", driver_name: "Lewis Hamilton", team: "Mercedes" },
  { driver_code: "LEC", driver_name: "Charles Leclerc", team: "Ferrari" },
];

export const exampleDriverSearchByName: DriverSearchByNameResponse = [
  { driver_code: "VER", driver_name: "Max Verstappen", year: 2024 },
];