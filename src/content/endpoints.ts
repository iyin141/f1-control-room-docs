import type { EndpointsSection } from "./types";

export const ENDPOINT_SECTIONS: EndpointsSection[] = [
  {
    id: "drivers",
    label: "Drivers",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Drivers"],
    title: "Drivers",
    description:
      "Championship standings, career summaries, per-driver season breakdowns, and driver search. Use a 3-letter FIA code (e.g. VER) or a Jolpica driver id.",
    extras: "drivers-callout",
    endpoints: [
      {
        method: "GET",
        path: "/api/drivers/{year}/",
        description: "Driver championship standings for the given season.",
        schemaKey: "drivers.standings",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year (>= 1950)." },
        ],
      },
      {
        method: "GET",
        path: "/api/drivers/{driver_code}/career/",
        description: "Full career summary for a driver.",
        schemaKey: "drivers.career",
        pathParams: [
          {
            name: "driver_code",
            type: "string",
            required: true,
            description:
              "3-letter FIA code (e.g. HAM) or Jolpica driver id. Alphabetic codes are uppercased.",
          },
        ],
      },
      {
        method: "GET",
        path: "/api/drivers/{driver_code}/{year}/",
        description: "Per-season breakdown for a single driver.",
        schemaKey: "drivers.season",
        pathParams: [
          { name: "driver_code", type: "string", required: true, description: "Driver code or Jolpica id." },
          { name: "year", type: "integer", required: true, description: "Season year." },
        ],
      },
      {
        method: "GET",
        path: "/api/drivers/search/",
        description: "All drivers active in a given season.",
        schemaKey: "drivers.list",
        queryParams: [
          { name: "year", type: "integer", required: true, description: "Season year, e.g. 2024." },
        ],
      },
      {
        method: "GET",
        path: "/api/drivers/search-by-name/",
        description: "Search drivers by name (DB-only).",
        schemaKey: "drivers.searchByName",
        queryParams: [
          { name: "q", type: "string", required: true, description: "Query string, min length 2." },
          { name: "year", type: "integer", required: false, description: "Optionally scope to a season." },
        ],
      },
    ],
  },
  {
    id: "races",
    label: "Races",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Races"],
    title: "Races & Schedule",
    description:
      "Season schedule and round-level race detail. All responses include a `readiness` object describing data availability.",
    endpoints: [
      {
        method: "GET",
        path: "/api/races/{year}/",
        description: "Full schedule for a season.",
        schemaKey: "races.schedule",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year (>= 1950)." },
        ],
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/",
        description: "Detail for a single race round, including sessions.",
        schemaKey: "races.detail",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number (1-indexed)." },
        ],
      },
    ],
  },
  {
    id: "results",
    label: "Results",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Results"],
    title: "Results",
    description:
      "Qualifying, race, and practice results for a given round. Responses include a `readiness` object describing what's currently available in the DB.",
    endpoints: [
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/results/",
        description: "Combined qualifying + race results for the round.",
        schemaKey: "results.race",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/qualifying/",
        description: "Qualifying-only results.",
        schemaKey: "results.qualifying",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/practice/{session}/",
        description: "Practice session results (FP1 / FP2 / FP3).",
        schemaKey: "results.practice",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
          { name: "session", type: "string", required: true, description: "Session identifier, e.g. FP1." },
        ],
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/sprint/",
        description: "Sprint race results for the round.",
        schemaKey: "results.sprint",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/sprint-shootout/",
        description: "Sprint shootout (sprint qualifying) results.",
        schemaKey: "results.sprintShootout",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
    ],
  },
  {
    id: "analysis",
    label: "Analysis",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Analysis"],
    title: "Analysis",
    description:
      "Race analysis: lap times, stints, pace, tyre strategy, sector splits, and telemetry. All responses follow the envelope `{ meta, filters_applied, data }`.",
    extras: "telemetry-callout",
    endpoints: [
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/laps/",
        description: "Lap-by-lap timing data.",
        schemaKey: "analysis.laps",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/stints/",
        description: "Stint-level aggregates per driver.",
        schemaKey: "analysis.stints",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/pace/",
        description: "Race pace summary: median lap and clean-air pace per driver.",
        schemaKey: "analysis.pace",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/tyre-strategy/",
        description: "Compound + lap-range breakdown per driver.",
        schemaKey: "analysis.tyreStrategy",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/sector-analysis/",
        description: "Per-sector best splits and ideal lap reconstruction.",
        schemaKey: "analysis.sectorAnalysis",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/telemetry/",
        description: "Streams raw car-data samples. It is highly flexible and can be used to pull telemetry for a single lap, all laps for a single driver, or the entire race across all drivers.",
        schemaKey: "analysis.telemetry",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
        queryParams: [
          { name: "session", type: "string", required: false, description: "Defaults to R (Race). Can be Q, FP1, FP2, FP3." },
          { name: "driver", type: "string", required: false, description: "Filter to one driver. If omitted, returns data for all drivers." },
          { name: "lap", type: "integer", required: false, description: "Single lap number. If omitted, returns all laps for the selected driver(s)." },
          { name: "limit_points", type: "integer", required: false, description: "Maximum number of points to return. Defaults to 1000, but you can request up to 1,000,000 for uncompromised data." },
          { name: "stride", type: "integer", required: false, description: "Downsamples the data by returning every Nth point." },
          { name: "sector_start", type: "integer", required: false, description: "Filter points to only include a specific sector window start (1-3)." },
          { name: "sector_end", type: "integer", required: false, description: "Filter points to only include a specific sector window end (1-3)." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/telemetry/overlay/",
        description: "Makes it easy to compare telemetry between two drivers. It returns separate arrays (traces) for each driver, perfect for plotting on a multi-line chart where distance_m is the X-axis.",
        schemaKey: "analysis.telemetryOverlay",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
        queryParams: [
          { name: "session", type: "string", required: false, description: "Defaults to R (Race)." },
          { name: "driver_a", type: "string", required: true, description: "First 3-letter driver code." },
          { name: "driver_b", type: "string", required: true, description: "Second 3-letter driver code." },
          { name: "lap_a", type: "integer", required: false, description: "Lap number for driver A. If omitted, returns all laps for driver A." },
          { name: "lap_b", type: "integer", required: false, description: "Lap number for driver B. If omitted, returns all laps for driver B." },
          { name: "limit_points", type: "integer", required: false, description: "Maximum number of points to return. Defaults to 1000, but you can request up to 1,000,000 for uncompromised data." },
          { name: "stride", type: "integer", required: false, description: "Downsamples the data by returning every Nth point." },
          { name: "sector_start", type: "integer", required: false, description: "Sector window start (1-3)." },
          { name: "sector_end", type: "integer", required: false, description: "Sector window end (1-3)." },
        ],
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/telemetry/summary/",
        description: "Instead of raw high-frequency points, this endpoint calculates high-level statistics based on the telemetry. It is ideal for UI summary cards (e.g., 'Max Speed Reached').",
        schemaKey: "analysis.telemetrySummary",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
        queryParams: [
          { name: "session", type: "string", required: false, description: "Defaults to R (Race)." },
          { name: "driver", type: "string", required: false, description: "Filter to one driver. If omitted, returns summaries for all drivers." },
          { name: "lap", type: "integer", required: false, description: "The lap number. If omitted, returns summaries for all laps." },
          { name: "stride", type: "integer", required: false, description: "Downsamples the data." },
          { name: "sector_start", type: "integer", required: false, description: "Sector window start (1-3)." },
          { name: "sector_end", type: "integer", required: false, description: "Sector window end (1-3)." },
        ],
      },
    ],
  },
  {
    id: "constructors",
    label: "Constructors",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Constructors"],
    title: "Constructors",
    description: "Constructor championship standings by season.",
    endpoints: [
      {
        method: "GET",
        path: "/api/constructors/{year}/",
        description: "Constructor standings for the given season.",
        schemaKey: "constructors.standings",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year (>= 1950)." },
        ],
      },
    ],
  },
  {
    id: "unified",
    label: "Unified",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Unified"],
    title: "Unified — Timeline",
    description:
      "Aggregated session payloads and granular timeline events (weather, pit stops, incidents, positions, DRS, track status). All timeline responses follow the `{ meta, filters_applied, data }` envelope.",
    endpoints: [
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/full-session/",
        description: "Full-session aggregate for a single round.",
        schemaKey: "unified.fullSession",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/weather/",
        description: "Weather timeline: air/track temp, humidity, wind, rainfall.",
        schemaKey: "unified.weather",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/pit-stops/",
        description: "Pit stop events with duration and net time lost.",
        schemaKey: "unified.pitStops",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/incidents/",
        description: "Race-control incidents (flags, safety car, VSC) and drivers involved.",
        schemaKey: "unified.incidents",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/positions/",
        description: "Lap-by-lap position changes, gap to leader, and intervals.",
        schemaKey: "unified.positions",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/drs/",
        description: "DRS availability and activation events per driver.",
        schemaKey: "unified.drs",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/track-status/",
        description: "Track status timeline (GREEN, YELLOW, SC, VSC, RED).",
        schemaKey: "unified.trackStatus",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
        ],
      },
    ],
  },
];
