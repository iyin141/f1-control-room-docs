import type { NavSection, Section } from "./types";
import { ENDPOINT_SECTIONS } from "./endpoints";

const DOC_SECTIONS: Section[] = [
  { id: "introduction", label: "Introduction", kind: "doc", breadcrumb: ["Docs", "Getting Started", "Introduction"] },
  { id: "errors", label: "Errors", kind: "doc", breadcrumb: ["Docs", "Endpoints", "Errors"] },
];

export const SECTIONS: Record<string, Section> = Object.fromEntries(
  [...DOC_SECTIONS, ...ENDPOINT_SECTIONS].map((s) => [s.id, s]),
);

export const NAV_SECTIONS: NavSection[] = [
  {
    label: "Getting Started",
    items: [
      { id: "introduction", label: "Introduction", icon: "⚡" },
    ],
  },
  {
    label: "Endpoints",
    items: [
      ...ENDPOINT_SECTIONS.map((s) => ({
        id: s.id,
        label: s.label,
        method: s.endpoints[0]?.method,
      })),
      { id: "errors", label: "Errors", icon: "⚠️" },
    ],
  },
];