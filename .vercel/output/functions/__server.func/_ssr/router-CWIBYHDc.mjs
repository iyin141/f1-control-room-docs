import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { c as createRouter, a as createRootRouteWithContext, u as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, b as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { o as objectType, s as stringType, u as unknownType, a as arrayType, n as numberType, b as booleanType, r as recordType } from "../_libs/zod.mjs";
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
const appCss = "/assets/styles-lV7uxrwx.css";
const faviconUrl = "/assets/favicon-9sUhifxV.png";
function reportLovableError(error, context = {}) {
  if (typeof window === "undefined") return;
  window.__lovableEvents?.captureException?.(
    error,
    {
      source: "react_error_boundary",
      route: window.location.pathname,
      ...context
    },
    {
      mechanism: "react_error_boundary",
      handled: false,
      severity: "error"
    }
  );
}
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold text-foreground", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-4 text-xl font-semibold text-foreground", children: "Page not found" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "The page you're looking for doesn't exist or has been moved." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Link,
      {
        to: "/",
        className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
        children: "Go home"
      }
    ) })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  console.error(error);
  const router2 = useRouter();
  reactExports.useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold tracking-tight text-foreground", children: "This page didn't load" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "Something went wrong on our end. You can try refreshing or head back home." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 flex flex-wrap justify-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          onClick: () => {
            router2.invalidate();
            reset();
          },
          className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
          children: "Try again"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "a",
        {
          href: "/",
          className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
          children: "Go home"
        }
      )
    ] })
  ] }) });
}
const Route$w = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "F1 API · Docs" },
      { name: "description", content: "F1 API documentation — races, drivers, telemetry, and more." },
      { property: "og:title", content: "F1 API · Docs" },
      { property: "og:description", content: "F1 API documentation — races, drivers, telemetry, and more." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" }
    ],
    links: [
      { rel: "icon", type: "image/png", href: faviconUrl },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap"
      },
      {
        rel: "stylesheet",
        href: appCss
      }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$w.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(QueryClientProvider, { client: queryClient, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) });
}
const $$splitComponentImporter = () => import("./index-C3p8xzmX.mjs");
const Route$v = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "F1 API · Docs"
    }, {
      name: "description",
      content: "F1 API documentation — races, drivers, telemetry, and more."
    }, {
      property: "og:title",
      content: "F1 API · Docs"
    }, {
      property: "og:description",
      content: "F1 API documentation — races, drivers, telemetry, and more."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
function getF1Config() {
  const rawBase = process.env.BACKEND_URL ?? "http://localhost:5000";
  const base = rawBase.replace(/^"|"$/g, "");
  const rawKey = process.env.BACKEND_INTERNAL_API_KEY ?? "";
  const key = rawKey.replace(/^"|"$/g, "");
  return { base: base.replace(/\/+$/, ""), key };
}
const Body = objectType({
  email: stringType().email().max(320)
});
const Route$u = createFileRoute("/api/register")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let parsed;
        try {
          const json = await request.json();
          parsed = Body.parse(json);
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Invalid request body" },
            { status: 400 }
          );
        }
        const { base, key } = getF1Config();
        if (!key) {
          return Response.json(
            {
              error: "Server is missing BACKEND_INTERNAL_API_KEY — add it in Project Settings → Secrets."
            },
            { status: 503 }
          );
        }
        try {
          const upstream = await fetch(`${base}/api/auth/register/`, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "X-API-Key": key
            },
            body: JSON.stringify({ email: parsed.email })
          });
          const text = await upstream.text();
          return new Response(text, {
            status: upstream.status,
            headers: {
              "Content-Type": upstream.headers.get("content-type") ?? "application/json"
            }
          });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Upstream request failed" },
            { status: 502 }
          );
        }
      }
    }
  }
});
const Route$t = createFileRoute("/api/proxy/$")({
  server: {
    handlers: {
      GET: async ({ request, params }) => {
        const splat = params._splat ?? "";
        const url = new URL(request.url);
        const search = url.search;
        const cleanPath = splat.replace(/^\/+/, "");
        const trailing = cleanPath.endsWith("/") ? "" : "/";
        const { base, key } = getF1Config();
        const target = `${base}/api/${cleanPath}${trailing}${search}`;
        const apiKey = request.headers.get("X-API-Key") || key;
        try {
          const upstream = await fetch(target, {
            method: "GET",
            headers: apiKey ? { "X-API-Key": apiKey } : {}
          });
          const text = await upstream.text();
          return new Response(text, {
            status: upstream.status,
            headers: {
              "Content-Type": upstream.headers.get("content-type") ?? "application/json"
            }
          });
        } catch (err) {
          return Response.json(
            { error: err instanceof Error ? err.message : "Upstream request failed" },
            { status: 502 }
          );
        }
      }
    }
  }
});
const ReadinessSchema = objectType({
  can_proceed: booleanType().optional(),
  available_data: arrayType(stringType()).optional(),
  missing: arrayType(stringType()).optional(),
  message: stringType().optional()
}).passthrough();
objectType({
  error: stringType(),
  message: stringType().optional()
});
const exampleReadiness = {
  can_proceed: true,
  available_data: ["season_breakdown", "race_results"]
};
const RaceSchema = objectType({
  round: numberType().int().positive(),
  name: stringType(),
  date: stringType().optional(),
  time: stringType().optional(),
  circuit: objectType({
    id: stringType().optional(),
    name: stringType().optional(),
    location: objectType({ lat: numberType(), lng: numberType(), country: stringType().optional() }).passthrough().optional()
  }).passthrough().optional()
}).passthrough();
const RaceScheduleResponseSchema = objectType({
  year: numberType().int(),
  races: arrayType(RaceSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const RaceDetailResponseSchema = objectType({
  year: numberType().int(),
  round: numberType().int(),
  name: stringType().optional(),
  sessions: recordType(stringType(), unknownType()).optional(),
  readiness: ReadinessSchema.optional()
}).passthrough();
const exampleRaceSchedule = {
  year: 2024,
  races: [
    {
      round: 1,
      name: "Bahrain Grand Prix",
      date: "2024-03-02",
      circuit: {
        id: "bahrain",
        name: "Bahrain International Circuit",
        location: { lat: 26.0325, lng: 50.5106, country: "BH" }
      }
    }
  ],
  readiness: exampleReadiness
};
const exampleRaceDetail = {
  year: 2024,
  round: 1,
  name: "Bahrain Grand Prix",
  sessions: { fp1: "2024-02-29T11:30:00Z", qualifying: "2024-03-01T16:00:00Z", race: "2024-03-02T15:00:00Z" },
  readiness: exampleReadiness
};
function buildQuery(query) {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v === void 0 || v === null || v === "") continue;
    params.append(k, String(v));
  }
  const s = params.toString();
  return s ? `?${s}` : "";
}
async function proxyF1(path, schema, opts = {}) {
  if (opts.validate) {
    const earlyExit = opts.validate();
    if (earlyExit) return earlyExit;
  }
  const { base, key } = getF1Config();
  console.log(base, key);
  if (!key) {
    return Response.json(
      {
        error: "missing_internal_api_key",
        message: "Server is missing BACKEND_INTERNAL_API_KEY — add it in Project Settings → Secrets."
      },
      { status: 503 }
    );
  }
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const url = `${base}${cleanPath}${buildQuery(opts.query)}`;
  let upstream;
  try {
    upstream = await fetch(url, {
      method: "GET",
      headers: { "X-API-Key": key, Accept: "application/json" }
    });
  } catch (err) {
    return Response.json(
      { error: "upstream_unreachable", message: err instanceof Error ? err.message : String(err) },
      { status: 502 }
    );
  }
  const text = await upstream.text();
  if (!upstream.ok) {
    return new Response(text, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("content-type") ?? "application/json"
      }
    });
  }
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    return Response.json(
      { error: "invalid_upstream_json", message: "Upstream returned non-JSON body." },
      { status: 502 }
    );
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return Response.json(
      {
        error: "invalid_upstream_response",
        message: "Upstream response did not match the expected schema.",
        issues: parsed.error.issues
      },
      { status: 502 }
    );
  }
  return Response.json(parsed.data);
}
function parseIntParam(raw) {
  if (raw === void 0) return null;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n) || String(n) !== raw) return null;
  return n;
}
function badRequest(message) {
  return Response.json({ error: "bad_request", message }, { status: 400 });
}
function normalizeDriverCode(raw) {
  if (/^[A-Za-z]{3}$/.test(raw)) return raw.toUpperCase();
  return raw;
}
const Route$s = createFileRoute("/api/f1/races/$year")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        if (year === null || year < 1950) return badRequest("year must be an integer >= 1950");
        return proxyF1(`/api/races/${year}/`, RaceScheduleResponseSchema);
      }
    }
  }
});
const DriverStandingSchema = objectType({
  position: numberType().int().positive(),
  driver_code: stringType(),
  driver_name: stringType().optional(),
  team: stringType().optional(),
  points: numberType().nonnegative(),
  wins: numberType().int().nonnegative().optional()
}).passthrough();
const DriverStandingsResponseSchema = objectType({
  year: numberType().int(),
  standings: arrayType(DriverStandingSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const DriverCareerResponseSchema = objectType({
  driver_code: stringType(),
  career_summary: objectType({
    seasons: arrayType(unknownType()).optional(),
    total_wins: numberType().int().nonnegative().optional(),
    total_podiums: numberType().int().nonnegative().optional(),
    total_points: numberType().nonnegative().optional()
  }).passthrough().optional(),
  readiness: ReadinessSchema.optional()
}).passthrough();
const DriverSeasonRaceSchema = objectType({
  round: numberType().int().positive(),
  name: stringType().optional(),
  position: numberType().int().nullable().optional(),
  points: numberType().optional()
}).passthrough();
const DriverSeasonResponseSchema = objectType({
  driver_code: stringType(),
  year: numberType().int(),
  races: arrayType(DriverSeasonRaceSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const DriverListItemSchema = objectType({
  driver_code: stringType(),
  driver_name: stringType(),
  team: stringType().optional()
}).passthrough();
const DriverListResponseSchema = arrayType(DriverListItemSchema);
const DriverSearchByNameResultSchema = objectType({
  driver_code: stringType(),
  driver_name: stringType(),
  year: numberType().int().optional()
}).passthrough();
const DriverSearchByNameResponseSchema = arrayType(DriverSearchByNameResultSchema);
const exampleDriverStandings = {
  year: 2024,
  standings: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", points: 438, wins: 9 },
    { position: 2, driver_code: "NOR", driver_name: "Lando Norris", team: "McLaren", points: 374, wins: 4 },
    { position: 3, driver_code: "LEC", driver_name: "Charles Leclerc", team: "Ferrari", points: 356, wins: 3 }
  ],
  readiness: exampleReadiness
};
const exampleDriverCareer = {
  driver_code: "HAM",
  career_summary: { total_wins: 103, total_podiums: 202, total_points: 4753 },
  readiness: exampleReadiness
};
const exampleDriverSeason = {
  driver_code: "LEC",
  year: 2024,
  races: [
    { round: 1, name: "Bahrain Grand Prix", position: 4, points: 12 },
    { round: 2, name: "Saudi Arabian Grand Prix", position: 3, points: 15 }
  ],
  readiness: exampleReadiness
};
const exampleDriverList = [
  { driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing" },
  { driver_code: "HAM", driver_name: "Lewis Hamilton", team: "Mercedes" },
  { driver_code: "LEC", driver_name: "Charles Leclerc", team: "Ferrari" }
];
const exampleDriverSearchByName = [
  { driver_code: "VER", driver_name: "Max Verstappen", year: 2024 }
];
const Route$r = createFileRoute("/api/f1/drivers/search-by-name")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const q = url.searchParams.get("q") ?? "";
        if (q.length < 2) return badRequest("q query param must be at least 2 characters");
        const yearRaw = url.searchParams.get("year");
        const year = yearRaw ? parseIntParam(yearRaw) : null;
        return proxyF1("/api/drivers/search-by-name/", DriverSearchByNameResponseSchema, {
          query: { q, year: year ?? void 0 }
        });
      }
    }
  }
});
const Route$q = createFileRoute("/api/f1/drivers/search")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const url = new URL(request.url);
        const yearRaw = url.searchParams.get("year");
        const year = parseIntParam(yearRaw ?? void 0);
        if (year === null) return badRequest("year query param is required");
        return proxyF1("/api/drivers/search/", DriverListResponseSchema, { query: { year } });
      }
    }
  }
});
const Route$p = createFileRoute("/api/f1/drivers/$year")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        if (year === null || year < 1950)
          return badRequest("year must be an integer >= 1950");
        return proxyF1(`/api/drivers/${year}/`, DriverStandingsResponseSchema);
      }
    }
  }
});
const ConstructorSchema = objectType({
  position: numberType().int().positive(),
  constructor_name: stringType(),
  points: numberType().nonnegative(),
  wins: numberType().int().nonnegative().optional()
}).passthrough();
const ConstructorStandingsResponseSchema = objectType({
  year: numberType().int(),
  constructors: arrayType(ConstructorSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const exampleConstructorStandings = {
  year: 2024,
  constructors: [
    { position: 1, constructor_name: "Red Bull Racing", points: 860, wins: 21 },
    { position: 2, constructor_name: "Ferrari", points: 652, wins: 4 },
    { position: 3, constructor_name: "McLaren", points: 608, wins: 6 }
  ],
  readiness: exampleReadiness
};
const Route$o = createFileRoute("/api/f1/constructors/$year")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        if (year === null || year < 1950) return badRequest("year must be an integer >= 1950");
        return proxyF1(`/api/constructors/${year}/`, ConstructorStandingsResponseSchema);
      }
    }
  }
});
objectType({
  message: stringType(),
  email: stringType().email(),
  api_key: stringType()
}).passthrough();
const MeResponseSchema = objectType({
  api_key: stringType().optional(),
  tier: stringType(),
  request_count: numberType().int().nonnegative(),
  quota_window: stringType().optional(),
  readiness: ReadinessSchema.optional()
}).passthrough();
const exampleMeResponse = {
  api_key: "00000000-0000-0000-0000-000000000000",
  tier: "free",
  request_count: 12,
  quota_window: "2026-06-01T00:00:00Z",
  readiness: exampleReadiness
};
const Route$n = createFileRoute("/api/f1/auth/me")({
  server: {
    handlers: {
      GET: async () => proxyF1("/api/auth/me/", MeResponseSchema)
    }
  }
});
const Route$m = createFileRoute("/api/f1/races/$year/$round")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null)
          return badRequest("year and round must be integers");
        return proxyF1(`/api/races/${year}/${round}/`, RaceDetailResponseSchema);
      }
    }
  }
});
const Route$l = createFileRoute("/api/f1/drivers/$driverCode/career")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const code = normalizeDriverCode(params.driverCode);
        return proxyF1(`/api/drivers/${encodeURIComponent(code)}/career/`, DriverCareerResponseSchema);
      }
    }
  }
});
const Route$k = createFileRoute("/api/f1/drivers/$driverCode/$year")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        if (year === null) return badRequest("year must be an integer");
        const code = normalizeDriverCode(params.driverCode);
        return proxyF1(
          `/api/drivers/${encodeURIComponent(code)}/${year}/`,
          DriverSeasonResponseSchema
        );
      }
    }
  }
});
const QualifyingResultSchema = objectType({
  position: numberType().int().positive(),
  driver_code: stringType().optional(),
  driver_name: stringType().optional(),
  team: stringType().optional(),
  q1: stringType().nullable().optional(),
  q2: stringType().nullable().optional(),
  q3: stringType().nullable().optional()
}).passthrough();
const RaceResultSchema = objectType({
  position: numberType().int().positive().nullable(),
  driver_code: stringType().optional(),
  driver_name: stringType().optional(),
  team: stringType().optional(),
  points: numberType().nonnegative().optional(),
  grid: numberType().int().optional(),
  status: stringType().optional(),
  time: stringType().nullable().optional()
}).passthrough();
const PracticeResultSchema = objectType({
  driver_code: stringType(),
  driver_name: stringType().optional(),
  lap_time: stringType().nullable().optional(),
  laps: numberType().int().optional()
}).passthrough();
const RaceResultsResponseSchema = objectType({
  year: numberType().int(),
  round: numberType().int(),
  results: objectType({
    qualifying: arrayType(QualifyingResultSchema).optional(),
    race: arrayType(RaceResultSchema).optional()
  }).passthrough(),
  readiness: ReadinessSchema.optional()
}).passthrough();
const QualifyingResponseSchema = objectType({
  year: numberType().int(),
  round: numberType().int(),
  qualifying: arrayType(QualifyingResultSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const PracticeResponseSchema = objectType({
  year: numberType().int(),
  round: numberType().int(),
  session: stringType(),
  practice: arrayType(PracticeResultSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const SprintResultSchema = objectType({
  position: numberType().int().nullable().optional(),
  driver_code: stringType().optional(),
  driver_name: stringType().optional(),
  team: stringType().optional(),
  points: numberType().nonnegative().optional(),
  grid: numberType().int().optional(),
  status: stringType().optional(),
  time: stringType().nullable().optional()
}).passthrough();
const SprintResponseSchema = objectType({
  year: numberType().int(),
  round: numberType().int(),
  sprint: arrayType(SprintResultSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const SprintShootoutResponseSchema = objectType({
  year: numberType().int(),
  round: numberType().int(),
  sprint_shootout: arrayType(QualifyingResultSchema),
  readiness: ReadinessSchema.optional()
}).passthrough();
const exampleRaceResults = {
  year: 2024,
  round: 1,
  results: {
    qualifying: [{ position: 1, driver_code: "VER", driver_name: "Max Verstappen", q3: "1:29.179" }],
    race: [{ position: 1, driver_code: "VER", driver_name: "Max Verstappen", points: 25, grid: 1, status: "Finished" }]
  },
  readiness: exampleReadiness
};
const exampleQualifying = {
  year: 2024,
  round: 1,
  qualifying: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", q1: "1:30.031", q2: "1:29.374", q3: "1:29.179" }
  ],
  readiness: exampleReadiness
};
const examplePractice = {
  year: 2024,
  round: 1,
  session: "FP1",
  practice: [{ driver_code: "VER", driver_name: "Max Verstappen", lap_time: "1:31.000", laps: 22 }],
  readiness: exampleReadiness
};
const exampleSprint = {
  year: 2024,
  round: 5,
  sprint: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", team: "Red Bull Racing", points: 8, grid: 1, status: "Finished" }
  ],
  readiness: exampleReadiness
};
const exampleSprintShootout = {
  year: 2024,
  round: 5,
  sprint_shootout: [
    { position: 1, driver_code: "VER", driver_name: "Max Verstappen", q1: "1:30.500", q2: "1:30.020", q3: "1:29.780" }
  ],
  readiness: exampleReadiness
};
const Route$j = createFileRoute("/api/f1/races/$year/$round/sprint-shootout")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/races/${year}/${round}/sprint-shootout/`, SprintShootoutResponseSchema);
      }
    }
  }
});
const Route$i = createFileRoute("/api/f1/races/$year/$round/sprint")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/races/${year}/${round}/sprint/`, SprintResponseSchema);
      }
    }
  }
});
const Route$h = createFileRoute("/api/f1/races/$year/$round/results")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/races/${year}/${round}/results/`, RaceResultsResponseSchema);
      }
    }
  }
});
const Route$g = createFileRoute("/api/f1/races/$year/$round/qualifying")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/races/${year}/${round}/qualifying/`, QualifyingResponseSchema);
      }
    }
  }
});
const UnifiedFullSessionResponseSchema = objectType({
  meta: recordType(stringType(), unknownType()).optional(),
  positions: unknownType().optional(),
  telemetry: unknownType().optional(),
  incidents: unknownType().optional(),
  readiness: ReadinessSchema.optional()
}).passthrough();
const exampleUnifiedFullSession = {
  meta: { year: 2024, round: 1, session: "race" },
  positions: [{ lap: 1, order: ["VER", "LEC", "RUS"] }],
  telemetry: { samples: 184321 },
  incidents: [{ lap: 18, type: "vsc" }],
  readiness: exampleReadiness
};
const TimelineMetaSchema = objectType({
  year: numberType().int().describe("Season year."),
  round: numberType().int().describe("Round number."),
  session: stringType().optional().describe("Session id, e.g. R/Q/FP1."),
  row_count: numberType().int().optional().describe("Number of rows in `data`."),
  extracted_at: stringType().optional()
}).passthrough();
function timelineEnvelope(row) {
  return objectType({
    meta: TimelineMetaSchema,
    filters_applied: recordType(stringType(), unknownType()).optional(),
    data: arrayType(row)
  }).passthrough();
}
const WeatherRowSchema = objectType({
  time_seconds: numberType().optional().describe("Seconds from session start."),
  air_temp_c: numberType().optional().describe("Air temperature in °C."),
  track_temp_c: numberType().optional().describe("Track surface temperature in °C."),
  humidity_pct: numberType().optional(),
  wind_speed_kph: numberType().optional(),
  wind_direction_deg: numberType().optional(),
  rainfall: booleanType().optional().describe("Whether rain is detected."),
  pressure_hpa: numberType().optional()
}).passthrough();
const WeatherResponseSchema = timelineEnvelope(WeatherRowSchema);
const PitStopRowSchema = objectType({
  driver_code: stringType().describe("FIA driver code."),
  lap: numberType().int().describe("Lap on which the stop occurred."),
  stop_number: numberType().int().optional(),
  stop_duration_seconds: numberType().optional().describe("Stationary time, seconds."),
  time_gain_loss_seconds: numberType().optional().describe("Estimated net time lost vs. clean lap."),
  compound_out: stringType().optional()
}).passthrough();
const PitStopsResponseSchema = timelineEnvelope(PitStopRowSchema);
const IncidentRowSchema = objectType({
  lap: numberType().int().optional(),
  time_seconds: numberType().optional(),
  message_type: stringType().optional().describe("Race control message category."),
  flag: stringType().optional().describe("Flag colour, e.g. YELLOW / RED / SC."),
  drivers_involved: arrayType(stringType()).optional(),
  message: stringType().optional()
}).passthrough();
const IncidentsResponseSchema = timelineEnvelope(IncidentRowSchema);
const PositionChangeRowSchema = objectType({
  lap: numberType().int(),
  driver_code: stringType(),
  position: numberType().int().optional(),
  position_change: numberType().int().optional().describe("Delta vs previous lap."),
  gap_to_leader_seconds: numberType().optional(),
  interval_seconds: numberType().nullable().optional()
}).passthrough();
const PositionsResponseSchema = timelineEnvelope(PositionChangeRowSchema);
const DRSRowSchema = objectType({
  lap: numberType().int().optional(),
  driver_code: stringType().optional(),
  drs_available: booleanType().optional().describe("DRS was enabled in this zone."),
  drs_activated: booleanType().optional().describe("Driver actually opened DRS."),
  zone: stringType().optional()
}).passthrough();
const DRSResponseSchema = timelineEnvelope(DRSRowSchema);
const TrackStatusRowSchema = objectType({
  time_seconds: numberType().optional(),
  lap: numberType().int().optional(),
  status: stringType().describe("e.g. GREEN, YELLOW, SC, VSC, RED."),
  cause: stringType().optional(),
  affected_zone: stringType().optional()
}).passthrough();
const TrackStatusResponseSchema = timelineEnvelope(TrackStatusRowSchema);
const exampleEnvelopeMeta = { year: 2024, round: 1, session: "R", row_count: 1, extracted_at: "2024-03-02T15:00:00Z" };
const exampleWeather = {
  meta: exampleEnvelopeMeta,
  filters_applied: {},
  data: [
    { time_seconds: 0, air_temp_c: 24.5, track_temp_c: 32.1, humidity_pct: 41, wind_speed_kph: 8.2, wind_direction_deg: 220, rainfall: false, pressure_hpa: 1013 }
  ]
};
const examplePitStops = {
  meta: exampleEnvelopeMeta,
  filters_applied: { driver: "VER" },
  data: [{ driver_code: "VER", lap: 17, stop_number: 1, stop_duration_seconds: 2.3, time_gain_loss_seconds: -21.8, compound_out: "HARD" }]
};
const exampleIncidents = {
  meta: exampleEnvelopeMeta,
  filters_applied: {},
  data: [{ lap: 18, message_type: "FLAG", flag: "VSC", drivers_involved: ["STR"], message: "Virtual Safety Car deployed" }]
};
const examplePositions = {
  meta: exampleEnvelopeMeta,
  filters_applied: { driver: "VER" },
  data: [{ lap: 1, driver_code: "VER", position: 1, position_change: 0, gap_to_leader_seconds: 0, interval_seconds: null }]
};
const exampleDRS = {
  meta: exampleEnvelopeMeta,
  filters_applied: { driver: "VER" },
  data: [{ lap: 5, driver_code: "VER", drs_available: true, drs_activated: true, zone: "Z1" }]
};
const exampleTrackStatus = {
  meta: exampleEnvelopeMeta,
  filters_applied: {},
  data: [{ time_seconds: 1234.5, lap: 18, status: "VSC", cause: "Debris on track", affected_zone: "Sector 2" }]
};
const Route$f = createFileRoute("/api/f1/unified/races/$year/$round/weather")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/unified/races/${year}/${round}/weather/`, WeatherResponseSchema);
      }
    }
  }
});
const Route$e = createFileRoute("/api/f1/unified/races/$year/$round/track-status")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/unified/races/${year}/${round}/track-status/`, TrackStatusResponseSchema);
      }
    }
  }
});
const Route$d = createFileRoute("/api/f1/unified/races/$year/$round/positions")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/unified/races/${year}/${round}/positions/`, PositionsResponseSchema);
      }
    }
  }
});
const Route$c = createFileRoute("/api/f1/unified/races/$year/$round/pit-stops")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/unified/races/${year}/${round}/pit-stops/`, PitStopsResponseSchema);
      }
    }
  }
});
const Route$b = createFileRoute("/api/f1/unified/races/$year/$round/incidents")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/unified/races/${year}/${round}/incidents/`, IncidentsResponseSchema);
      }
    }
  }
});
const Route$a = createFileRoute("/api/f1/unified/races/$year/$round/full-session")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(
          `/api/unified/races/${year}/${round}/full-session/`,
          UnifiedFullSessionResponseSchema
        );
      }
    }
  }
});
const Route$9 = createFileRoute("/api/f1/unified/races/$year/$round/drs")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/unified/races/${year}/${round}/drs/`, DRSResponseSchema);
      }
    }
  }
});
const Route$8 = createFileRoute("/api/f1/races/$year/$round/practice/$session")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        const session = params.session;
        if (year === null || round === null) return badRequest("year and round must be integers");
        if (!session) return badRequest("session is required (e.g. FP1, FP2, FP3)");
        return proxyF1(
          `/api/races/${year}/${round}/practice/${encodeURIComponent(session)}/`,
          PracticeResponseSchema
        );
      }
    }
  }
});
const MetaSchema = recordType(stringType(), unknownType()).optional();
const FiltersSchema = recordType(stringType(), unknownType()).optional();
function envelope(data) {
  return objectType({
    meta: MetaSchema,
    filters_applied: FiltersSchema,
    data
  }).passthrough();
}
const LapAnalysisResponseSchema = envelope(
  arrayType(
    objectType({
      driver_code: stringType(),
      lap_number: numberType().int(),
      lap_time: stringType().nullable().optional(),
      compound: stringType().optional()
    }).passthrough()
  )
);
const StintAnalysisResponseSchema = envelope(
  arrayType(
    objectType({
      driver_code: stringType(),
      stint: numberType().int(),
      compound: stringType().optional(),
      laps: numberType().int().optional(),
      average_lap: stringType().nullable().optional()
    }).passthrough()
  )
);
const PaceAnalysisResponseSchema = envelope(
  arrayType(
    objectType({
      driver_code: stringType(),
      median_lap: stringType().nullable().optional(),
      clean_air_pace: stringType().nullable().optional()
    }).passthrough()
  )
);
const TyreStrategyResponseSchema = envelope(
  arrayType(
    objectType({
      driver_code: stringType(),
      stints: arrayType(
        objectType({
          compound: stringType(),
          start_lap: numberType().int(),
          end_lap: numberType().int()
        }).passthrough()
      ).optional()
    }).passthrough()
  )
);
const SectorAnalysisResponseSchema = envelope(
  arrayType(
    objectType({
      driver_code: stringType(),
      sector1: stringType().nullable().optional(),
      sector2: stringType().nullable().optional(),
      sector3: stringType().nullable().optional(),
      ideal_lap: stringType().nullable().optional()
    }).passthrough()
  )
);
const TelemetryAnalysisResponseSchema = envelope(unknownType());
const TelemetryOverlayResponseSchema = envelope(unknownType());
const TelemetrySummaryResponseSchema = envelope(unknownType());
const exampleLapAnalysis = {
  meta: { year: 2024, round: 1, total_laps: 57 },
  filters_applied: { driver_code: null },
  data: [
    { driver_code: "VER", lap_number: 1, lap_time: "1:35.123", compound: "SOFT" },
    { driver_code: "VER", lap_number: 2, lap_time: "1:33.812", compound: "SOFT" }
  ]
};
const exampleStintAnalysis = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [{ driver_code: "HAM", stint: 1, compound: "MEDIUM", laps: 18, average_lap: "1:34.502" }]
};
const examplePaceAnalysis = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [{ driver_code: "VER", median_lap: "1:34.211", clean_air_pace: "1:33.802" }]
};
const exampleTyreStrategy = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [
    {
      driver_code: "VER",
      stints: [
        { compound: "SOFT", start_lap: 1, end_lap: 18 },
        { compound: "HARD", start_lap: 19, end_lap: 57 }
      ]
    }
  ]
};
const exampleSectorAnalysis = {
  meta: { year: 2024, round: 1 },
  filters_applied: {},
  data: [
    { driver_code: "VER", sector1: "29.812", sector2: "37.901", sector3: "25.498", ideal_lap: "1:33.211" }
  ]
};
const exampleTelemetry = {
  meta: { year: 2024, round: 1, session: "R", row_count: 602, limit_max: 3e3, can_proceed: true, available_data: [], unavailable_data: [], message: null, warnings: [] },
  filters_applied: { driver: "HAM", lap: 1, limit_points: 1e3, stride: 1, sector_start: null, sector_end: null },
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
const exampleTelemetryOverlay = {
  meta: { year: 2024, round: 1, session: "R", row_count: 602, limit_max: 3e3, can_proceed: true, available_data: ["telemetry_overlay_persisted"], unavailable_data: [], message: null, warnings: [] },
  filters_applied: { driver_a: "HAM", driver_b: "VER", lap_a: 1, lap_b: 1, limit_points: 1e3, stride: 1, sector_start: null, sector_end: null },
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
const exampleTelemetrySummary = {
  meta: { year: 2024, round: 1, session: "R", row_count: 2, limit_max: 3e3, can_proceed: true, available_data: [], unavailable_data: [], message: null, warnings: [] },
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
const Route$7 = createFileRoute("/api/f1/analysis/races/$year/$round/tyre-strategy")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(
          `/api/analysis/races/${year}/${round}/tyre-strategy/`,
          TyreStrategyResponseSchema
        );
      }
    }
  }
});
const Route$6 = createFileRoute("/api/f1/analysis/races/$year/$round/telemetry")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        const url = new URL(request.url);
        return proxyF1(
          `/api/analysis/races/${year}/${round}/telemetry/`,
          TelemetryAnalysisResponseSchema,
          {
            query: {
              driver_code: url.searchParams.get("driver_code") ?? void 0,
              lap: url.searchParams.get("lap") ?? void 0,
              channels: url.searchParams.get("channels") ?? void 0
            }
          }
        );
      }
    }
  }
});
const Route$5 = createFileRoute("/api/f1/analysis/races/$year/$round/stints")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/analysis/races/${year}/${round}/stints/`, StintAnalysisResponseSchema);
      }
    }
  }
});
const Route$4 = createFileRoute("/api/f1/analysis/races/$year/$round/sector-analysis")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(
          `/api/analysis/races/${year}/${round}/sector-analysis/`,
          SectorAnalysisResponseSchema
        );
      }
    }
  }
});
const Route$3 = createFileRoute("/api/f1/analysis/races/$year/$round/pace")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/analysis/races/${year}/${round}/pace/`, PaceAnalysisResponseSchema);
      }
    }
  }
});
const Route$2 = createFileRoute("/api/f1/analysis/races/$year/$round/laps")({
  server: {
    handlers: {
      GET: async ({ params }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        return proxyF1(`/api/analysis/races/${year}/${round}/laps/`, LapAnalysisResponseSchema);
      }
    }
  }
});
const Route$1 = createFileRoute("/api/f1/analysis/races/$year/$round/telemetry/summary")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        const url = new URL(request.url);
        return proxyF1(
          `/api/analysis/races/${year}/${round}/telemetry/summary/`,
          TelemetrySummaryResponseSchema,
          { query: { driver_code: url.searchParams.get("driver_code") ?? void 0 } }
        );
      }
    }
  }
});
const Route = createFileRoute("/api/f1/analysis/races/$year/$round/telemetry/overlay")({
  server: {
    handlers: {
      GET: async ({ params, request }) => {
        const year = parseIntParam(params.year);
        const round = parseIntParam(params.round);
        if (year === null || round === null) return badRequest("year and round must be integers");
        const url = new URL(request.url);
        return proxyF1(
          `/api/analysis/races/${year}/${round}/telemetry/overlay/`,
          TelemetryOverlayResponseSchema,
          {
            query: {
              drivers: url.searchParams.get("drivers") ?? void 0,
              lap: url.searchParams.get("lap") ?? void 0
            }
          }
        );
      }
    }
  }
});
const IndexRoute = Route$v.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$w
});
const ApiRegisterRoute = Route$u.update({
  id: "/api/register",
  path: "/api/register",
  getParentRoute: () => Route$w
});
const ApiProxySplatRoute = Route$t.update({
  id: "/api/proxy/$",
  path: "/api/proxy/$",
  getParentRoute: () => Route$w
});
const ApiF1RacesYearRoute = Route$s.update({
  id: "/api/f1/races/$year",
  path: "/api/f1/races/$year",
  getParentRoute: () => Route$w
});
const ApiF1DriversSearchByNameRoute = Route$r.update({
  id: "/api/f1/drivers/search-by-name",
  path: "/api/f1/drivers/search-by-name",
  getParentRoute: () => Route$w
});
const ApiF1DriversSearchRoute = Route$q.update({
  id: "/api/f1/drivers/search",
  path: "/api/f1/drivers/search",
  getParentRoute: () => Route$w
});
const ApiF1DriversYearRoute = Route$p.update({
  id: "/api/f1/drivers/$year",
  path: "/api/f1/drivers/$year",
  getParentRoute: () => Route$w
});
const ApiF1ConstructorsYearRoute = Route$o.update({
  id: "/api/f1/constructors/$year",
  path: "/api/f1/constructors/$year",
  getParentRoute: () => Route$w
});
const ApiF1AuthMeRoute = Route$n.update({
  id: "/api/f1/auth/me",
  path: "/api/f1/auth/me",
  getParentRoute: () => Route$w
});
const ApiF1RacesYearRoundRoute = Route$m.update({
  id: "/$round",
  path: "/$round",
  getParentRoute: () => ApiF1RacesYearRoute
});
const ApiF1DriversDriverCodeCareerRoute = Route$l.update({
  id: "/api/f1/drivers/$driverCode/career",
  path: "/api/f1/drivers/$driverCode/career",
  getParentRoute: () => Route$w
});
const ApiF1DriversDriverCodeYearRoute = Route$k.update({
  id: "/api/f1/drivers/$driverCode/$year",
  path: "/api/f1/drivers/$driverCode/$year",
  getParentRoute: () => Route$w
});
const ApiF1RacesYearRoundSprintShootoutRoute = Route$j.update({
  id: "/sprint-shootout",
  path: "/sprint-shootout",
  getParentRoute: () => ApiF1RacesYearRoundRoute
});
const ApiF1RacesYearRoundSprintRoute = Route$i.update({
  id: "/sprint",
  path: "/sprint",
  getParentRoute: () => ApiF1RacesYearRoundRoute
});
const ApiF1RacesYearRoundResultsRoute = Route$h.update({
  id: "/results",
  path: "/results",
  getParentRoute: () => ApiF1RacesYearRoundRoute
});
const ApiF1RacesYearRoundQualifyingRoute = Route$g.update({
  id: "/qualifying",
  path: "/qualifying",
  getParentRoute: () => ApiF1RacesYearRoundRoute
});
const ApiF1UnifiedRacesYearRoundWeatherRoute = Route$f.update({
  id: "/api/f1/unified/races/$year/$round/weather",
  path: "/api/f1/unified/races/$year/$round/weather",
  getParentRoute: () => Route$w
});
const ApiF1UnifiedRacesYearRoundTrackStatusRoute = Route$e.update({
  id: "/api/f1/unified/races/$year/$round/track-status",
  path: "/api/f1/unified/races/$year/$round/track-status",
  getParentRoute: () => Route$w
});
const ApiF1UnifiedRacesYearRoundPositionsRoute = Route$d.update({
  id: "/api/f1/unified/races/$year/$round/positions",
  path: "/api/f1/unified/races/$year/$round/positions",
  getParentRoute: () => Route$w
});
const ApiF1UnifiedRacesYearRoundPitStopsRoute = Route$c.update({
  id: "/api/f1/unified/races/$year/$round/pit-stops",
  path: "/api/f1/unified/races/$year/$round/pit-stops",
  getParentRoute: () => Route$w
});
const ApiF1UnifiedRacesYearRoundIncidentsRoute = Route$b.update({
  id: "/api/f1/unified/races/$year/$round/incidents",
  path: "/api/f1/unified/races/$year/$round/incidents",
  getParentRoute: () => Route$w
});
const ApiF1UnifiedRacesYearRoundFullSessionRoute = Route$a.update({
  id: "/api/f1/unified/races/$year/$round/full-session",
  path: "/api/f1/unified/races/$year/$round/full-session",
  getParentRoute: () => Route$w
});
const ApiF1UnifiedRacesYearRoundDrsRoute = Route$9.update({
  id: "/api/f1/unified/races/$year/$round/drs",
  path: "/api/f1/unified/races/$year/$round/drs",
  getParentRoute: () => Route$w
});
const ApiF1RacesYearRoundPracticeSessionRoute = Route$8.update({
  id: "/practice/$session",
  path: "/practice/$session",
  getParentRoute: () => ApiF1RacesYearRoundRoute
});
const ApiF1AnalysisRacesYearRoundTyreStrategyRoute = Route$7.update({
  id: "/api/f1/analysis/races/$year/$round/tyre-strategy",
  path: "/api/f1/analysis/races/$year/$round/tyre-strategy",
  getParentRoute: () => Route$w
});
const ApiF1AnalysisRacesYearRoundTelemetryRoute = Route$6.update({
  id: "/api/f1/analysis/races/$year/$round/telemetry",
  path: "/api/f1/analysis/races/$year/$round/telemetry",
  getParentRoute: () => Route$w
});
const ApiF1AnalysisRacesYearRoundStintsRoute = Route$5.update({
  id: "/api/f1/analysis/races/$year/$round/stints",
  path: "/api/f1/analysis/races/$year/$round/stints",
  getParentRoute: () => Route$w
});
const ApiF1AnalysisRacesYearRoundSectorAnalysisRoute = Route$4.update({
  id: "/api/f1/analysis/races/$year/$round/sector-analysis",
  path: "/api/f1/analysis/races/$year/$round/sector-analysis",
  getParentRoute: () => Route$w
});
const ApiF1AnalysisRacesYearRoundPaceRoute = Route$3.update({
  id: "/api/f1/analysis/races/$year/$round/pace",
  path: "/api/f1/analysis/races/$year/$round/pace",
  getParentRoute: () => Route$w
});
const ApiF1AnalysisRacesYearRoundLapsRoute = Route$2.update({
  id: "/api/f1/analysis/races/$year/$round/laps",
  path: "/api/f1/analysis/races/$year/$round/laps",
  getParentRoute: () => Route$w
});
const ApiF1AnalysisRacesYearRoundTelemetrySummaryRoute = Route$1.update({
  id: "/summary",
  path: "/summary",
  getParentRoute: () => ApiF1AnalysisRacesYearRoundTelemetryRoute
});
const ApiF1AnalysisRacesYearRoundTelemetryOverlayRoute = Route.update({
  id: "/overlay",
  path: "/overlay",
  getParentRoute: () => ApiF1AnalysisRacesYearRoundTelemetryRoute
});
const ApiF1RacesYearRoundRouteChildren = {
  ApiF1RacesYearRoundQualifyingRoute,
  ApiF1RacesYearRoundResultsRoute,
  ApiF1RacesYearRoundSprintRoute,
  ApiF1RacesYearRoundSprintShootoutRoute,
  ApiF1RacesYearRoundPracticeSessionRoute
};
const ApiF1RacesYearRoundRouteWithChildren = ApiF1RacesYearRoundRoute._addFileChildren(ApiF1RacesYearRoundRouteChildren);
const ApiF1RacesYearRouteChildren = {
  ApiF1RacesYearRoundRoute: ApiF1RacesYearRoundRouteWithChildren
};
const ApiF1RacesYearRouteWithChildren = ApiF1RacesYearRoute._addFileChildren(
  ApiF1RacesYearRouteChildren
);
const ApiF1AnalysisRacesYearRoundTelemetryRouteChildren = {
  ApiF1AnalysisRacesYearRoundTelemetryOverlayRoute,
  ApiF1AnalysisRacesYearRoundTelemetrySummaryRoute
};
const ApiF1AnalysisRacesYearRoundTelemetryRouteWithChildren = ApiF1AnalysisRacesYearRoundTelemetryRoute._addFileChildren(
  ApiF1AnalysisRacesYearRoundTelemetryRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  ApiRegisterRoute,
  ApiProxySplatRoute,
  ApiF1AuthMeRoute,
  ApiF1ConstructorsYearRoute,
  ApiF1DriversYearRoute,
  ApiF1DriversSearchRoute,
  ApiF1DriversSearchByNameRoute,
  ApiF1RacesYearRoute: ApiF1RacesYearRouteWithChildren,
  ApiF1DriversDriverCodeYearRoute,
  ApiF1DriversDriverCodeCareerRoute,
  ApiF1AnalysisRacesYearRoundLapsRoute,
  ApiF1AnalysisRacesYearRoundPaceRoute,
  ApiF1AnalysisRacesYearRoundSectorAnalysisRoute,
  ApiF1AnalysisRacesYearRoundStintsRoute,
  ApiF1AnalysisRacesYearRoundTelemetryRoute: ApiF1AnalysisRacesYearRoundTelemetryRouteWithChildren,
  ApiF1AnalysisRacesYearRoundTyreStrategyRoute,
  ApiF1UnifiedRacesYearRoundDrsRoute,
  ApiF1UnifiedRacesYearRoundFullSessionRoute,
  ApiF1UnifiedRacesYearRoundIncidentsRoute,
  ApiF1UnifiedRacesYearRoundPitStopsRoute,
  ApiF1UnifiedRacesYearRoundPositionsRoute,
  ApiF1UnifiedRacesYearRoundTrackStatusRoute,
  ApiF1UnifiedRacesYearRoundWeatherRoute
};
const routeTree = Route$w._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  DriverListResponseSchema as $,
  exampleDriverCareer as A,
  exampleDriverStandings as B,
  exampleMeResponse as C,
  DRSResponseSchema as D,
  PitStopsResponseSchema as E,
  ConstructorStandingsResponseSchema as F,
  TelemetrySummaryResponseSchema as G,
  TelemetryOverlayResponseSchema as H,
  IncidentsResponseSchema as I,
  TelemetryAnalysisResponseSchema as J,
  TyreStrategyResponseSchema as K,
  PaceAnalysisResponseSchema as L,
  StintAnalysisResponseSchema as M,
  LapAnalysisResponseSchema as N,
  SprintShootoutResponseSchema as O,
  PositionsResponseSchema as P,
  SprintResponseSchema as Q,
  PracticeResponseSchema as R,
  SectorAnalysisResponseSchema as S,
  TrackStatusResponseSchema as T,
  UnifiedFullSessionResponseSchema as U,
  QualifyingResponseSchema as V,
  WeatherResponseSchema as W,
  RaceResultsResponseSchema as X,
  RaceDetailResponseSchema as Y,
  RaceScheduleResponseSchema as Z,
  DriverSearchByNameResponseSchema as _,
  exampleDRS as a,
  DriverSeasonResponseSchema as a0,
  DriverCareerResponseSchema as a1,
  DriverStandingsResponseSchema as a2,
  MeResponseSchema as a3,
  router as a4,
  examplePositions as b,
  exampleIncidents as c,
  examplePitStops as d,
  exampleTrackStatus as e,
  exampleWeather as f,
  exampleUnifiedFullSession as g,
  exampleConstructorStandings as h,
  exampleTelemetrySummary as i,
  exampleTelemetryOverlay as j,
  exampleTelemetry as k,
  exampleSectorAnalysis as l,
  exampleTyreStrategy as m,
  examplePaceAnalysis as n,
  exampleStintAnalysis as o,
  exampleLapAnalysis as p,
  exampleSprintShootout as q,
  exampleSprint as r,
  examplePractice as s,
  exampleQualifying as t,
  exampleRaceResults as u,
  exampleRaceDetail as v,
  exampleRaceSchedule as w,
  exampleDriverSearchByName as x,
  exampleDriverList as y,
  exampleDriverSeason as z
};
