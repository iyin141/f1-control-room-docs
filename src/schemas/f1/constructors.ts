import { z } from "zod";
import { ReadinessSchema, exampleReadiness } from "./common";

export const ConstructorSchema = z
  .object({
    position: z.number().int().positive(),
    constructor_name: z.string(),
    points: z.number().nonnegative(),
    wins: z.number().int().nonnegative().optional(),
  })
  .passthrough();
export type Constructor = z.infer<typeof ConstructorSchema>;

export const ConstructorStandingsResponseSchema = z
  .object({
    year: z.number().int(),
    constructors: z.array(ConstructorSchema),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type ConstructorStandingsResponse = z.infer<typeof ConstructorStandingsResponseSchema>;

export const exampleConstructorStandings: ConstructorStandingsResponse = {
  year: 2024,
  constructors: [
    { position: 1, constructor_name: "Red Bull Racing", points: 860, wins: 21 },
    { position: 2, constructor_name: "Ferrari", points: 652, wins: 4 },
    { position: 3, constructor_name: "McLaren", points: 608, wins: 6 },
  ],
  readiness: exampleReadiness,
};