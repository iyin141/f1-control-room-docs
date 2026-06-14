import { z } from "zod";
import { ReadinessSchema, exampleReadiness } from "./common";

export const UnifiedFullSessionResponseSchema = z
  .object({
    meta: z.record(z.string(), z.unknown()).optional(),
    positions: z.unknown().optional(),
    telemetry: z.unknown().optional(),
    incidents: z.unknown().optional(),
    readiness: ReadinessSchema.optional(),
  })
  .passthrough();
export type UnifiedFullSessionResponse = z.infer<typeof UnifiedFullSessionResponseSchema>;

export const exampleUnifiedFullSession: UnifiedFullSessionResponse = {
  meta: { year: 2024, round: 1, session: "race" },
  positions: [{ lap: 1, order: ["VER", "LEC", "RUS"] }],
  telemetry: { samples: 184321 },
  incidents: [{ lap: 18, type: "vsc" }],
  readiness: exampleReadiness,
};

/** Shared envelope for unified timeline endpoints. */
const TimelineMetaSchema = z
  .object({
    year: z.number().int().describe("Season year."),
    round: z.number().int().describe("Round number."),
    session: z.string().optional().describe("Session id, e.g. R/Q/FP1."),
    row_count: z.number().int().optional().describe("Number of rows in `data`."),
    extracted_at: z.string().optional(),
  })
  .passthrough();

function timelineEnvelope<T extends z.ZodTypeAny>(row: T) {
  return z
    .object({
      meta: TimelineMetaSchema,
      filters_applied: z.record(z.string(), z.unknown()).optional(),
      data: z.array(row),
    })
    .passthrough();
}

// ───────── Weather ─────────
export const WeatherRowSchema = z
  .object({
    time_seconds: z.number().optional().describe("Seconds from session start."),
    air_temp_c: z.number().optional().describe("Air temperature in °C."),
    track_temp_c: z.number().optional().describe("Track surface temperature in °C."),
    humidity_pct: z.number().optional(),
    wind_speed_kph: z.number().optional(),
    wind_direction_deg: z.number().optional(),
    rainfall: z.boolean().optional().describe("Whether rain is detected."),
    pressure_hpa: z.number().optional(),
  })
  .passthrough();
export const WeatherResponseSchema = timelineEnvelope(WeatherRowSchema);
export type WeatherResponse = z.infer<typeof WeatherResponseSchema>;

// ───────── Pit stops ─────────
export const PitStopRowSchema = z
  .object({
    driver_code: z.string().describe("FIA driver code."),
    lap: z.number().int().describe("Lap on which the stop occurred."),
    stop_number: z.number().int().optional(),
    stop_duration_seconds: z.number().optional().describe("Stationary time, seconds."),
    time_gain_loss_seconds: z.number().optional().describe("Estimated net time lost vs. clean lap."),
    compound_out: z.string().optional(),
  })
  .passthrough();
export const PitStopsResponseSchema = timelineEnvelope(PitStopRowSchema);
export type PitStopsResponse = z.infer<typeof PitStopsResponseSchema>;

// ───────── Incidents ─────────
export const IncidentRowSchema = z
  .object({
    lap: z.number().int().optional(),
    time_seconds: z.number().optional(),
    message_type: z.string().optional().describe("Race control message category."),
    flag: z.string().optional().describe("Flag colour, e.g. YELLOW / RED / SC."),
    drivers_involved: z.array(z.string()).optional(),
    message: z.string().optional(),
  })
  .passthrough();
export const IncidentsResponseSchema = timelineEnvelope(IncidentRowSchema);
export type IncidentsResponse = z.infer<typeof IncidentsResponseSchema>;

// ───────── Positions ─────────
export const PositionChangeRowSchema = z
  .object({
    lap: z.number().int(),
    driver_code: z.string(),
    position: z.number().int().optional(),
    position_change: z.number().int().optional().describe("Delta vs previous lap."),
    gap_to_leader_seconds: z.number().optional(),
    interval_seconds: z.number().nullable().optional(),
  })
  .passthrough();
export const PositionsResponseSchema = timelineEnvelope(PositionChangeRowSchema);
export type PositionsResponse = z.infer<typeof PositionsResponseSchema>;

// ───────── DRS ─────────
export const DRSRowSchema = z
  .object({
    lap: z.number().int().optional(),
    driver_code: z.string().optional(),
    drs_available: z.boolean().optional().describe("DRS was enabled in this zone."),
    drs_activated: z.boolean().optional().describe("Driver actually opened DRS."),
    zone: z.string().optional(),
  })
  .passthrough();
export const DRSResponseSchema = timelineEnvelope(DRSRowSchema);
export type DRSResponse = z.infer<typeof DRSResponseSchema>;

// ───────── Track status ─────────
export const TrackStatusRowSchema = z
  .object({
    time_seconds: z.number().optional(),
    lap: z.number().int().optional(),
    status: z.string().describe("e.g. GREEN, YELLOW, SC, VSC, RED."),
    cause: z.string().optional(),
    affected_zone: z.string().optional(),
  })
  .passthrough();
export const TrackStatusResponseSchema = timelineEnvelope(TrackStatusRowSchema);
export type TrackStatusResponse = z.infer<typeof TrackStatusResponseSchema>;

// ───────── Examples ─────────
const exampleEnvelopeMeta = { year: 2024, round: 1, session: "R", row_count: 1, extracted_at: "2024-03-02T15:00:00Z" };

export const exampleWeather: WeatherResponse = {
  meta: exampleEnvelopeMeta,
  filters_applied: {},
  data: [
    { time_seconds: 0, air_temp_c: 24.5, track_temp_c: 32.1, humidity_pct: 41, wind_speed_kph: 8.2, wind_direction_deg: 220, rainfall: false, pressure_hpa: 1013 },
  ],
};

export const examplePitStops: PitStopsResponse = {
  meta: exampleEnvelopeMeta,
  filters_applied: { driver: "VER" },
  data: [{ driver_code: "VER", lap: 17, stop_number: 1, stop_duration_seconds: 2.3, time_gain_loss_seconds: -21.8, compound_out: "HARD" }],
};

export const exampleIncidents: IncidentsResponse = {
  meta: exampleEnvelopeMeta,
  filters_applied: {},
  data: [{ lap: 18, message_type: "FLAG", flag: "VSC", drivers_involved: ["STR"], message: "Virtual Safety Car deployed" }],
};

export const examplePositions: PositionsResponse = {
  meta: exampleEnvelopeMeta,
  filters_applied: { driver: "VER" },
  data: [{ lap: 1, driver_code: "VER", position: 1, position_change: 0, gap_to_leader_seconds: 0, interval_seconds: null }],
};

export const exampleDRS: DRSResponse = {
  meta: exampleEnvelopeMeta,
  filters_applied: { driver: "VER" },
  data: [{ lap: 5, driver_code: "VER", drs_available: true, drs_activated: true, zone: "Z1" }],
};

export const exampleTrackStatus: TrackStatusResponse = {
  meta: exampleEnvelopeMeta,
  filters_applied: {},
  data: [{ time_seconds: 1234.5, lap: 18, status: "VSC", cause: "Debris on track", affected_zone: "Sector 2" }],
};