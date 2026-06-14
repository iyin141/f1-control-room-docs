import {
  RaceResultsResponseSchema,
  QualifyingResponseSchema,
  PracticeResponseSchema,
  SprintResponseSchema,
  SprintShootoutResponseSchema,
  type RaceResultsResponse,
  type QualifyingResponse,
  type PracticeResponse,
  type SprintResponse,
  type SprintShootoutResponse,
} from "@/schemas/f1/results";
import { f1Fetch } from "./client";

export function getRaceResults(year: number, round: number): Promise<RaceResultsResponse> {
  return f1Fetch(`/races/${year}/${round}/results`, RaceResultsResponseSchema);
}

export function getQualifying(year: number, round: number): Promise<QualifyingResponse> {
  return f1Fetch(`/races/${year}/${round}/qualifying`, QualifyingResponseSchema);
}

export function getPractice(
  year: number,
  round: number,
  session: string,
): Promise<PracticeResponse> {
  return f1Fetch(
    `/races/${year}/${round}/practice/${encodeURIComponent(session)}`,
    PracticeResponseSchema,
  );
}

export function getSprint(year: number, round: number): Promise<SprintResponse> {
  return f1Fetch(`/races/${year}/${round}/sprint`, SprintResponseSchema);
}

export function getSprintShootout(
  year: number,
  round: number,
): Promise<SprintShootoutResponse> {
  return f1Fetch(`/races/${year}/${round}/sprint-shootout`, SprintShootoutResponseSchema);
}