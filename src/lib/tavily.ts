// Pure helpers for the Tavily integration. No secrets and no network calls live here.

export type WebResult = { title: string; url: string; snippet: string; source: string };

export function validateQuery(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const q = value.replace(/\s+/g, " ").trim();
  return q.length >= 2 && q.length <= 200 ? q : null;
}

export function cleanSnippet(raw: unknown, max = 240): string {
  if (typeof raw !== "string") return "";
  const text = raw
    .replace(/\[\.\.\.\]/g, " ")
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/-{3,}/g, " ")
    .replace(/[|#*_`>]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, Math.max(cut.lastIndexOf(" "), 80)).trim() + "…";
}

export function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

export function normalizeResults(payload: unknown): WebResult[] {
  const list = (payload as { results?: unknown } | null)?.results;
  if (!Array.isArray(list)) return [];
  const out: WebResult[] = [];
  for (const item of list) {
    const r = item as { title?: unknown; url?: unknown; content?: unknown };
    if (typeof r.url !== "string") continue;
    let parsed: URL;
    try {
      parsed = new URL(r.url);
    } catch {
      continue;
    }
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") continue;
    const source = hostOf(r.url);
    const title = typeof r.title === "string" && r.title.trim() ? r.title.trim() : source;
    out.push({ title, url: parsed.toString(), snippet: cleanSnippet(r.content), source });
  }
  return out;
}
