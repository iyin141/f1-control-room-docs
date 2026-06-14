export type HttpMethod = "GET" | "POST";

export interface Param {
  name: string;
  type: string;
  required: boolean;
  description: string;
}

export interface Endpoint {
  method: HttpMethod;
  path: string;
  description?: string;
  pathParams?: Param[];
  queryParams?: Param[];
  exampleResponse?: unknown;
  /** Key into `EXAMPLE_RESPONSES` — when set, the example block is sourced from the typed schema example. */
  schemaKey?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon?: string; // emoji or short text
  method?: HttpMethod; // for endpoint sections, badge in sidebar
}

export interface NavSection {
  label: string;
  items: NavItem[];
}

export interface DocSectionBase {
  id: string;
  label: string;
  breadcrumb: string[]; // e.g. ["Docs", "Endpoints", "Races"]
}

export interface EndpointsSection extends DocSectionBase {
  kind: "endpoints";
  title: string;
  description: string;
  endpoints: Endpoint[];
  extras?: "drivers-callout";
}

export interface DocSection extends DocSectionBase {
  kind: "doc";
}

export type Section = EndpointsSection | DocSection;