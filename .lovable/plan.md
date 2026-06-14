
## Goal

Rework the docs UI so every endpoint is a collapsible card. Expanding the card reveals:
1. Path & query parameter tables
2. Response shape (field name + type + description, derived from Zod schemas)
3. Example response JSON
4. An inline "Try it" panel (X-API-Key, path-param inputs, Send, live status + body)

Also extend the endpoint catalog to match the supplied F1 backend spec — add Sprint, Sprint-Shootout, and the Unified timeline endpoints (weather, pit-stops, incidents, positions, drs, track-status).

## Files to change

### UI restructure
- `src/components/f1/EndpointBlock.tsx` — turn into a collapsible disclosure:
  - Header row stays as today (method badge + path + chevron, no more side "Try it →" button).
  - Clicking the row toggles an expanded panel that contains, in order:
    - Description
    - Path Parameters table (if any)
    - Query Parameters table (if any)
    - **Response Shape** table — new component
    - Example Response (CodeBlock)
    - Inline **Try it** panel — new component, reuses the request logic from `TryItPanel`
- `src/components/f1/EndpointSectionView.tsx` — drop the separate "detail" sections below the list; all detail now lives inside the expanded card. Keep header + drivers-callout.
- `src/components/f1/DocPage.tsx` — remove the right-hand sticky `TryItPanel` for endpoint sections (inline Try-it replaces it). Keep API-key state lifted (passed to inline panels) so a single key applies to all cards.
- New `src/components/f1/ResponseShapeTable.tsx` — renders `{field, type, description}` rows derived from a Zod schema.
- New `src/components/f1/InlineTryIt.tsx` — extracted/condensed version of `TryItPanel` scoped to one endpoint, rendered inside the expanded card.
- `src/components/f1/TryItPanel.tsx` — keep for now; either reused by `InlineTryIt` internally or deleted once the inline version is in place.

### Schema → response-shape introspection
- New `src/lib/f1/describeSchema.ts` — walks a Zod schema and returns a flat list of `{ path, type, optional, description }` rows (handles `ZodObject`, arrays, unions, nullables, passthrough envelopes like `{meta, filters_applied, data:[…]}`). Uses `.describe()` text when present.
- `src/schemas/f1/*` — add `.describe(...)` annotations on key fields so the response-shape table has human descriptions (positions, times, telemetry channels, readiness, etc.). No runtime shape changes.

### Catalog expansion (`src/content/endpoints.ts` + schemas + routes + client)
Add the missing endpoints:
- **Results section**
  - `GET /api/races/{year}/{round_number}/sprint/`
  - `GET /api/races/{year}/{round_number}/sprint-shootout/`
- **New "Unified" timeline endpoints** (rename current Unified section to "Unified — Timeline" and keep `full-session`):
  - `/api/unified/races/{year}/{round_number}/weather/`
  - `/api/unified/races/{year}/{round_number}/pit-stops/`
  - `/api/unified/races/{year}/{round_number}/incidents/`
  - `/api/unified/races/{year}/{round_number}/positions/`
  - `/api/unified/races/{year}/{round_number}/drs/`
  - `/api/unified/races/{year}/{round_number}/track-status/`

For each new endpoint:
- Add Zod schema in the matching `src/schemas/f1/*.ts` (results.ts for sprint*, unified.ts for timeline rows; each row schema wrapped in the standard `{meta, filters_applied, data:[…]}` envelope).
- Register entry in `src/content/endpointSchemas.ts` (schema + example).
- Add proxy route under `src/routes/api/f1/…`.
- Add typed client fn in `src/api/f1/results.ts` or `src/api/f1/unified.ts`.

### Sidebar
- `src/content/sections.ts` — no structural change; new endpoints surface under existing Results / Unified sections.

## Out of scope
- No changes to auth flow, register route, proxy infra, or design tokens.
- No live backend wiring beyond proxy passthrough.
- `ApiKeyModal` and global API-key persistence stay as-is.

## Acceptance
- Each endpoint card collapses by default; expanding shows params, response shape table, example JSON, and an inline Try-it that hits `/api/proxy/...` with the entered key.
- Response-shape table is generated from the Zod schema (not hand-written), so schema updates flow through automatically.
- Sprint, sprint-shootout, and all six unified timeline endpoints appear in the docs with proxy routes and typed client functions.
- No regression to the right-rail layout on non-endpoint pages (Overview / Auth still render correctly without the sticky Try-it panel).
