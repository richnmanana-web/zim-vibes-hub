import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeader } from "@/components/Section";
import { trending } from "@/data/events";

export const Route = createFileRoute("/trending")({
  head: () => ({
    meta: [
      { title: "Trending in Zimbabwe — Songs, Videos & Conversations | Events Hub" },
      {
        name: "description",
        content:
          "Trending Zimbabwean songs, viral videos, football highlights, fashion trends and weekend hotspots.",
      },
      { property: "og:title", content: "Trending in Zimbabwe" },
      {
        property: "og:description",
        content: "What Zimbabwe is watching, streaming and talking about this week.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrendingPage,
});

const topics = [
  "Trending Songs",
  "Viral Videos",
  "Football Highlights",
  "Celebrity News",
  "New Albums",
  "Upcoming Artists",
  "Fashion Trends",
  "Weekend Hotspots",
  "Local Challenges",
  "Popular Conversations",
];

function TrendingPage() {
  return (
    <>
      <PageHero
        eyebrow="Trending"
        title="What Zimbabwe is talking about"
        subtitle="Songs, viral clips, highlights and conversations ranked by what people are actually engaging with."
      />

      <Section>
        <div className="flex flex-wrap gap-2.5">
          {topics.map((t) => (
            <span key={t} className="glass rounded-full px-5 py-2.5 text-sm">
              {t}
            </span>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <SectionHeader eyebrow="This week" title="Top Stories" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((t, i) => (
            <article
              key={t.title}
              className="group glass overflow-hidden rounded-3xl transition-transform duration-500 hover:-translate-y-1.5"
            >
              <div className="relative">
                <img
                  src={t.image}
                  alt={t.title}
                  loading="lazy"
                  width={1024}
                  height={768}
                  className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                  #{i + 1} {t.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.blurb}</p>
                <p className="mt-3 text-xs text-lime-ink">{t.metric}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
