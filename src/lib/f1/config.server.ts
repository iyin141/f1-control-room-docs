export function getF1Config() {
  const rawBase = process.env.BACKEND_URL ?? "http://localhost:5000";
  const base = rawBase.replace(/^"|"$/g, "");
  const rawKey = process.env.BACKEND_INTERNAL_API_KEY ?? "";
  const key = rawKey.replace(/^"|"$/g, "");
  return { base: base.replace(/\/+$/, ""), key };
}