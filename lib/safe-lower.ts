export function safeLower(v: unknown): string {
  if (typeof v === "string" && v) {
    return v.toLowerCase()
  }
  return ""
}
