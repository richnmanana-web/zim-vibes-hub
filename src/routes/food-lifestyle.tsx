import { createFileRoute } from "@tanstack/react-router";
import { EventCard } from "@/components/EventCard";
import { PageHero, Section, SectionHeader } from "@/components/Section";
import { events } from "@/data/events";

export const Route = createFileRoute("/food-lifestyle")({
  head: () => ({
    meta: [
      { title: "Food & Lifestyle in Zimbabwe — Markets, Brunches & Tastings" },
      {
        name: "description",
        content:
          "Restaurant events, food festivals, pop-up markets, brunches, wine tastings and family activities across Zimbabwe.",
      },
      { property: "og:title", content: "Food & Lifestyle in Zimbabwe" },
      {
        property: "og:description",
        content: "Food festivals, pop-up markets, brunches and wine tastings in Zimbabwe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FoodPage,
});

const strands = [
  "Restaurant Events",
  "Food Festivals",
  "Pop-up Markets",
  "Brunch Events",
  "Wine Tastings",
  "Family Activities",
];

function FoodPage() {
  return (
    <>
      <PageHero
        eyebrow="Food & Lifestyle"
        title="Tables worth booking"
        subtitle="Food festivals, pop-up markets, brunch sessions, tastings and family days out."
      />

      <Section>
        <div className="flex flex-wrap gap-2.5">
          {strands.map((s) => (
            <span key={s} className="glass rounded-full px-5 py-2.5 text-sm">
              {s}
            </span>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="Coming up" title="Food Events" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events
            .filter((e) => ["Food Festivals", "Festivals"].includes(e.category))
            .map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
        </div>
      </Section>
    </>
  );
}
