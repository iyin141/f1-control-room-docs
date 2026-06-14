import type { EndpointsSection } from "@/content/types";
import { EndpointBlock } from "./EndpointBlock";
import { Callout } from "./Callout";

export function EndpointSectionView({
  section,
}: {
  section: EndpointsSection;
}) {
  return (
    <>
      <header className="mb-8">
        <h1 className="text-[22px] font-medium text-white">{section.title}</h1>
        <p
          className="mt-2 text-[13px] max-w-[520px] leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          {section.description}
        </p>
      </header>

      {section.extras === "drivers-callout" && (
        <div className="mb-8">
          <div className="mb-6">
            <Callout variant="amber">
              <strong className="text-white">Driver code rules:</strong> Pass exactly 3 alphabetic
              characters for FIA codes (e.g. VER, HAM, LEC) — the server will uppercase them
              automatically. Alternatively, pass a Jolpica provider string id. If an alphabetic code
              is not exactly 3 characters, the API returns a 200 with{" "}
              <code className="font-mono">readiness.can_proceed = false</code> rather than an error
              — check this field before proceeding.
            </Callout>
          </div>
          
          <div className="text-[10px] uppercase tracking-[0.12em] text-white/30 font-medium mb-3">
            CURRENT SEASON DRIVERS
          </div>
          <table className="w-full text-[12px] text-left border-collapse">
            <thead>
              <tr>
                <th className="font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]">Code</th>
                <th className="font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]">Driver Name</th>
                <th className="font-normal text-[10px] uppercase tracking-[0.10em] text-white/30 pb-2 border-b border-white/[0.06]">Constructor</th>
              </tr>
            </thead>
            <tbody>
              {[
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
                { code: "ZHO", name: "Zhou Guanyu", team: "Kick Sauber" },
              ].map(d => (
                <tr key={d.code} className="border-b border-white/[0.04] align-top">
                  <td className="py-2.5 font-mono text-white text-[12px] w-24 pr-4">{d.code}</td>
                  <td className="py-2.5 text-white/55 text-[12px] leading-relaxed">{d.name}</td>
                  <td className="py-2.5 text-white/40 text-[12px] leading-relaxed">{d.team}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {section.extras === "telemetry-callout" && (
        <div className="mb-8">
          <Callout variant="amber">
            <strong className="text-white">Performance Considerations:</strong> Requesting uncompromised data 
            (e.g., all 20 drivers for all 50+ laps) will return hundreds of thousands of points and result in 
            a payload size of around 10MB to 15MB. Ensure your frontend Canvas or WebGL charting library can 
            handle these massive arrays efficiently!
          </Callout>
        </div>
      )}

      <div>
        {section.endpoints.map((ep) => (
          <EndpointBlock
            key={ep.method + ep.path}
            endpoint={ep}
          />
        ))}
      </div>
    </>
  );
}