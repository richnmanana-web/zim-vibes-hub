import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { EventCard } from "@/components/EventCard";
import { PageHero, Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { categories, cities, events } from "@/data/events";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events in Zimbabwe — Concerts, Festivals & More | Events Hub" },
      {
        name: "description",
        content:
          "Browse concerts, festivals, sports, comedy and food events across Harare, Bulawayo, Victoria Falls and every Zimbabwean city.",
      },
      { property: "og:title", content: "Events in Zimbabwe" },
      {
        property: "og:description",
        content: "Filter events by category, city and price across Zimbabwe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EventsPage,
});

function EventsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [city, setCity] = useState("All");

  const filtered = useMemo(
    () =>
      events.filter((e) => {
        const q = query.trim().toLowerCase();
        const matchQ =
          !q ||
          [e.name, e.venue, e.city, e.organizer, e.category].some((v) =>
            v.toLowerCase().includes(q),
          );
        return (
          matchQ &&
          (category === "All" || e.category === category) &&
          (city === "All" || e.city === city)
        );
      }),
    [query, category, city],
  );

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Every event in Zimbabwe, one place"
        subtitle="Search by name, artist, venue or city — then filter down to exactly the night you're planning."
      />

      <Section>
        <div className="glass rounded-3xl p-5">
          <div className="relative">
            <Search className="absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, artists, venues…"
              className="w-full rounded-2xl border border-border bg-secondary/50 py-3 pr-4 pl-11 text-sm outline-none focus:border-primary"
            />
          </div>

          <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                  category === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
            {["All", ...cities].map((c) => (
              <button
                key={c}
                onClick={() => setCity(c)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs transition-colors ${
                  city === c
                    ? "border-primary text-primary"
                    : "border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          {filtered.length} event{filtered.length === 1 ? "" : "s"} found
        </p>

        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="glass mt-4 rounded-3xl p-12 text-center">
            <p className="text-sm text-muted-foreground">
              Nothing matches those filters yet.
            </p>
            <Button
              className="mt-4 rounded-full"
              onClick={() => {
                setQuery("");
                setCategory("All");
                setCity("All");
              }}
            >
              Reset filters
            </Button>
          </div>
        )}
      </Section>
    </>
  );
}
