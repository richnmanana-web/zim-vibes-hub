import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Flame, Play, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero.jpg";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/EventCard";
import { Section, SectionHeader } from "@/components/Section";
import { artists, cities, events, fixtures, songs, trending } from "@/data/events";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zimbabwe Events Hub — Discover What's Happening Across Zimbabwe" },
      {
        name: "description",
        content:
          "Concerts, festivals, football, nightlife, cultural events and trending music across Zimbabwe — all in one place.",
      },
      { property: "og:title", content: "Discover What's Happening Across Zimbabwe" },
      {
        property: "og:description",
        content: "Events, music, sports and nightlife from Harare to Victoria Falls.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImage}
          alt="Concert crowd, Harare skyline, Victoria Falls and a floodlit stadium at night"
          width={1920}
          height={1088}
          className="slow-zoom absolute inset-0 size-full object-cover"
        />
        <div className="bg-veil absolute inset-0" />
        <div className="absolute inset-0 bg-background/50" />

        <div className="rise-in relative mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-40">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium">
            <Flame className="size-3.5 text-primary" />
            Zimbabwe's home of live culture
          </span>
          <h1 className="mt-6 max-w-4xl text-4xl leading-[1.05] font-extrabold sm:text-6xl lg:text-7xl">
            Discover What's <span className="text-gradient">Happening</span> Across Zimbabwe
          </h1>
          <p className="mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Concerts, festivals, football, nightlife, cultural events, trending music, and
            entertainment—all in one place.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full shadow-glow">
              <Link to="/events">
                Explore Events <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="rounded-full">
              <Link to="/trending">
                <TrendingUp className="size-4" /> Trending Now
              </Link>
            </Button>
          </div>

          <div className="mt-14 grid max-w-2xl grid-cols-3 gap-4">
            {[
              ["12+", "Cities covered"],
              ["1.4K", "Events listed"],
              ["80K", "Monthly discoveries"],
            ].map(([n, l]) => (
              <div key={l} className="glass rounded-2xl px-4 py-4">
                <p className="text-2xl font-bold text-primary sm:text-3xl">{n}</p>
                <p className="text-xs text-muted-foreground sm:text-sm">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Section>
        <SectionHeader
          eyebrow="Handpicked"
          title="Featured Events"
          action={
            <Button asChild variant="ghost" size="sm">
              <Link to="/events">See all</Link>
            </Button>
          }
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Right now" title="Trending This Week" />
        <div className="no-scrollbar -mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
          {trending.map((t) => (
            <article
              key={t.title}
              className="group relative w-64 shrink-0 snap-start overflow-hidden rounded-3xl shadow-card"
            >
              <img
                src={t.image}
                alt={t.title}
                loading="lazy"
                width={1024}
                height={768}
                className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="bg-veil absolute inset-0" />
              <span className="absolute top-3 left-3 glass rounded-full px-3 py-1 text-xs font-medium">
                {t.tag}
              </span>
              <div className="absolute right-4 bottom-4 left-4">
                <h3 className="text-lg font-semibold">{t.title}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{t.blurb}</p>
                <p className="mt-2 text-xs font-medium text-primary">{t.metric}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <SectionHeader eyebrow="On repeat" title="Trending Zimbabwean Songs" />
            <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
              {songs.map((s) => (
                <li key={s.rank} className="flex items-center gap-4 px-5 py-3.5">
                  <span className="w-5 text-sm text-muted-foreground">{s.rank}</span>
                  <div className="flex-1">
                    <p className="text-sm font-medium">{s.title}</p>
                    <p className="text-xs text-muted-foreground">{s.artist}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{s.length}</span>
                  <button
                    aria-label={`Play ${s.title}`}
                    className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"
                  >
                    <Play className="size-4 fill-current" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <SectionHeader eyebrow="Matchday" title="Football Fixtures" />
            <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
              {fixtures.map((f) => (
                <li key={f.home + f.away} className="px-5 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium">
                      {f.home} <span className="text-muted-foreground">vs</span> {f.away}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {f.date} · {f.time}
                    </p>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {f.venue} · {f.competition}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Weekend plans" title="Nightlife, Food & Festivals" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.slice(3, 6).map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Most streamed" title="Popular Artists" />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {artists.map((a) => (
            <div key={a.name} className="glass rounded-3xl p-5 text-center">
              <div
                className="mx-auto grid size-16 place-items-center rounded-full text-xl font-bold text-primary-foreground"
                style={{ background: "var(--gradient-emerald)" }}
              >
                {a.name.charAt(0)}
              </div>
              <p className="mt-3 text-sm font-semibold">{a.name}</p>
              <p className="text-xs text-muted-foreground">{a.genre}</p>
              <p className="mt-1 text-xs text-primary">{a.listeners} listeners</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Everywhere" title="Browse by City" />
        <div className="flex flex-wrap gap-2.5">
          {cities.map((c) => (
            <Link
              key={c}
              to="/events"
              className="glass rounded-full px-5 py-2.5 text-sm transition-colors hover:text-primary"
            >
              {c}
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
