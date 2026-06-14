import { z } from "zod";

const MetaSchema = z.record(z.string(), z.unknown()).optional();
const FiltersSchema = z.record(z.string(), z.unknown()).optional();

function envelope<T extends z.ZodTypeAny>(data: T) {
  return z
    .object({
      meta: MetaSchema,
      filters_applied: FiltersSchema,
      data: data,
    })
    .passthrough();
}

export const LapAnalysisResponseSchema = envelope(
  z.array(
    z
      .object({
        driver_code: z.string(),
        lap_number: z.number().int(),
        lap_time: z.string().nullable().optional(),
        compound: z.string().optional(),
      })
      .passthrough(),
  ),
);
export type LapAnalysisResponse = z.infer<typeof LapAnalysisResponseSchema>;

export const StintAnalysisResponseSchema = envelope(
  z.array(
    z
      .object({
        driver_code: z.string(),
        stint: z.number().int(),
        compound: z.string().optional(),
        laps: z.number().int().optional(),
        average_lap: z.string().nullable().optional(),
      })
      .passthrough(),
  ),
);
export type StintAnalysisResponse = z.infer<typeof StintAnalysisResponseSchema>;

export const PaceAnalysisResponseSchema = envelope(
  z.array(
    z
      .object({
        driver_code: z.string(),
        median_lap: z.string().nullable().optional(),
        clean_air_pace: z.string().nullable().optional(),
      })
      .passthrough(),
  ),
);
export type PaceAnalysisResponse = z.infer<typeof PaceAnalysisResponseSchema>;

export const TyreStrategyResponseSchema = envelope(
  z.array(
    z
      .object({
        driver_code: z.string(),
        stints: z
          .array(
            z
              .object({
                compound: z.string(),
                start_lap: z.number().int(),
                end_lap: z.number().int(),
              })
              .passthrough(),
          )
          .optional(),
      })
      .passthrough(),
  ),
);
export type TyreStrategyResponse = z.infer<typeof TyreStrategyResponseSchema>;

export const SectorAnalysisResponseSchema = envelope(
  z.array(
    z
      .object({
        driver_code: z.string(),
        sector1: z.string().nullable().optional(),
        sector2: z.string().nullable().optional(),
        sector3: z.string().nullable().optional(),
        ideal_lap: z.string().nullable().optional(),
      })
      .passthrough(),
  ),
);
export type SectorAnalysisResponse = z.infer<typeof SectorAnalysisResponseSchema>;

export const TelemetryAnalysisResponseSchema = envelope(z.unknown());
export type TelemetryAnalysisResponse = z.infer<typeof TelemetryAnalysisResponseSchema>;

export const TelemetryOverlayResponseSchema = envelope(z.unknown());
export type TelemetryOverlayResponse = z.infer<typeof TelemetryOverlayResponseSchema>;

export const TelemetrySummaryResponseSchema = envelope(z.unknown());
export type TelemetrySummaryResponse = z.infer<typeof TelemetrySummaryResponseSchema>;

export const exampleLapAnalysis: LapAnalysisResponse = {
  meta: { year: 2024, round: 1, total_laps: 57 },
  filters_applied: { driver_code: null },
  data: [
    { driver_code: "VER", lap_number: 1, lap_time: "1:35.123", compound: "SOFT" },
    { driver_code: "VER", lap_number: 2, lap_time: "1:33.812", compound: "SOFT" },
  ],
};

export const exampleStintAnalysis: StintAnalysisResponse = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [{ driver_code: "HAM", stint: 1, compound: "MEDIUM", laps: 18, average_lap: "1:34.502" }],
};

export const examplePaceAnalysis: PaceAnalysisResponse = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [{ driver_code: "VER", median_lap: "1:34.211", clean_air_pace: "1:33.802" }],
};

export const exampleTyreStrategy: TyreStrategyResponse = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [
    {
      driver_code: "VER",
      stints: [
        { compound: "SOFT", start_lap: 1, end_lap: 18 },
        { compound: "HARD", start_lap: 19, end_lap: 57 },
      ],
    },
  ],
};

export const exampleSectorAnalysis: SectorAnalysisResponse = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [
    { driver_code: "VER", sector1: "29.812", sector2: "37.901", sector3: "25.498", ideal_lap: "1:33.211" },
  ],
};

export const exampleTelemetry: TelemetryAnalysisResponse = {
  meta: { year: 2024, round: 1, session: "R", row_count: 602, limit_max: 3000, can_proceed: true, available_data: [], unavailable_data: [], message: null, warnings: [] },
  filters_applied: { driver: "HAM", lap: 1, limit_points: 1000, stride: 1, sector_start: null, sector_end: null },
  data: [
    {
      driver_code: "HAM",
      lap_number: 1,
      sector: 1,
      time_seconds: 1.234,
      distance_m: 50.5,
      speed_kph: 240,
      throttle_pct: 100,
      brake: false,
      rpm: 11500,
      gear: 7
    }
  ]
};

export const exampleTelemetryOverlay: TelemetryOverlayResponse = {
  meta: { year: 2024, round: 1, session: "R", row_count: 602, limit_max: 3000, can_proceed: true, available_data: ["telemetry_overlay_persisted"], unavailable_data: [], message: null, warnings: [] },
  filters_applied: { driver_a: "HAM", driver_b: "VER", lap_a: 1, lap_b: 1, limit_points: 1000, stride: 1, sector_start: null, sector_end: null },
  traces: [
    {
      driver: "HAM",
      lap: 1,
      data: [
        {
          distance_m: 50.5,
          speed_kph: 240,
          throttle_pct: 100,
          brake: false,
          gear: 7,
          rpm: 11500
        }
      ]
    },
    {
      driver: "VER",
      lap: 1,
      data: [
        {
          distance_m: 50.5,
          speed_kph: 238,
          throttle_pct: 100,
          brake: false,
          gear: 7,
          rpm: 11400
        }
      ]
    }
  ]
};

export const exampleTelemetrySummary: TelemetrySummaryResponse = {
  meta: { year: 2024, round: 1, session: "R", row_count: 2, limit_max: 3000, can_proceed: true, available_data: [], unavailable_data: [], message: null, warnings: [] },
  filters_applied: { driver: null, lap: 1, stride: 1, sector_start: null, sector_end: null },
  summary: [
    {
      driver_code: "HAM",
      lap_number: 1,
      max_speed_kph: 320.5,
      braking_zones: 8,
      throttle_on_percentage: 68.4,
      samples: 602
    },
    {
      driver_code: "VER",
      lap_number: 1,
      max_speed_kph: 321.2,
      braking_zones: 8,
      throttle_on_percentage: 69.1,
      samples: 604
    }
  ]
};