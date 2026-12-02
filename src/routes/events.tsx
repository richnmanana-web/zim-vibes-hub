import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CreateEventForm } from "@/components/CreateEventForm";
import { EventCard } from "@/components/EventCard";
import { PageHero, Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { WebResults } from "@/components/WebResults";
import { categories, categoryImages, cities, events, type ZimEvent } from "@/data/events";

const LOCAL_EVENTS_KEY = "zim-vibes-local-events";

function isStoredEvent(value: unknown): value is ZimEvent {
  if (!value || typeof value !== "object") return false;
  const event = value as Record<string, unknown>;
  return (
    typeof event.id === "string" &&
    event.id.startsWith("local-") &&
    typeof event.name === "string" &&
    typeof event.description === "string" &&
    typeof event.date === "string" &&
    typeof event.time === "string" &&
    typeof event.venue === "string" &&
    typeof event.city === "string" &&
    typeof event.price === "string" &&
    typeof event.organizer === "string" &&
    typeof event.category === "string" &&
    typeof event.image === "string" &&
    typeof event.ticketsLeft === "number" &&
    typeof event.attendees === "number" &&
    event.isLocalDraft === true
  );
}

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
  const [localEvents, setLocalEvents] = useState<ZimEvent[]>([]);
  const [createOpen, setCreateOpen] = useState(false);
  const [eventNotice, setEventNotice] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LOCAL_EVENTS_KEY);
      if (!saved) return;
      const parsed: unknown = JSON.parse(saved);
      if (!Array.isArray(parsed)) throw new Error("Saved event data is not a list.");
      const validEvents = parsed.filter(isStoredEvent);
      setLocalEvents(validEvents);
      if (validEvents.length !== parsed.length) {
        setEventNotice("Some saved events could not be loaded because their data was invalid.");
      }
    } catch (error) {
      console.error("Could not load saved events", error);
      setEventNotice("Could not load saved events from this browser.");
    }
  }, []);

  const allEvents = useMemo(() => [...localEvents, ...events], [localEvents]);

  const filtered = useMemo(
    () =>
      allEvents.filter((e) => {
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
    [allEvents, query, category, city],
  );

  function addLocalEvent(event: ZimEvent) {
    const nextEvents = [event, ...localEvents];
    setLocalEvents(nextEvents);
    setCreateOpen(false);
    setEventNotice("");
    try {
      window.localStorage.setItem(LOCAL_EVENTS_KEY, JSON.stringify(nextEvents));
      setEventNotice("Event saved in this browser and added to the list.");
    } catch (error) {
      console.error("Could not save event to this browser", error);
      setEventNotice("Event added for this session, but browser storage could not save it.");
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Events"
        title="Every event in Zimbabwe, one place"
        subtitle="Search by name, artist, venue or city — then filter down to exactly the night you're planning."
      />

      <Section>
        <div className="glass mb-6 rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-widest text-lime-ink uppercase">
                For organizers
              </p>
              <h2 className="mt-1 text-xl font-bold">Create an event</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Add your event to the listings on this device.
              </p>
            </div>
            <Button
              type="button"
              aria-expanded={createOpen}
              aria-controls="create-event-form"
              className="w-full shrink-0 rounded-full sm:w-auto"
              onClick={() => setCreateOpen((open) => !open)}
            >
              <Plus className="mr-2 size-4" />
              {createOpen ? "Close form" : "Create event"}
            </Button>
          </div>
          {eventNotice && (
            <p className="mt-4 text-sm text-muted-foreground" role="status">
              {eventNotice}
            </p>
          )}
          {createOpen && <CreateEventForm onCreate={addLocalEvent} />}
        </div>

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
                className={`flex shrink-0 items-center gap-2 rounded-full py-1.5 pr-4 ${
                  categoryImages[c] ? "pl-2" : "pl-4"
                } text-sm transition-colors ${
                  category === c
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {categoryImages[c] && (
                  <img
                    src={categoryImages[c]}
                    alt=""
                    loading="lazy"
                    className="size-8 rounded-full object-cover"
                  />
                )}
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
                    ? "border-primary text-lime-ink"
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
            <p className="text-sm text-muted-foreground">Nothing matches those filters yet.</p>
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

        <WebResults query={query} />
      </Section>
    </>
  );
}
