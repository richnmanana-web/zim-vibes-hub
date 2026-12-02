import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { normalizeResults, validateQuery } from "@/lib/tavily";

const TAVILY_URL = "https://api.tavily.com/search";
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 12;
const hits = new Map<string, number[]>();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

// Best-effort limiter (per server instance). Add a shared limiter if you need strict limits.
function limited(ip: string): boolean {
  const now = Date.now();
  if (hits.size > 5000) hits.clear();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        // The key only ever exists on the server. It is never sent to the browser.
        const env = (globalThis as { process?: { env?: Record<string, string | undefined> } })
          .process?.env;
        const apiKey = env?.TAVILY_API_KEY;

        const ip =
          request.headers.get("cf-connecting-ip") ??
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          "unknown";
        if (limited(ip)) {
          return json(
            { error: "rate_limited", message: "Too many searches. Please wait a moment." },
            429,
          );
        }

        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return json({ error: "bad_request", message: "Invalid request." }, 400);
        }
        const requestBody = body as { query?: unknown; searchType?: unknown } | null;
        const query = validateQuery(requestBody?.query);
        if (!query) {
          return json(
            { error: "bad_request", message: "Enter between 2 and 200 characters." },
            400,
          );
        }
        const searchType = requestBody?.searchType === "events" ? "events" : "general";
        const searchQuery =
          searchType === "events" ? `${query} events Zimbabwe event date venue tickets` : query;

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 10_000);
        try {
          const headers: Record<string, string> = { "content-type": "application/json" };
          if (apiKey) headers.authorization = `Bearer ${apiKey}`;
          else headers["X-Tavily-Access-Mode"] = "keyless";

          const res = await fetch(TAVILY_URL, {
            method: "POST",
            headers,
            body: JSON.stringify({
              query: searchQuery,
              search_depth: "basic",
              topic: "general",
              max_results: 8,
              include_answer: false,
              include_raw_content: false,
            }),
            signal: controller.signal,
          });
          if (res.status === 429) {
            return json({ error: "busy", message: "Search is busy. Try again shortly." }, 429);
          }
          if (!res.ok) {
            console.error("Tavily error", res.status);
            return json({ error: "upstream", message: "Search is temporarily unavailable." }, 502);
          }
          const data: unknown = await res.json();
          return json({ query, results: normalizeResults(data) });
        } catch (error) {
          const timedOut = error instanceof Error && error.name === "AbortError";
          console.error("Tavily request failed", timedOut ? "timeout" : error);
          return json(
            {
              error: timedOut ? "timeout" : "upstream",
              message: timedOut
                ? "Search took too long. Please try again."
                : "Search is temporarily unavailable.",
            },
            504,
          );
        } finally {
          clearTimeout(timer);
        }
      },
    },
  },
});
