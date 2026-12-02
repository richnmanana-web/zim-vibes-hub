import { createFileRoute } from "@tanstack/react-router";
import { EventCard } from "@/components/EventCard";
import { PageHero, Section, SectionHeader } from "@/components/Section";
import { events, fixtures } from "@/data/events";

export const Route = createFileRoute("/sports")({
  head: () => ({
    meta: [
      { title: "Zimbabwe Sports — Football Fixtures, Results & Leagues | Events Hub" },
      {
        name: "description",
        content:
          "Castle Lager PSL fixtures, Warriors matches, rugby, cricket and athletics happening across Zimbabwe.",
      },
      { property: "og:title", content: "Zimbabwe Sports Fixtures & Results" },
      {
        property: "og:description",
        content: "Football fixtures, local leagues and upcoming sporting events in Zimbabwe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SportsPage,
});

const disciplines = [
  "Football",
  "Rugby",
  "Cricket",
  "Basketball",
  "Tennis",
  "Athletics",
  "Boxing",
];

function SportsPage() {
  return (
    <>
      <PageHero
        eyebrow="Sports"
        title="Matchdays across the country"
        subtitle="Fixtures, results and the biggest sporting occasions from the PSL to the Warriors."
      />

      <Section>
        <div className="flex flex-wrap gap-2.5">
          {disciplines.map((d) => (
            <span key={d} className="glass rounded-full px-5 py-2.5 text-sm">
              {d}
            </span>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="This month" title="Upcoming Fixtures" />
        <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
          {fixtures.map((f) => (
            <li
              key={f.home + f.away}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-5 sm:px-5"
            >
              <div className="min-w-0">
                <p className="font-medium">
                  {f.home} <span className="text-muted-foreground">vs</span> {f.away}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {f.venue} · {f.competition}
                </p>
              </div>
              <p className="max-w-24 text-right text-sm text-primary sm:max-w-none">
                {f.date} · {f.time}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="Tickets" title="Sporting Events" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events
            .filter((e) => e.category === "Sports")
            .map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
        </div>
      </Section>
    </>
  );
}
