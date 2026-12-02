import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeader } from "@/components/Section";
import { trending } from "@/data/events";

export const Route = createFileRoute("/entertainment")({
  head: () => ({
    meta: [
      { title: "Entertainment in Zimbabwe — Movies, Comedy & Theatre | Events Hub" },
      {
        name: "description",
        content:
          "Movies, premieres, comedy nights, theatre, awards and celebrity updates from across Zimbabwe.",
      },
      { property: "og:title", content: "Entertainment in Zimbabwe" },
      {
        property: "og:description",
        content: "Movies, comedy, theatre, awards and celebrity updates in Zimbabwe.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EntertainmentPage,
});

const strands = [
  { title: "Movies", blurb: "New releases screening in Harare and Bulawayo" },
  { title: "Comedy", blurb: "Stand-up line-ups and open mics every week" },
  { title: "Theatre", blurb: "Stage productions from Reps to the City Hall" },
  { title: "TV Shows", blurb: "Local series and what everyone is watching" },
  { title: "Awards", blurb: "ZIMA, NAMA and the season's ceremonies" },
  { title: "Premieres", blurb: "Red carpets and first-look screenings" },
];

function EntertainmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Entertainment"
        title="Screens, stages and everything between"
        subtitle="Movies, comedy, theatre, awards, premieres and the celebrity moments people are talking about."
      />

      <Section>
        <SectionHeader eyebrow="Explore" title="Categories" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {strands.map((s) => (
            <div key={s.title} className="glass rounded-3xl p-6">
              <p className="text-lg font-semibold">{s.title}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.blurb}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="Talked about" title="Celebrity & Culture Updates" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trending.slice(0, 3).map((t) => (
            <article key={t.title} className="glass overflow-hidden rounded-3xl">
              <img
                src={t.image}
                alt={t.title}
                loading="lazy"
                width={1024}
                height={768}
                className="h-48 w-full object-cover"
              />
              <div className="p-5">
                <p className="text-xs text-lime-ink">{t.tag}</p>
                <h3 className="mt-1 font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.blurb}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
