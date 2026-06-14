import {
  LapAnalysisResponseSchema,
  StintAnalysisResponseSchema,
  PaceAnalysisResponseSchema,
  TyreStrategyResponseSchema,
  SectorAnalysisResponseSchema,
  TelemetryAnalysisResponseSchema,
  TelemetryOverlayResponseSchema,
  TelemetrySummaryResponseSchema,
  type LapAnalysisResponse,
  type StintAnalysisResponse,
  type PaceAnalysisResponse,
  type TyreStrategyResponse,
  type SectorAnalysisResponse,
  type TelemetryAnalysisResponse,
  type TelemetryOverlayResponse,
  type TelemetrySummaryResponse,
} from "@/schemas/f1/analysis";
import { f1Fetch } from "./client";

export function getLapAnalysis(year: number, round: number): Promise<LapAnalysisResponse> {
  return f1Fetch(`/analysis/races/${year}/${round}/laps`, LapAnalysisResponseSchema);
}

export function getStintAnalysis(year: number, round: number): Promise<StintAnalysisResponse> {
  return f1Fetch(`/analysis/races/${year}/${round}/stints`, StintAnalysisResponseSchema);
}

export function getPaceAnalysis(year: number, round: number): Promise<PaceAnalysisResponse> {
  return f1Fetch(`/analysis/races/${year}/${round}/pace`, PaceAnalysisResponseSchema);
}

export function getTyreStrategy(year: number, round: number): Promise<TyreStrategyResponse> {
  return f1Fetch(`/analysis/races/${year}/${round}/tyre-strategy`, TyreStrategyResponseSchema);
}

export function getSectorAnalysis(
  year: number,
  round: number,
): Promise<SectorAnalysisResponse> {
  return f1Fetch(
    `/analysis/races/${year}/${round}/sector-analysis`,
    SectorAnalysisResponseSchema,
  );
}

export function getTelemetry(
  year: number,
  round: number,
  opts?: { driver_code?: string; lap?: number; channels?: string },
): Promise<TelemetryAnalysisResponse> {
  return f1Fetch(
    `/analysis/races/${year}/${round}/telemetry`,
    TelemetryAnalysisResponseSchema,
    opts,
  );
}

export function getTelemetryOverlay(
  year: number,
  round: number,
  opts?: { drivers?: string; lap?: number },
): Promise<TelemetryOverlayResponse> {
  return f1Fetch(
    `/analysis/races/${year}/${round}/telemetry/overlay`,
    TelemetryOverlayResponseSchema,
    opts,
  );
}

export function getTelemetrySummary(
  year: number,
  round: number,
  opts?: { driver_code?: string },
): Promise<TelemetrySummaryResponse> {
  return f1Fetch(
    `/analysis/races/${year}/${round}/telemetry/summary`,
    TelemetrySummaryResponseSchema,
    opts,
  );
}