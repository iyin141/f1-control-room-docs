import {
  ConstructorStandingsResponseSchema,
  type ConstructorStandingsResponse,
} from "@/schemas/f1/constructors";
import { f1Fetch } from "./client";

export function getConstructorStandings(year: number): Promise<ConstructorStandingsResponse> {
  return f1Fetch(`/constructors/${year}`, ConstructorStandingsResponseSchema);
}