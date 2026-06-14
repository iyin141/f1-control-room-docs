import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { c as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { e as exampleTrackStatus, a as exampleDRS, b as examplePositions, c as exampleIncidents, d as examplePitStops, f as exampleWeather, g as exampleUnifiedFullSession, h as exampleConstructorStandings, i as exampleTelemetrySummary, j as exampleTelemetryOverlay, k as exampleTelemetry, l as exampleSectorAnalysis, m as exampleTyreStrategy, n as examplePaceAnalysis, o as exampleStintAnalysis, p as exampleLapAnalysis, q as exampleSprintShootout, r as exampleSprint, s as examplePractice, t as exampleQualifying, u as exampleRaceResults, v as exampleRaceDetail, w as exampleRaceSchedule, x as exampleDriverSearchByName, y as exampleDriverList, z as exampleDriverSeason, A as exampleDriverCareer, B as exampleDriverStandings, C as exampleMeResponse, T as TrackStatusResponseSchema, D as DRSResponseSchema, P as PositionsResponseSchema, I as IncidentsResponseSchema, E as PitStopsResponseSchema, W as WeatherResponseSchema, U as UnifiedFullSessionResponseSchema, F as ConstructorStandingsResponseSchema, G as TelemetrySummaryResponseSchema, H as TelemetryOverlayResponseSchema, J as TelemetryAnalysisResponseSchema, S as SectorAnalysisResponseSchema, K as TyreStrategyResponseSchema, L as PaceAnalysisResponseSchema, M as StintAnalysisResponseSchema, N as LapAnalysisResponseSchema, O as SprintShootoutResponseSchema, Q as SprintResponseSchema, R as PracticeResponseSchema, V as QualifyingResponseSchema, X as RaceResultsResponseSchema, Y as RaceDetailResponseSchema, Z as RaceScheduleResponseSchema, _ as DriverSearchByNameResponseSchema, $ as DriverListResponseSchema, a0 as DriverSeasonResponseSchema, a1 as DriverCareerResponseSchema, a2 as DriverStandingsResponseSchema, a3 as MeResponseSchema } from "./router-CWIBYHDc.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { R as Root, P as Portal, C as Content, a as Close, O as Overlay, T as Title, D as Description } from "../_libs/radix-ui__react-dialog.mjs";
import { L as LoaderCircle, X, C as Check, a as Copy } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zod.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/radix-ui__primitive.mjs";
import "../_libs/radix-ui__react-compose-refs.mjs";
import "../_libs/radix-ui__react-context.mjs";
import "../_libs/radix-ui__react-id.mjs";
import "../_libs/@radix-ui/react-use-layout-effect+[...].mjs";
import "../_libs/@radix-ui/react-use-controllable-state+[...].mjs";
import "../_libs/@radix-ui/react-dismissable-layer+[...].mjs";
import "../_libs/radix-ui__react-primitive.mjs";
import "../_libs/radix-ui__react-slot.mjs";
import "../_libs/@radix-ui/react-use-callback-ref+[...].mjs";
import "../_libs/@radix-ui/react-use-escape-keydown+[...].mjs";
import "../_libs/radix-ui__react-focus-scope.mjs";
import "../_libs/radix-ui__react-portal.mjs";
import "../_libs/radix-ui__react-presence.mjs";
import "../_libs/radix-ui__react-focus-guards.mjs";
import "../_libs/react-remove-scroll.mjs";
import "tslib";
import "../_libs/react-remove-scroll-bar.mjs";
import "../_libs/react-style-singleton.mjs";
import "../_libs/get-nonce.mjs";
import "../_libs/use-sidecar.mjs";
import "../_libs/use-callback-ref.mjs";
import "../_libs/aria-hidden.mjs";
const ENDPOINT_SECTIONS = [
  {
    id: "drivers",
    label: "Drivers",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Drivers"],
    title: "Drivers",
    description: "Championship standings, career summaries, per-driver season breakdowns, and driver search. Use a 3-letter FIA code (e.g. VER) or a Jolpica driver id.",
    extras: "drivers-callout",
    endpoints: [
      {
        method: "GET",
        path: "/api/drivers/{year}/",
        description: "Driver championship standings for the given season.",
        schemaKey: "drivers.standings",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year (>= 1950)." }
        ]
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
            description: "3-letter FIA code (e.g. HAM) or Jolpica driver id. Alphabetic codes are uppercased."
          }
        ]
      },
      {
        method: "GET",
        path: "/api/drivers/{driver_code}/{year}/",
        description: "Per-season breakdown for a single driver.",
        schemaKey: "drivers.season",
        pathParams: [
          { name: "driver_code", type: "string", required: true, description: "Driver code or Jolpica id." },
          { name: "year", type: "integer", required: true, description: "Season year." }
        ]
      },
      {
        method: "GET",
        path: "/api/drivers/search/",
        description: "All drivers active in a given season.",
        schemaKey: "drivers.list",
        queryParams: [
          { name: "year", type: "integer", required: true, description: "Season year, e.g. 2024." }
        ]
      },
      {
        method: "GET",
        path: "/api/drivers/search-by-name/",
        description: "Search drivers by name (DB-only).",
        schemaKey: "drivers.searchByName",
        queryParams: [
          { name: "q", type: "string", required: true, description: "Query string, min length 2." },
          { name: "year", type: "integer", required: false, description: "Optionally scope to a season." }
        ]
      }
    ]
  },
  {
    id: "races",
    label: "Races",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Races"],
    title: "Races & Schedule",
    description: "Season schedule and round-level race detail. All responses include a `readiness` object describing data availability.",
    endpoints: [
      {
        method: "GET",
        path: "/api/races/{year}/",
        description: "Full schedule for a season.",
        schemaKey: "races.schedule",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year (>= 1950)." }
        ]
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/",
        description: "Detail for a single race round, including sessions.",
        schemaKey: "races.detail",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number (1-indexed)." }
        ]
      }
    ]
  },
  {
    id: "results",
    label: "Results",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Results"],
    title: "Results",
    description: "Qualifying, race, and practice results for a given round. Responses include a `readiness` object describing what's currently available in the DB.",
    endpoints: [
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/results/",
        description: "Combined qualifying + race results for the round.",
        schemaKey: "results.race",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/qualifying/",
        description: "Qualifying-only results.",
        schemaKey: "results.qualifying",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/practice/{session}/",
        description: "Practice session results (FP1 / FP2 / FP3).",
        schemaKey: "results.practice",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." },
          { name: "session", type: "string", required: true, description: "Session identifier, e.g. FP1." }
        ]
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/sprint/",
        description: "Sprint race results for the round.",
        schemaKey: "results.sprint",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/races/{year}/{round_number}/sprint-shootout/",
        description: "Sprint shootout (sprint qualifying) results.",
        schemaKey: "results.sprintShootout",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      }
    ]
  },
  {
    id: "analysis",
    label: "Analysis",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Analysis"],
    title: "Analysis",
    description: "Race analysis: lap times, stints, pace, tyre strategy, sector splits, and telemetry. All responses follow the envelope `{ meta, filters_applied, data }`.",
    extras: "telemetry-callout",
    endpoints: [
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/laps/",
        description: "Lap-by-lap timing data.",
        schemaKey: "analysis.laps",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/stints/",
        description: "Stint-level aggregates per driver.",
        schemaKey: "analysis.stints",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/pace/",
        description: "Race pace summary: median lap and clean-air pace per driver.",
        schemaKey: "analysis.pace",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/tyre-strategy/",
        description: "Compound + lap-range breakdown per driver.",
        schemaKey: "analysis.tyreStrategy",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/sector-analysis/",
        description: "Per-sector best splits and ideal lap reconstruction.",
        schemaKey: "analysis.sectorAnalysis",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/telemetry/",
        description: "Streams raw car-data samples. It is highly flexible and can be used to pull telemetry for a single lap, all laps for a single driver, or the entire race across all drivers.",
        schemaKey: "analysis.telemetry",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ],
        queryParams: [
          { name: "session", type: "string", required: false, description: "Defaults to R (Race). Can be Q, FP1, FP2, FP3." },
          { name: "driver", type: "string", required: false, description: "Filter to one driver. If omitted, returns data for all drivers." },
          { name: "lap", type: "integer", required: false, description: "Single lap number. If omitted, returns all laps for the selected driver(s)." },
          { name: "limit_points", type: "integer", required: false, description: "Maximum number of points to return. Defaults to 1000, but you can request up to 1,000,000 for uncompromised data." },
          { name: "stride", type: "integer", required: false, description: "Downsamples the data by returning every Nth point." },
          { name: "sector_start", type: "integer", required: false, description: "Filter points to only include a specific sector window start (1-3)." },
          { name: "sector_end", type: "integer", required: false, description: "Filter points to only include a specific sector window end (1-3)." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/telemetry/overlay/",
        description: "Makes it easy to compare telemetry between two drivers. It returns separate arrays (traces) for each driver, perfect for plotting on a multi-line chart where distance_m is the X-axis.",
        schemaKey: "analysis.telemetryOverlay",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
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
          { name: "sector_end", type: "integer", required: false, description: "Sector window end (1-3)." }
        ]
      },
      {
        method: "GET",
        path: "/api/analysis/races/{year}/{round_number}/telemetry/summary/",
        description: "Instead of raw high-frequency points, this endpoint calculates high-level statistics based on the telemetry. It is ideal for UI summary cards (e.g., 'Max Speed Reached').",
        schemaKey: "analysis.telemetrySummary",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ],
        queryParams: [
          { name: "session", type: "string", required: false, description: "Defaults to R (Race)." },
          { name: "driver", type: "string", required: false, description: "Filter to one driver. If omitted, returns summaries for all drivers." },
          { name: "lap", type: "integer", required: false, description: "The lap number. If omitted, returns summaries for all laps." },
          { name: "stride", type: "integer", required: false, description: "Downsamples the data." },
          { name: "sector_start", type: "integer", required: false, description: "Sector window start (1-3)." },
          { name: "sector_end", type: "integer", required: false, description: "Sector window end (1-3)." }
        ]
      }
    ]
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
          { name: "year", type: "integer", required: true, description: "Season year (>= 1950)." }
        ]
      }
    ]
  },
  {
    id: "unified",
    label: "Unified",
    kind: "endpoints",
    breadcrumb: ["Docs", "Endpoints", "Unified"],
    title: "Unified — Timeline",
    description: "Aggregated session payloads and granular timeline events (weather, pit stops, incidents, positions, DRS, track status). All timeline responses follow the `{ meta, filters_applied, data }` envelope.",
    endpoints: [
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/full-session/",
        description: "Full-session aggregate for a single round.",
        schemaKey: "unified.fullSession",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/weather/",
        description: "Weather timeline: air/track temp, humidity, wind, rainfall.",
        schemaKey: "unified.weather",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/pit-stops/",
        description: "Pit stop events with duration and net time lost.",
        schemaKey: "unified.pitStops",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/incidents/",
        description: "Race-control incidents (flags, safety car, VSC) and drivers involved.",
        schemaKey: "unified.incidents",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/positions/",
        description: "Lap-by-lap position changes, gap to leader, and intervals.",
        schemaKey: "unified.positions",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/drs/",
        description: "DRS availability and activation events per driver.",
        schemaKey: "unified.drs",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      },
      {
        method: "GET",
        path: "/api/unified/races/{year}/{round_number}/track-status/",
        description: "Track status timeline (GREEN, YELLOW, SC, VSC, RED).",
        schemaKey: "unified.trackStatus",
        pathParams: [
          { name: "year", type: "integer", required: true, description: "Season year." },
          { name: "round_number", type: "integer", required: true, description: "Round number." }
        ]
      }
    ]
  }
];
const DOC_SECTIONS = [
  { id: "introduction", label: "Introduction", kind: "doc", breadcrumb: ["Docs", "Getting Started", "Introduction"] },
  { id: "errors", label: "Errors", kind: "doc", breadcrumb: ["Docs", "Endpoints", "Errors"] }
];
const SECTIONS = Object.fromEntries(
  [...DOC_SECTIONS, ...ENDPOINT_SECTIONS].map((s) => [s.id, s])
);
const NAV_SECTIONS = [
  {
    label: "Getting Started",
    items: [
      { id: "introduction", label: "Introduction", icon: "⚡" }
    ]
  },
  {
    label: "Endpoints",
    items: [
      ...ENDPOINT_SECTIONS.map((s) => ({
        id: s.id,
        label: s.label,
        method: s.endpoints[0]?.method
      })),
      { id: "errors", label: "Errors", icon: "⚠️" }
    ]
  }
];
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
const logoIcon = "/assets/Logo_icon-BoyYhSRO.png";
function Sidebar({
  activeId,
  onSelect,
  onGenerateKey
}) {
  const [openGroups, setOpenGroups] = reactExports.useState({});
  reactExports.useEffect(() => {
    const initialOpen = {};
    NAV_SECTIONS.forEach((section) => {
      if (section.items.some((item) => item.id === activeId)) {
        initialOpen[section.label] = true;
      }
    });
    setOpenGroups((prev) => ({ ...prev, ...initialOpen }));
  }, [activeId]);
  const toggleGroup = (label) => {
    setOpenGroups((prev) => ({
      ...prev,
      [label]: !prev[label]
    }));
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "w-[220px] h-screen bg-[#111118] border-r border-white/[0.06] flex flex-col fixed left-0 top-0 z-40", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 flex items-center px-4 border-b border-white/[0.06]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: logoIcon, alt: "F1 Control Room API", className: "" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "flex-1 overflow-y-auto py-4", children: NAV_SECTIONS.map((section) => {
      const isOpen = openGroups[section.label];
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => toggleGroup(section.label),
            className: "w-full text-left px-4 pt-5 pb-1 text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium flex items-center justify-between",
            children: [
              section.label,
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[12px]", children: isOpen ? "∨" : "›" })
            ]
          }
        ),
        isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-1", children: section.items.map((item) => {
          const active = activeId === item.id;
          return /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onSelect(item.id),
              className: cn(
                active ? "flex items-center h-9 px-4 text-[12px] text-white border-l-2 border-[#E10600] bg-[#E10600]/[0.05] cursor-pointer" : "flex items-center h-9 px-4 text-[12px] text-white/35 border-l-2 border-transparent hover:text-white/60 hover:bg-white/[0.02] transition-colors duration-100 cursor-pointer",
                "w-full text-left"
              ),
              children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: item.label })
            }
          ) }, item.id);
        }) })
      ] }, section.label);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-auto p-4 border-t border-white/[0.06] flex flex-col gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "http://localhost:3000",
          target: "_blank",
          rel: "noopener noreferrer",
          className: "text-[12px] text-white/35 hover:text-white/60 transition-colors cursor-pointer w-full text-left",
          children: "display project →"
        }
      ),
      onGenerateKey && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: onGenerateKey,
          className: "text-[12px] text-white/35 hover:text-white/60 transition-colors cursor-pointer w-full text-left",
          children: "Get API key →"
        }
      )
    ] })
  ] });
}
function TopBar({
  breadcrumb,
  onGenerateKey
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-14 flex items-center justify-between px-8 border-b border-white/[0.06] bg-[#0A0A0F] sticky top-0 z-30", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center text-[12px]", children: breadcrumb.map((c, i) => {
      const last = i === breadcrumb.length - 1;
      return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex items-center", children: last ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-[12px]", children: c }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/55 text-[12px]", children: c }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/30 mx-2 text-[12px]", children: "/" })
      ] }) }, i);
    }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "button",
      {
        type: "button",
        onClick: onGenerateKey,
        className: "text-[12px] text-white/35 hover:text-white/55 transition-colors cursor-pointer",
        children: "Get API key"
      }
    )
  ] });
}
function PageHeader({ title, description }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-8", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[22px] font-medium text-white", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "p",
      {
        className: "mt-2 text-[13px] max-w-[520px] leading-relaxed",
        style: { color: "var(--muted-foreground)" },
        children: description
      }
    )
  ] });
}
function DocPage({ id, onSelect }) {
  if (id === "introduction") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full mx-auto pb-10", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-[48px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3", children: "GETTING STARTED" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-sans text-[22px] font-medium text-white mb-2", children: "Introduction" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[13px] text-white/60 leading-relaxed max-w-[520px]", children: "The F1 Control Room API provides structured access to Formula 1 race data from 1950 to present — results, standings, telemetry, lap analysis, tyre strategy, and session data behind a single REST interface." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-[32px] border-b border-white/[0.06]" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-[48px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3", children: "DATA COVERAGE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-[#111118] border border-white/[0.06] rounded-[6px] p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[6px] h-[6px] rounded-full bg-[#00C853] mr-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[13px] text-white font-medium", children: "1950 — Present" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[12px] text-white/55 leading-relaxed mt-1.5", children: "Race results, qualifying classifications, championship standings, driver and constructor data. Available for every season since the first world championship." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 bg-[#111118] border border-white/[0.06] rounded-[6px] p-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center mb-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-[6px] h-[6px] rounded-full bg-[#E10600] mr-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[13px] text-white font-medium", children: "2018 — Present" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[12px] text-white/55 leading-relaxed mt-1.5", children: "Lap-by-lap telemetry, sector times, tyre strategy, pace analysis, and session data. Powered by the F1 Live Timing feed — archived from the 2018 season onwards." })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-[48px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3", children: "AUTHENTICATION" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[13px] text-white/60 leading-relaxed mb-4", children: "All requests require an API key passed as a request header. Register for a key using the link in the top bar — keys are issued instantly via email." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-2", children: "REQUEST HEADER" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-[12px] text-white/70", children: "X-API-Key: your-api-key-here" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[12px] text-white/40", children: "Keys expire after 30 days of inactivity. Re-register at any time using the same email." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-[48px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3", children: "QUICK START" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[13px] text-white/60 mb-4", children: "Make your first request — fetch the 2024 season race schedule." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-2", children: "EXAMPLE REQUEST" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "absolute top-3 right-4 font-mono text-[11px] text-white/25 hover:text-white/50 transition-colors cursor-pointer",
              onClick: () => navigator.clipboard.writeText('curl https://api.f1controlroom.com/api/races/2024/ \\\n  -H "X-API-Key: your-api-key-here"'),
              children: "copy"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("pre", { className: "font-mono text-[12px] whitespace-pre-wrap leading-relaxed", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/40", children: "curl" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: " https://api.f1controlroom.com/api/races/2024/ \\" }),
            "\n",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/40", children: "  -H" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/80", children: ' "X-API-Key: your-api-key-here"' })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-2", children: "RESPONSE" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06]", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("pre", { className: "font-mono text-[12px] whitespace-pre-wrap leading-relaxed", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/30", children: "{" }),
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '  "year": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "2024" }),
          ",",
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '  "races": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/30", children: "[" }),
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/30", children: [
            "    ",
            "{"
          ] }),
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '      "round": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "1" }),
          ",",
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '      "name": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: '"Bahrain Grand Prix"' }),
          ",",
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '      "date": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: '"2024-03-02"' }),
          ",",
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '      "location": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: '"Sakhir"' }),
          ",",
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '      "country": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: '"Bahrain"' }),
          ",",
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/50", children: '      "event_format": ' }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: '"standard"' }),
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/30", children: [
            "    ",
            "}"
          ] }),
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/30", children: "  ]" }),
          "\n",
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white/30", children: "}" })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-[48px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3", children: "ENDPOINTS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[13px] text-white/60 mb-4", children: "The API is organized into six groups." }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex pb-2 border-b border-white/[0.08]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[10px] text-white/25 tracking-[0.10em] uppercase", children: "GROUP" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-mono text-[10px] text-white/25 tracking-[0.10em] uppercase", children: "DESCRIPTION" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 font-mono text-[10px] text-white/25 tracking-[0.10em] uppercase text-right", children: "TYPE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 border-b border-white/[0.05] items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/races/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "Season schedules, race results, qualifying, practice" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 border-b border-white/[0.05] items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/drivers/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "Driver standings, career history, season breakdown" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 border-b border-white/[0.05] items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/constructors/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "Constructor standings" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 border-b border-white/[0.05] items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/analysis/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "Laps, pace, stints, tyre strategy, sector analysis" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 border-b border-white/[0.05] items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/telemetry/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "Single-driver and overlay telemetry channels" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 border-b border-white/[0.05] items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/unified/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "Multi-dataset session payloads — positions, weather, pit stops" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex py-3 items-start", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-48 font-mono text-[12px] text-white", children: "/api/auth/" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 font-sans text-[12px] text-white/55", children: "API key registration and quota management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 text-right" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-[48px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3", children: "NEXT STEPS" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onSelect("races"), className: "group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-sans text-[13px] text-white font-medium", children: "Fetch your first race schedule" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[12px] text-white/45 mt-1", children: "The races endpoint returns season calendars, race results, qualifying data, and practice session results." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0", children: "→" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { type: "button", onClick: () => onSelect("telemetry"), className: "group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h4", { className: "font-sans text-[13px] text-white font-medium", children: "Explore telemetry data" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-sans text-[12px] text-white/45 mt-1", children: "Single-driver and overlay telemetry covering speed, throttle, brake, gear, and DRS for any lap since 2018." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0", children: "→" })
          ] }) })
        ] })
      ] })
    ] });
  }
  if (id === "errors") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        PageHeader,
        {
          title: "Error Reference",
          description: "Standard HTTP status codes used across the API, their triggers, and resolution steps."
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-white", children: "200 OK" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: [
            "The request succeeded. Note that a 200 OK may still contain ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-[12px] bg-white/[0.06] px-1 rounded", children: "meta.can_proceed = false" }),
            " if the requested subset of data does not exist."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-white", children: "202 Accepted" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: "The request was accepted and enqueued for processing." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-[#E10600]", children: "400 Bad Request" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: "The request was invalid. This typically means missing required parameters, malformed JSON, or invalid enum values." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] text-white/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Resolution:" }),
            " Check the response body for the specific validation error and correct your request."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-[#E10600]", children: "404 Not Found" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: "The requested resource could not be found. This occurs if you request a race or driver that does not exist in the database." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-[#E10600]", children: "429 Too Many Requests" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: "You have exceeded your API rate limit." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] text-white/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Resolution:" }),
            " Wait for your burst bucket to refill or for the hourly window to reset. Check ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono text-[12px] bg-white/[0.06] px-1 rounded", children: "/api/auth/me/" }),
            "."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-[#E10600]", children: "500 Internal Server Error" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: "Something went wrong on our end. This is a bug." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] text-white/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Resolution:" }),
            " Report the error details to support if it persists."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-[14px] text-[#E10600]", children: "503 Service Unavailable" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mb-3", children: "The API is temporarily offline for maintenance or overloaded." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[12px] text-white/40", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white", children: "Resolution:" }),
            " Implement exponential backoff and retry your request later."
          ] })
        ] })
      ] })
    ] });
  }
  return null;
}
function JsonRenderer({ data }) {
  const renderValue = (val) => {
    if (val === null) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FFFFFF" }, children: "null" });
    if (typeof val === "boolean") return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FFFFFF" }, children: val.toString() });
    if (typeof val === "number") return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "#FFFFFF" }, children: val });
    if (typeof val === "string") return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "#FFFFFF" }, children: [
      '"',
      val,
      '"'
    ] });
    if (Array.isArray(val)) {
      if (val.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "[]" });
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "[",
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-4 border-l border-white/[0.06] ml-2 my-1", children: val.map((item, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          renderValue(item),
          i < val.length - 1 ? "," : ""
        ] }, i)) }),
        "]"
      ] });
    }
    if (typeof val === "object") {
      const entries = Object.entries(val);
      if (entries.length === 0) return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: `{}` });
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        `{`,
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "pl-4 border-l border-white/[0.06] ml-2 my-1", children: entries.map(([k, v], i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { style: { color: "rgba(255,255,255,0.55)" }, children: [
            '"',
            k,
            '"'
          ] }),
          ": ",
          renderValue(v),
          i < entries.length - 1 ? "," : ""
        ] }, k)) }),
        `}`
      ] });
    }
    return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: String(val) });
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "text-[11px] leading-relaxed", children: renderValue(data) });
}
const EXAMPLE_RESPONSES = {
  "auth.me": exampleMeResponse,
  "drivers.standings": exampleDriverStandings,
  "drivers.career": exampleDriverCareer,
  "drivers.season": exampleDriverSeason,
  "drivers.list": exampleDriverList,
  "drivers.searchByName": exampleDriverSearchByName,
  "races.schedule": exampleRaceSchedule,
  "races.detail": exampleRaceDetail,
  "results.race": exampleRaceResults,
  "results.qualifying": exampleQualifying,
  "results.practice": examplePractice,
  "results.sprint": exampleSprint,
  "results.sprintShootout": exampleSprintShootout,
  "analysis.laps": exampleLapAnalysis,
  "analysis.stints": exampleStintAnalysis,
  "analysis.pace": examplePaceAnalysis,
  "analysis.tyreStrategy": exampleTyreStrategy,
  "analysis.sectorAnalysis": exampleSectorAnalysis,
  "analysis.telemetry": exampleTelemetry,
  "analysis.telemetryOverlay": exampleTelemetryOverlay,
  "analysis.telemetrySummary": exampleTelemetrySummary,
  "constructors.standings": exampleConstructorStandings,
  "unified.fullSession": exampleUnifiedFullSession,
  "unified.weather": exampleWeather,
  "unified.pitStops": examplePitStops,
  "unified.incidents": exampleIncidents,
  "unified.positions": examplePositions,
  "unified.drs": exampleDRS,
  "unified.trackStatus": exampleTrackStatus
};
function getExampleFor(schemaKey) {
  if (!schemaKey) return void 0;
  return EXAMPLE_RESPONSES[schemaKey];
}
const SCHEMAS = {
  "auth.me": MeResponseSchema,
  "drivers.standings": DriverStandingsResponseSchema,
  "drivers.career": DriverCareerResponseSchema,
  "drivers.season": DriverSeasonResponseSchema,
  "drivers.list": DriverListResponseSchema,
  "drivers.searchByName": DriverSearchByNameResponseSchema,
  "races.schedule": RaceScheduleResponseSchema,
  "races.detail": RaceDetailResponseSchema,
  "results.race": RaceResultsResponseSchema,
  "results.qualifying": QualifyingResponseSchema,
  "results.practice": PracticeResponseSchema,
  "results.sprint": SprintResponseSchema,
  "results.sprintShootout": SprintShootoutResponseSchema,
  "analysis.laps": LapAnalysisResponseSchema,
  "analysis.stints": StintAnalysisResponseSchema,
  "analysis.pace": PaceAnalysisResponseSchema,
  "analysis.tyreStrategy": TyreStrategyResponseSchema,
  "analysis.sectorAnalysis": SectorAnalysisResponseSchema,
  "analysis.telemetry": TelemetryAnalysisResponseSchema,
  "analysis.telemetryOverlay": TelemetryOverlayResponseSchema,
  "analysis.telemetrySummary": TelemetrySummaryResponseSchema,
  "constructors.standings": ConstructorStandingsResponseSchema,
  "unified.fullSession": UnifiedFullSessionResponseSchema,
  "unified.weather": WeatherResponseSchema,
  "unified.pitStops": PitStopsResponseSchema,
  "unified.incidents": IncidentsResponseSchema,
  "unified.positions": PositionsResponseSchema,
  "unified.drs": DRSResponseSchema,
  "unified.trackStatus": TrackStatusResponseSchema
};
function getSchemaFor(schemaKey) {
  if (!schemaKey) return void 0;
  return SCHEMAS[schemaKey];
}
function highlightJson(value) {
  const json = JSON.stringify(value, null, 2);
  const nodes = [];
  const regex = /("(?:\\.|[^"\\])*")(\s*:)?|(\b-?\d+(?:\.\d+)?\b)|(\btrue\b|\bfalse\b|\bnull\b)/g;
  let lastIndex = 0;
  let match;
  let key = 0;
  while ((match = regex.exec(json)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(json.slice(lastIndex, match.index));
    }
    const [, str, colon, num, bool] = match;
    if (str) {
      if (colon) {
        nodes.push(
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--json-key)" }, children: str }, key++)
        );
        nodes.push(colon);
      } else {
        nodes.push(
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--json-string)" }, children: str }, key++)
        );
      }
    } else if (num) {
      nodes.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--json-number)" }, children: num }, key++)
      );
    } else if (bool) {
      nodes.push(
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { style: { color: "var(--json-bool)" }, children: bool }, key++)
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < json.length) nodes.push(json.slice(lastIndex));
  return nodes;
}
function CodeBlock({ value, language = "json", rawText }) {
  const [copied, setCopied] = reactExports.useState(false);
  const text = rawText ?? (language === "json" ? JSON.stringify(value, null, 2) : String(value));
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "relative rounded-[8px] overflow-hidden",
      style: {
        background: "var(--code-bg)",
        border: "1px solid var(--border)"
      },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: onCopy,
            className: "absolute top-2.5 right-2.5 flex items-center gap-1 text-[10px] font-medium px-2 py-1 rounded-[4px] transition-colors",
            style: {
              color: copied ? "var(--method-get-fg)" : "var(--muted-foreground)",
              background: "rgba(255,255,255,0.04)"
            },
            children: [
              copied ? /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 11 }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Copy, { size: 11 }),
              copied ? "Copied" : "Copy"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("pre", { className: "p-5 pr-16 text-[12px] leading-relaxed overflow-x-auto font-mono text-white whitespace-pre", children: language === "json" ? highlightJson(value) : text })
      ]
    }
  );
}
function extractPathParams(path) {
  return Array.from(path.matchAll(/\{([^}]+)\}/g)).map((m) => m[1]);
}
function buildUrl(path, params, query) {
  let rewritten = path;
  for (const [k, v] of Object.entries(params)) {
    rewritten = rewritten.replaceAll(`{${k}}`, encodeURIComponent(v));
  }
  const stripped = rewritten.replace(/^\/api\//, "").replace(/^\/+/, "");
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v) qs.append(k, v);
  }
  const tail = qs.toString();
  return `/api/proxy/${stripped}${tail ? `?${tail}` : ""}`;
}
function InlineTryIt({
  endpoint
}) {
  const pathParams = reactExports.useMemo(() => extractPathParams(endpoint.path), [endpoint.path]);
  const queryParams = endpoint.queryParams ?? [];
  const [values, setValues] = reactExports.useState({});
  const [queryValues, setQueryValues] = reactExports.useState({});
  const [status, setStatus] = reactExports.useState(null);
  const [body, setBody] = reactExports.useState(null);
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  const send = async () => {
    setLoading(true);
    setError(null);
    try {
      const url = buildUrl(endpoint.path, values, queryValues);
      const res = await fetch(url, {
        method: endpoint.method
      });
      setStatus(res.status);
      const text = await res.text();
      try {
        setBody(JSON.parse(text));
      } catch {
        setBody(text);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Request failed");
    } finally {
      setLoading(false);
    }
  };
  const inputStyle = {
    background: "var(--background)",
    border: "1px solid var(--border)",
    borderRadius: 6,
    padding: "8px 10px"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "mt-8 rounded-[8px] p-4",
      style: { background: "var(--background)", border: "1px solid var(--border)" },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-[10px] font-medium uppercase mb-3",
            style: { color: "var(--muted-foreground)", letterSpacing: "1.2px" },
            children: "Try It"
          }
        ),
        pathParams.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 mb-3", children: pathParams.map((name) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "span",
            {
              className: "text-[10px] font-mono",
              style: { color: "var(--muted-foreground)" },
              children: name
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: values[name] ?? "",
              onChange: (e) => setValues((v) => ({ ...v, [name]: e.target.value })),
              placeholder: name,
              className: "mt-1 w-full font-mono text-[12px] text-white outline-none",
              style: inputStyle
            }
          )
        ] }, name)) }),
        queryParams.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 mb-3", children: queryParams.map((q) => /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "block", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-[10px] font-mono",
              style: { color: "var(--muted-foreground)" },
              children: [
                "?",
                q.name
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              value: queryValues[q.name] ?? "",
              onChange: (e) => setQueryValues((v) => ({ ...v, [q.name]: e.target.value })),
              placeholder: q.required ? `${q.name} (required)` : q.name,
              className: "mt-1 w-full font-mono text-[12px] text-white outline-none",
              style: inputStyle
            }
          )
        ] }, q.name)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: send,
            disabled: loading,
            className: "flex items-center justify-center gap-2 text-white text-[12px] font-medium rounded-[6px] py-2 px-4 disabled:opacity-70",
            style: { background: "var(--brand)" },
            children: [
              loading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 12, className: "animate-spin" }),
              "Send →"
            ]
          }
        ),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "mt-3 text-[12px] rounded-[6px] px-3 py-2",
            style: {
              background: "rgba(255,77,77,0.08)",
              color: "#ffb3b3",
              border: "1px solid rgba(255,77,77,0.3)"
            },
            children: error
          }
        ),
        status !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "span",
            {
              className: "text-[10px] font-mono px-2 py-0.5 rounded-[4px]",
              style: {
                background: status < 400 ? "var(--method-get-bg)" : "rgba(255,77,77,0.15)",
                color: status < 400 ? "var(--method-get-fg)" : "#ff9b9b"
              },
              children: [
                status,
                " ",
                status < 400 ? "OK" : "ERR"
              ]
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeBlock, { value: body })
        ] })
      ]
    }
  );
}
function EndpointBlock({
  endpoint
}) {
  const hasPath = (endpoint.pathParams ?? []).length > 0;
  const hasQuery = (endpoint.queryParams ?? []).length > 0;
  const example = endpoint.exampleResponse ?? getExampleFor(endpoint.schemaKey);
  getSchemaFor(endpoint.schemaKey);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { id: endpoint.method + endpoint.path.replace(/\//g, "-"), "data-endpoint-id": endpoint.path, className: "border-t border-white/[0.06] pt-8 pb-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-1 cursor-pointer group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: endpoint.method === "GET" ? "px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wide text-white/70 bg-white/[0.06] border border-white/[0.10] rounded-[4px]" : "px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wide text-white/70 bg-white/[0.06] border border-white/[0.14] rounded-[4px]", children: endpoint.method }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-[13px] font-mono", children: endpoint.path }),
      endpoint.description && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-white/40 text-[12px] font-sans truncate max-w-[200px]", children: endpoint.description })
    ] }),
    endpoint.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-white/55 leading-relaxed mt-4 mb-6", children: endpoint.description }),
    (hasPath || hasQuery) && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium mb-3 mt-6", children: "PARAMETERS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-[12px] text-left border-collapse", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]", children: "Parameter" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]", children: "Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]", children: "Description" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          endpoint.pathParams?.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-white/[0.04] align-top", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 font-mono text-white text-[12px] w-40 pr-4", children: [
              p.name,
              " ",
              p.required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E10600] text-[10px] ml-1", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 font-mono text-white/40 text-[11px] w-24 pr-4", children: p.type }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 text-white/55 text-[12px] leading-relaxed", children: [
              p.description,
              " (path)"
            ] })
          ] }, p.name)),
          endpoint.queryParams?.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-white/[0.04] align-top", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "py-2.5 font-mono text-white text-[12px] w-40 pr-4", children: [
              p.name,
              " ",
              p.required && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[#E10600] text-[10px] ml-1", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 font-mono text-white/40 text-[11px] w-24 pr-4", children: p.type }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-white/55 text-[12px] leading-relaxed", children: p.description })
          ] }, p.name))
        ] })
      ] })
    ] }),
    example !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium mb-3 mt-7", children: "RESPONSE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#08080D] rounded-[6px] p-5 overflow-x-auto border border-white/[0.06] relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "absolute top-3 right-4 text-[11px] font-mono text-white/25 hover:text-white/50 transition-colors", children: "copy" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(JsonRenderer, { data: typeof example === "string" ? JSON.parse(example) : example })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8", children: /* @__PURE__ */ jsxRuntimeExports.jsx(InlineTryIt, { endpoint }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 text-right", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/errors", className: "text-[12px] text-white/35 hover:text-white/55 transition-colors", children: "See error reference →" }) })
  ] });
}
const STYLES = {
  amber: { border: "#f5a623", bg: "rgba(245,166,35,0.08)", color: "#f5cf91" },
  red: { border: "#ff4d4d", bg: "rgba(255,77,77,0.08)", color: "#ffb3b3" },
  green: { border: "#3dd68c", bg: "rgba(61,214,140,0.08)", color: "#a8f0c8" }
};
function Callout({
  children,
  variant = "amber"
}) {
  const s = STYLES[variant];
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "rounded-[6px] px-4 py-3 text-[12px] leading-relaxed",
      style: { borderLeft: `2px solid ${s.border}`, background: s.bg, color: s.color },
      children
    }
  );
}
function EndpointSectionView({
  section
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("header", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-[22px] font-medium text-white", children: section.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "mt-2 text-[13px] max-w-[520px] leading-relaxed",
          style: { color: "var(--muted-foreground)" },
          children: section.description
        }
      )
    ] }),
    section.extras === "drivers-callout" && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Callout, { variant: "amber", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white", children: "Driver code rules:" }),
        " Pass exactly 3 alphabetic characters for FIA codes (e.g. VER, HAM, LEC) — the server will uppercase them automatically. Alternatively, pass a Jolpica provider string id. If an alphabetic code is not exactly 3 characters, the API returns a 200 with",
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("code", { className: "font-mono", children: "readiness.can_proceed = false" }),
        " rather than an error — check this field before proceeding."
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium mb-3", children: "CURRENT SEASON DRIVERS" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-[12px] text-left border-collapse", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]", children: "Code" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]", children: "Driver Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]", children: "Constructor" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: [
          { code: "ALB", name: "Alexander Albon", team: "Williams" },
          { code: "ALO", name: "Fernando Alonso", team: "Aston Martin" },
          { code: "BOT", name: "Valtteri Bottas", team: "Kick Sauber" },
          { code: "GAS", name: "Pierre Gasly", team: "Alpine" },
          { code: "HAM", name: "Lewis Hamilton", team: "Mercedes" },
          { code: "HUL", name: "Nico Hulkenberg", team: "Haas" },
          { code: "LEC", name: "Charles Leclerc", team: "Ferrari" },
          { code: "MAG", name: "Kevin Magnussen", team: "Haas" },
          { code: "NOR", name: "Lando Norris", team: "McLaren" },
          { code: "OCO", name: "Esteban Ocon", team: "Alpine" },
          { code: "PER", name: "Sergio Perez", team: "Red Bull Racing" },
          { code: "PIA", name: "Oscar Piastri", team: "McLaren" },
          { code: "RIC", name: "Daniel Ricciardo", team: "RB" },
          { code: "RUS", name: "George Russell", team: "Mercedes" },
          { code: "SAI", name: "Carlos Sainz", team: "Ferrari" },
          { code: "SAR", name: "Logan Sargeant", team: "Williams" },
          { code: "STR", name: "Lance Stroll", team: "Aston Martin" },
          { code: "TSU", name: "Yuki Tsunoda", team: "RB" },
          { code: "VER", name: "Max Verstappen", team: "Red Bull Racing" },
          { code: "ZHO", name: "Zhou Guanyu", team: "Kick Sauber" }
        ].map((d) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-white/[0.04] align-top", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 font-mono text-white text-[12px] w-24 pr-4", children: d.code }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-white/55 text-[12px] leading-relaxed", children: d.name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "py-2.5 text-white/40 text-[12px] leading-relaxed", children: d.team })
        ] }, d.code)) })
      ] })
    ] }),
    section.extras === "telemetry-callout" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Callout, { variant: "amber", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-white", children: "Performance Considerations:" }),
      " Requesting uncompromised data (e.g., all 20 drivers for all 50+ laps) will return hundreds of thousands of points and result in a payload size of around 10MB to 15MB. Ensure your frontend Canvas or WebGL charting library can handle these massive arrays efficiently!"
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: section.endpoints.map((ep) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      EndpointBlock,
      {
        endpoint: ep
      },
      ep.method + ep.path
    )) })
  ] });
}
const Dialog = Root;
const DialogPortal = Portal;
const DialogOverlay = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Overlay,
  {
    ref,
    className: cn(
      "fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
      className
    ),
    ...props
  }
));
DialogOverlay.displayName = Overlay.displayName;
const DialogContent = reactExports.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogPortal, { children: [
  /* @__PURE__ */ jsxRuntimeExports.jsx(DialogOverlay, {}),
  /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Content,
    {
      ref,
      className: cn(
        "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Close, { className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "sr-only", children: "Close" })
        ] })
      ]
    }
  )
] }));
DialogContent.displayName = Content.displayName;
const DialogTitle = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Title,
  {
    ref,
    className: cn("text-lg font-semibold leading-none tracking-tight", className),
    ...props
  }
));
DialogTitle.displayName = Title.displayName;
const DialogDescription = reactExports.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsxRuntimeExports.jsx(
  Description,
  {
    ref,
    className: cn("text-sm text-muted-foreground", className),
    ...props
  }
));
DialogDescription.displayName = Description.displayName;
function ApiKeyModal({
  open,
  onOpenChange
}) {
  const [step, setStep] = reactExports.useState("form");
  const [email, setEmail] = reactExports.useState("");
  const [loading, setLoading] = reactExports.useState(false);
  const [error, setError] = reactExports.useState(null);
  reactExports.useEffect(() => {
    if (!open) {
      setStep("form");
      setEmail("");
      setLoading(false);
      setError(null);
    }
  }, [open]);
  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || data.message || `Request failed (${res.status})`);
      } else {
        setStep("success");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsx(
    DialogContent,
    {
      className: "fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] bg-[#111118] border border-white/[0.10] rounded-[12px] p-8 z-50 shadow-none",
      overlayClassName: "fixed inset-0 bg-black/70 backdrop-blur-sm z-50",
      children: step === "form" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: submit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-white text-[16px] font-medium mb-1", children: "Get an API key" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/55 text-[12px] mb-6 leading-relaxed", children: "Enter your email address. Your key will be sent instantly." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "email",
            required: true,
            autoFocus: true,
            value: email,
            onChange: (e) => setEmail(e.target.value),
            placeholder: "you@example.com",
            className: "w-full bg-[#0A0A0F] border border-white/[0.12] rounded-[6px] px-3 py-2.5 text-white text-[13px] outline-none focus:border-[#E10600] transition-colors placeholder:text-white/25"
          }
        ),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 text-[#E10600] text-[12px]", children: error }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "submit",
            disabled: loading,
            className: "w-full mt-4 bg-[#E10600] text-white text-[13px] font-medium py-2.5 rounded-[6px] hover:bg-[#c10500] transition-colors disabled:opacity-50 flex items-center justify-center gap-2",
            children: [
              loading && /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { size: 14, className: "animate-spin" }),
              loading ? "Generating…" : "Generate key"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onOpenChange(false),
            className: "block w-full text-center mt-3 text-[12px] text-white/35 hover:text-white/55 transition-colors cursor-pointer",
            children: "Cancel"
          }
        )
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-white text-[14px] font-medium mb-2", children: [
          "Key sent to ",
          email
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/40 text-[12px] mb-6 leading-relaxed", children: "Check your inbox. Keys expire after 30 days of inactivity." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            onClick: () => onOpenChange(false),
            className: "w-full bg-white text-[#0A0A0F] text-[13px] font-medium py-2.5 rounded-[6px] hover:bg-white/90 transition-colors",
            children: "Done"
          }
        )
      ] })
    }
  ) });
}
function F1DocsApp() {
  const [activeId, setActiveId] = reactExports.useState("introduction");
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const section = SECTIONS[activeId] ?? SECTIONS.introduction;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex min-h-screen bg-[#0A0A0F] text-white font-sans antialiased ml-[220px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Sidebar, { activeId, onSelect: setActiveId, onGenerateKey: () => setModalOpen(true) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-1 flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(TopBar, { breadcrumb: section.breadcrumb, onGenerateKey: () => setModalOpen(true) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "flex-1 w-full px-12 py-10", children: section.kind === "doc" ? /* @__PURE__ */ jsxRuntimeExports.jsx(DocPage, { id: section.id, onSelect: setActiveId }) : /* @__PURE__ */ jsxRuntimeExports.jsx(EndpointSectionView, { section }) }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(ApiKeyModal, { open: modalOpen, onOpenChange: setModalOpen })
  ] });
}
export {
  F1DocsApp as component
};
