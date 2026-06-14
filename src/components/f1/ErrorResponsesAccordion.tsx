import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ROWS: Array<{ status: string; meaning: string }> = [
  { status: "400", meaning: "Bad request — invalid parameters" },
  { status: "401", meaning: "Missing or invalid API key" },
  { status: "429", meaning: "Rate limit exceeded" },
  {
    status: "200 with readiness.can_proceed = false",
    meaning: "Request accepted but data unavailable — check `readiness` payload",
  },
];

export function ErrorResponsesAccordion() {
  return (
    <div
      className="mt-12 rounded-[8px]"
      style={{ border: "1px solid var(--border)", background: "var(--card)" }}
    >
      <Accordion type="single" collapsible>
        <AccordionItem value="errors" className="border-0">
          <AccordionTrigger className="px-5 py-3 text-[12px] font-medium hover:no-underline">
            Error responses
          </AccordionTrigger>
          <AccordionContent className="px-5 pb-4">
            <div className="w-full">
              <div
                className="grid grid-cols-[1fr_2fr] gap-4 pb-2 text-[10px] uppercase"
                style={{ color: "var(--text-muted)", letterSpacing: "1px" }}
              >
                <div>Status</div>
                <div>Meaning</div>
              </div>
              {ROWS.map((r) => (
                <div
                  key={r.status}
                  className="grid grid-cols-[1fr_2fr] gap-4 py-2.5 text-[12px]"
                  style={{ borderTop: "1px solid var(--border)" }}
                >
                  <code className="font-mono text-white">{r.status}</code>
                  <span style={{ color: "var(--muted-foreground)" }}>{r.meaning}</span>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}