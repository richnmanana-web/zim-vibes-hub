import { ExternalLink, Globe, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { WebResult } from "@/lib/tavily";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "done"; results: WebResult[] }
  | { status: "error"; message: string };

const cache = new Map<string, WebResult[]>();

export function WebResults({ query }: { query: string }) {
  const q = query.replace(/\s+/g, " ").trim();
  const [state, setState] = useState<State>({ status: "idle" });
  const [attempt, setAttempt] = useState(0);

  const run = useCallback(async (term: string, signal: AbortSignal) => {
    const cached = cache.get(term);
    if (cached) {
      setState({ status: "done", results: cached });
      return;
    }
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/search", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ query: term, searchType: "events" }),
        signal,
      });
      const data = (await res.json().catch(() => null)) as {
        results?: WebResult[];
        message?: string;
      } | null;
      if (!res.ok || !data?.results) {
        setState({
          status: "error",
          message: data?.message ?? "Web search failed. Please try again.",
        });
        return;
      }
      cache.set(term, data.results);
      setState({ status: "done", results: data.results });
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setState({
        status: "error",
        message: "Couldn’t reach web search. Check your connection and retry.",
      });
    }
  }, []);

  useEffect(() => {
    if (q.length < 3) {
      setState({ status: "idle" });
      return;
    }
    const controller = new AbortController();
    const timer = setTimeout(() => void run(q, controller.signal), 600);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [q, attempt, run]);

  if (state.status === "idle") return null;

  return (
    <section className="mt-10" aria-live="polite">
      <div className="mb-4 flex items-center gap-2">
        <Globe className="size-4 text-lime-ink" />
        <h2 className="text-lg font-bold">Live event results</h2>
        <span className="text-xs text-muted-foreground">for “{q}”</span>
      </div>
      <p className="mb-4 text-xs text-muted-foreground">
        Web results are not verified listings. Confirm dates, location, and ticket details with the
        event organizer.
      </p>

      {state.status === "loading" && (
        <div className="grid gap-3" role="status" aria-label="Searching the web">
          {[0, 1, 2].map((i) => (
            <div key={i} className="glass animate-pulse rounded-3xl p-5">
              <div className="h-4 w-2/3 rounded-full bg-secondary" />
              <div className="mt-3 h-3 w-full rounded-full bg-secondary" />
              <div className="mt-2 h-3 w-4/5 rounded-full bg-secondary" />
            </div>
          ))}
        </div>
      )}

      {state.status === "error" && (
        <div className="glass rounded-3xl p-6 text-center" role="alert">
          <p className="text-sm text-muted-foreground">{state.message}</p>
          <button
            onClick={() => {
              cache.delete(q);
              setAttempt((n) => n + 1);
            }}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            <RefreshCw className="size-4" /> Try again
          </button>
        </div>
      )}

      {state.status === "done" && state.results.length === 0 && (
        <div className="glass rounded-3xl p-8 text-center text-sm text-muted-foreground">
          No event results found on the web for this search.
        </div>
      )}

      {state.status === "done" && state.results.length > 0 && (
        <ul className="grid gap-3">
          {state.results.map((r) => (
            <li key={r.url}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass group block rounded-3xl p-5 transition-transform hover:-translate-y-0.5"
              >
                <p className="text-xs font-medium text-lime-ink">{r.source}</p>
                <h3 className="mt-1 flex items-start gap-2 text-base font-semibold">
                  <span className="flex-1">{r.title}</span>
                  <ExternalLink className="mt-1 size-4 shrink-0 text-muted-foreground" />
                </h3>
                {r.snippet && (
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{r.snippet}</p>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
