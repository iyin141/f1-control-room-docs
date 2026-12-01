/* eslint-disable prettier/prettier */
import { CodeBlock } from "./CodeBlock";
import { exampleMeResponse } from "@/schemas/f1/auth";

const HTTP_AUTH_EXAMPLE = `GET /api/auth/me/ HTTP/1.1
Host: api.f1data.io
X-API-Key: 00000000-0000-0000-0000-000000000000`;

const AUTH_ME_RESPONSE = exampleMeResponse;


function PageHeader({ title, description }: { title: string; description: string }) {
  return (
    <header className="mb-8">
      <h1 className="text-[22px] font-medium text-white">{title}</h1>
      <p
        className="mt-2 text-[13px] max-w-[520px] leading-relaxed"
        style={{ color: "var(--muted-foreground)" }}
      >
        {description}
      </p>
    </header>
  );
}

function SubLabel({ children }: { children: string }) {
  return (
    <div
      className="text-[10px] font-medium uppercase mb-3 mt-10"
      style={{ color: "var(--muted-foreground)", letterSpacing: "1.2px" }}
    >
      {children}
    </div>
  );
}

export function DocPage({ id, onSelect }: { id: string; onSelect: (id: string) => void }) {
  if (id === "introduction") {
    return (
      <div className="w-full mx-auto pb-10">
        {/* Section 1 — Page Header */}
        <div className="mb-[48px]">
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3">
            GETTING STARTED
          </div>
          <h1 className="font-sans text-[22px] font-medium text-white mb-2">
            Introduction
          </h1>
          <p className="font-sans text-[13px] text-white/60 leading-relaxed max-w-[520px]">
            The F1 Control Room API gives structured access to Formula 1 data from 1950 to the
            latest race: schedules, results, standings, lap and tyre analysis, telemetry, track maps,
            full-session replays, a race chaos score, and a stewards assistant that answers questions
            about the FIA regulations with cited sources. It is the same API that powers the
            F1 Control Room app.
          </p>
          <div className="mt-[32px] border-b border-white/[0.06]"></div>
        </div>

        {/* Section 2 — Data Coverage */}
        <div className="mb-[48px]">
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3">
            DATA COVERAGE
          </div>
          <div className="flex gap-3">
            <div className="flex-1 bg-[#111118] border border-white/[0.06] rounded-[6px] p-5">
              <div className="flex items-center mb-1.5">
                <div className="w-[6px] h-[6px] rounded-full bg-[#00C853] mr-2"></div>
                <div className="font-mono text-[13px] text-white font-medium">1950 — Present</div>
              </div>
              <p className="font-sans text-[12px] text-white/55 leading-relaxed mt-1.5">
                Race results, qualifying classifications, championship
                standings, driver and constructor data. Available for
                every season since the first world championship.
              </p>
            </div>
            <div className="flex-1 bg-[#111118] border border-white/[0.06] rounded-[6px] p-5">
              <div className="flex items-center mb-1.5">
                <div className="w-[6px] h-[6px] rounded-full bg-[#E10600] mr-2"></div>
                <div className="font-mono text-[13px] text-white font-medium">2018 — Present</div>
              </div>
              <p className="font-sans text-[12px] text-white/55 leading-relaxed mt-1.5">
                Lap-by-lap telemetry, sector times, tyre strategy, pace,
                track maps, weather, incidents and chaos scores. From FastF1, with
                TracingInsights archives filling sessions FastF1 cannot load. The current
                season refreshes every hour.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3 — Authentication */}
        <div className="mb-[48px]">
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3">
            AUTHENTICATION
          </div>
          <p className="font-sans text-[13px] text-white/60 leading-relaxed mb-4">
            All requests require an API key passed as a request header.
            Register for a key using the link in the top bar — keys are
            issued instantly via email.
          </p>
          <div className="font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-2">
            REQUEST HEADER
          </div>
          <div className="bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] mb-3">
            <code className="font-mono text-[12px] text-white/70">
              X-API-Key: your-api-key-here
            </code>
          </div>
          <p className="font-sans text-[12px] text-white/40">
            Keys expire after 30 days of inactivity. Re-register at any time using the same email.
          </p>
        </div>

        {/* Section 4 — Quick Start */}
        <div className="mb-[48px]">
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3">
            QUICK START
          </div>
          <p className="font-sans text-[13px] text-white/60 mb-4">
            Make your first request — fetch the 2024 season race schedule.
          </p>

          <div className="font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-2">
            EXAMPLE REQUEST
          </div>
          <div className="relative bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06] mb-4">
            <button
              className="absolute top-3 right-4 font-mono text-[11px] text-white/25 hover:text-white/50 transition-colors cursor-pointer"
              onClick={() => navigator.clipboard.writeText('curl https://api.f1controlroomdocs.com/api/races/2024/ \\\n  -H "X-API-Key: your-api-key-here"')}
            >
              copy
            </button>
            <pre className="font-mono text-[12px] whitespace-pre-wrap leading-relaxed">
              <span className="text-white/40">curl</span>
              <span className="text-white/80"> https://api.f1controlroomdocs.com/api/races/2024/ \</span>
              {"\n"}
              <span className="text-white/40">  -H</span>
              <span className="text-white/80"> "X-API-Key: your-api-key-here"</span>
            </pre>
          </div>

          <div className="font-mono text-[9px] text-white/25 tracking-[0.1em] uppercase mb-2">
            RESPONSE
          </div>
          <div className="bg-[#08080D] rounded-[6px] p-4 border border-white/[0.06]">
            <pre className="font-mono text-[12px] whitespace-pre-wrap leading-relaxed">
              <span className="text-white/30">{"{"}</span>
              {"\n"}
              <span className="text-white/50">  "year": </span><span className="text-white">2024</span>,
              {"\n"}
              <span className="text-white/50">  "races": </span><span className="text-white/30">[</span>
              {"\n"}
              <span className="text-white/30">    {"{"}</span>
              {"\n"}
              <span className="text-white/50">      "round": </span><span className="text-white">1</span>,
              {"\n"}
              <span className="text-white/50">      "name": </span><span className="text-white">"Bahrain Grand Prix"</span>,
              {"\n"}
              <span className="text-white/50">      "date": </span><span className="text-white">"2024-03-02"</span>,
              {"\n"}
              <span className="text-white/50">      "location": </span><span className="text-white">"Sakhir"</span>,
              {"\n"}
              <span className="text-white/50">      "country": </span><span className="text-white">"Bahrain"</span>,
              {"\n"}
              <span className="text-white/50">      "event_format": </span><span className="text-white">"standard"</span>
              {"\n"}
              <span className="text-white/30">    {"}"}</span>
              {"\n"}
              <span className="text-white/30">  ]</span>
              {"\n"}
              <span className="text-white/30">{"}"}</span>
            </pre>
          </div>
        </div>

        {/* Endpoint groups */}
        <div className="mb-[48px]">
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3">
            ENDPOINTS
          </div>
          <p className="font-sans text-[13px] text-white/60 mb-4">
            The API is organized into 9 groups. Select one to see its endpoints, parameters and examples.
          </p>

          <div className="w-full flex flex-col">
            <div className="flex pb-2 border-b border-white/[0.08]">
              <div className="w-56 shrink-0 font-mono text-[10px] text-white/25 tracking-[0.10em] uppercase">GROUP</div>
              <div className="flex-1 font-mono text-[10px] text-white/25 tracking-[0.10em] uppercase">DESCRIPTION</div>
            </div>
            <button type="button" onClick={() => onSelect("races")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/races/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Season schedules, race details, results, qualifying, sprint, practice</div>
            </button>
            <button type="button" onClick={() => onSelect("drivers")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/drivers/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Driver standings, career history, season breakdown, search</div>
            </button>
            <button type="button" onClick={() => onSelect("constructors")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/constructors/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Constructor standings</div>
            </button>
            <button type="button" onClick={() => onSelect("analysis")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/analysis/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Laps, stints, pace, tyre strategy, sectors, telemetry and overlays</div>
            </button>
            <button type="button" onClick={() => onSelect("track-analysis")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/analysis/…/track-map/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Track map, mini-sectors, lap delta between two drivers</div>
            </button>
            <button type="button" onClick={() => onSelect("unified")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/unified/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Full session in one call, weather, pit stops, incidents, positions, DRS, track status</div>
            </button>
            <button type="button" onClick={() => onSelect("chaos")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/chaos/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Chaos score per race, driver and lap; circuit history; driver profiles; the model</div>
            </button>
            <button type="button" onClick={() => onSelect("stewards")} className="flex py-3 border-b border-white/[0.05] items-start hover:bg-white/[0.03] cursor-pointer text-left w-full">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/assistant/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">Stewards assistant: ask a regulations question, stream the cited answer</div>
            </button>
            <div className="flex py-3 items-start">
              <div className="w-56 shrink-0 font-mono text-[12px] text-white">/api/auth/</div>
              <div className="flex-1 font-sans text-[12px] text-white/55">API key registration and key details</div>
            </div>
          </div>
        </div>

        {/* Section 8 — Next Steps */}
        <div className="mb-[48px]">
          <div className="font-mono text-[10px] tracking-[0.15em] uppercase text-white/30 mb-3">
            NEXT STEPS
          </div>
          <div className="flex flex-col gap-2">


            <button type="button" onClick={() => onSelect('races')} className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">Fetch your first race schedule</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">The races endpoint returns season calendars, race results, qualifying data, and practice session results.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">→</div>
              </div>
            </button>

            <button type="button" onClick={() => onSelect('telemetry')} className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">Explore telemetry data</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">Single-driver and overlay telemetry covering speed, throttle, brake, gear, and DRS for any lap since 2018.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">→</div>
              </div>
            </button>

            <button type="button" onClick={() => onSelect('chaos')} className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">Score a race's chaos</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">Chaos scores per race, driver and lap, circuit history, and the model behind them.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">→</div>
              </div>
            </button>

            <button type="button" onClick={() => onSelect('stewards')} className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">Ask the stewards assistant</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">Ask a question about the FIA regulations and stream an answer that cites the articles it used.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">→</div>
              </div>
            </button>

            <a href="https://app.f1controlroomdocs.com" target="_blank" rel="noopener noreferrer" className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">Open the F1 Control Room app</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">See every endpoint in use: season hub, race hub, telemetry, 3D replay, chaos and stewards.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">↗</div>
              </div>
            </a>

            <a href="https://api.f1controlroomdocs.com/api/docs" target="_blank" rel="noopener noreferrer" className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">View Swagger API Docs</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">Explore the interactive OpenAPI (Swagger) documentation for the backend API.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">↗</div>
              </div>
            </a>

            <a href="https://api.f1controlroomdocs.com" target="_blank" rel="noopener noreferrer" className="group block w-full text-left border border-white/[0.06] rounded-[6px] p-4 bg-[#111118] hover:bg-[#16161E] transition-colors duration-100 cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-sans text-[13px] text-white font-medium">Access Backend API</h4>
                  <p className="font-sans text-[12px] text-white/45 mt-1">Go directly to the root of the backend API service.</p>
                </div>
                <div className="text-white/25 group-hover:text-white/60 transition-colors ml-4 flex-shrink-0">↗</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (id === "errors") {
    return (
      <>
        <PageHeader
          title="Error Reference"
          description="Standard HTTP status codes used across the API, their triggers, and resolution steps."
        />
        <div className="space-y-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-white">200 OK</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              The request succeeded. Note that a 200 OK may still contain <code className="font-mono text-[12px] bg-white/[0.06] px-1 rounded">meta.can_proceed = false</code> if the requested subset of data does not exist.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-white">202 Accepted</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              The request was accepted and enqueued for processing.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-[#E10600]">400 Bad Request</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              The request was invalid. This typically means missing required parameters, malformed JSON, or invalid enum values.
            </p>
            <p className="text-[12px] text-white/40">
              <span className="text-white">Resolution:</span> Check the response body for the specific validation error and correct your request.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-[#E10600]">404 Not Found</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              The requested resource could not be found. This occurs if you request a race or driver that does not exist in the database.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-[#E10600]">429 Too Many Requests</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              You have exceeded your API rate limit.
            </p>
            <p className="text-[12px] text-white/40">
              <span className="text-white">Resolution:</span> Wait for your burst bucket to refill or for the hourly window to reset. Check <code className="font-mono text-[12px] bg-white/[0.06] px-1 rounded">/api/auth/me/</code>.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-[#E10600]">500 Internal Server Error</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              Something went wrong on our end. This is a bug.
            </p>
            <p className="text-[12px] text-white/40">
              <span className="text-white">Resolution:</span> Report the error details to support if it persists.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[14px] text-[#E10600]">503 Service Unavailable</span>
            </div>
            <p className="text-[13px] text-white/55 leading-relaxed mb-3">
              The API is temporarily offline for maintenance or overloaded.
            </p>
            <p className="text-[12px] text-white/40">
              <span className="text-white">Resolution:</span> Implement exponential backoff and retry your request later.
            </p>
          </div>

        </div>
      </>
    );
  }

  return null;
}