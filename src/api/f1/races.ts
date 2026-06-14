import {
  RaceScheduleResponseSchema,
  RaceDetailResponseSchema,
  type RaceScheduleResponse,
  type RaceDetailResponse,
} from "@/schemas/f1/races";
import { f1Fetch } from "./client";

export function getRaceSchedule(year: number): Promise<RaceScheduleResponse> {
  return f1Fetch(`/races/${year}`, RaceScheduleResponseSchema);
}

export function getRaceDetail(year: number, round: number): Promise<RaceDetailResponse> {
  return f1Fetch(`/races/${year}/${round}`, RaceDetailResponseSchema);
}