import { createFileRoute } from "@tanstack/react-router";
import { EventCard } from "@/components/EventCard";
import { PageHero, Section, SectionHeader } from "@/components/Section";
import { events } from "@/data/events";

export const Route = createFileRoute("/nightlife")({
  head: () => ({
    meta: [
      { title: "Zimbabwe Nightlife — Clubs, DJ Events & Rooftop Parties | Events Hub" },
      {
        name: "description",
        content:
          "Clubs, bars, DJ sets, rooftop parties and VIP experiences in Harare, Bulawayo and beyond.",
      },
      { property: "og:title", content: "Zimbabwe Nightlife" },
      {
        property: "og:description",
        content: "Where Zimbabwe goes after dark — clubs, DJ events and rooftop parties.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NightlifePage,
});

const spots = [
  { name: "Club 263", city: "Harare", vibe: "Amapiano & house" },
  { name: "Pabloz Rooftop", city: "Harare", vibe: "Sunset sessions" },
  { name: "Horizon Lounge", city: "Bulawayo", vibe: "Live band nights" },
  { name: "Midlands Rooftop", city: "Gweru", vibe: "Deep house" },
  { name: "The Boma", city: "Victoria Falls", vibe: "Drums & fire shows" },
  { name: "Sanctuary Bar", city: "Mutare", vibe: "Late-night dancehall" },
];

function NightlifePage() {
  return (
    <>
      <PageHero
        eyebrow="Nightlife"
        title="After dark, everywhere"
        subtitle="Clubs, bars, DJ events, rooftop parties and VIP experiences worth the late night."
      />

      <Section>
        <SectionHeader eyebrow="This weekend" title="Nightlife Highlights" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events
            .filter((e) => e.category === "Nightlife")
            .map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="Venues" title="Popular Spots" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spots.map((s) => (
            <div key={s.name} className="glass rounded-3xl p-6">
              <p className="font-semibold">{s.name}</p>
              <p className="text-sm text-muted-foreground">{s.city}</p>
              <p className="mt-3 text-xs text-lime-ink">{s.vibe}</p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
