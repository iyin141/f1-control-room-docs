import {
  DriverStandingsResponseSchema,
  DriverCareerResponseSchema,
  DriverSeasonResponseSchema,
  DriverListResponseSchema,
  DriverSearchByNameResponseSchema,
  type DriverStandingsResponse,
  type DriverCareerResponse,
  type DriverSeasonResponse,
  type DriverListResponse,
  type DriverSearchByNameResponse,
} from "@/schemas/f1/drivers";
import { f1Fetch } from "./client";

export function getDriverStandings(year: number): Promise<DriverStandingsResponse> {
  return f1Fetch(`/drivers/${year}`, DriverStandingsResponseSchema);
}

export function getDriverCareer(driverCode: string): Promise<DriverCareerResponse> {
  return f1Fetch(`/drivers/${encodeURIComponent(driverCode)}/career`, DriverCareerResponseSchema);
}

export function getDriverSeason(driverCode: string, year: number): Promise<DriverSeasonResponse> {
  return f1Fetch(
    `/drivers/${encodeURIComponent(driverCode)}/${year}`,
    DriverSeasonResponseSchema,
  );
}

export function searchDrivers(year: number): Promise<DriverListResponse> {
  return f1Fetch("/drivers/search", DriverListResponseSchema, { year });
}

export function searchDriversByName(
  query: string,
  year?: number,
): Promise<DriverSearchByNameResponse> {
  return f1Fetch("/drivers/search-by-name", DriverSearchByNameResponseSchema, { q: query, year });
}