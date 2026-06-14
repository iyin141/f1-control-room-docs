import {
  UnifiedFullSessionResponseSchema,
  WeatherResponseSchema,
  PitStopsResponseSchema,
  IncidentsResponseSchema,
  PositionsResponseSchema,
  DRSResponseSchema,
  TrackStatusResponseSchema,
  type UnifiedFullSessionResponse,
  type WeatherResponse,
  type PitStopsResponse,
  type IncidentsResponse,
  type PositionsResponse,
  type DRSResponse,
  type TrackStatusResponse,
} from "@/schemas/f1/unified";
import { f1Fetch } from "./client";

export function getUnifiedFullSession(
  year: number,
  round: number,
): Promise<UnifiedFullSessionResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/full-session`, UnifiedFullSessionResponseSchema);
}

export function getWeather(year: number, round: number): Promise<WeatherResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/weather`, WeatherResponseSchema);
}

export function getPitStops(year: number, round: number): Promise<PitStopsResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/pit-stops`, PitStopsResponseSchema);
}

export function getIncidents(year: number, round: number): Promise<IncidentsResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/incidents`, IncidentsResponseSchema);
}

export function getPositions(year: number, round: number): Promise<PositionsResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/positions`, PositionsResponseSchema);
}

export function getDRS(year: number, round: number): Promise<DRSResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/drs`, DRSResponseSchema);
}

export function getTrackStatus(year: number, round: number): Promise<TrackStatusResponse> {
  return f1Fetch(`/unified/races/${year}/${round}/track-status`, TrackStatusResponseSchema);
}