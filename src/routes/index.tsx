import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, Bell, Heart, MessageCircle, MoreHorizontal, Play, Plus, Search, Share2 } from "lucide-react";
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
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="bg-sky relative overflow-hidden">
        <div className="rise-in mx-auto max-w-3xl px-4 pt-8 pb-6 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-card text-lg font-bold shadow-card">Z</span>
              <h1 className="text-xl font-semibold">Home</h1>
            </div>
            <div className="flex gap-2">
              <Link to="/trending" className="flex h-11 items-center gap-1.5 rounded-full bg-card px-4 text-sm font-semibold shadow-card">
                <Bell className="size-4" /> 3
              </Link>
              <Link to="/events" aria-label="Search" className="grid size-11 place-items-center rounded-full bg-card shadow-card">
                <Search className="size-4" />
              </Link>
            </div>
          </div>
          <p className="mt-6 max-w-xl text-3xl leading-tight font-bold sm:text-4xl">
            Discover What's Happening Across Zimbabwe
          </p>

          <div className="no-scrollbar -mx-4 mt-6 flex gap-3 overflow-x-auto px-4 pb-2">
            <Link to="/auth" className="flex w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-3xl bg-card p-3 text-xs text-muted-foreground shadow-card">
              <span className="relative grid size-14 place-items-center rounded-full bg-secondary text-lg font-bold text-foreground">
                Z
                <span className="absolute -bottom-1 grid size-5 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Plus className="size-3" />
                </span>
              </span>
              Your story
            </Link>
            {trending.map((t, i) => (
              <Link key={t.title} to="/trending" className="relative h-36 w-24 shrink-0 overflow-hidden rounded-3xl shadow-card">
                <img src={t.image} alt={t.title} className="size-full object-cover" />
                <span className="absolute top-2 left-2 grid size-8 place-items-center rounded-full border-2 border-card bg-primary text-xs font-bold text-primary-foreground">
                  {artists[i % artists.length]?.name.charAt(0)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-5 px-4 py-6 sm:px-6">
        {events.slice(0, 4).map((e, i) => {
          const others = events.filter((x) => x.id !== e.id).slice(i, i + 2);
          return (
            <article key={e.id} className="rounded-[2rem] bg-card p-4 shadow-card sm:p-5">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-full bg-accent font-bold text-primary">
                  {e.organizer.charAt(0)}
                </span>
                <div className="flex-1">
                  <p className="flex items-center gap-1 text-sm font-semibold">
                    {e.organizer} <BadgeCheck className="size-4 fill-primary text-primary-foreground" />
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Posted <span className="font-medium text-primary">{e.name}</span> · {e.city}
                  </p>
                </div>
                <button aria-label="More" className="grid size-9 place-items-center rounded-full bg-secondary">
                  <MoreHorizontal className="size-4" />
                </button>
              </div>

              <div className="relative mx-auto mt-5 h-72 max-w-md sm:h-80">
                {others[0] && (
                  <img src={others[0].image} alt="" className="absolute top-4 left-0 h-56 w-44 -rotate-6 rounded-3xl border-4 border-card object-cover shadow-card sm:h-64 sm:w-52" />
                )}
                {others[1] && (
                  <img src={others[1].image} alt="" className="absolute top-4 right-0 h-56 w-44 rotate-6 rounded-3xl border-4 border-card object-cover shadow-card sm:h-64 sm:w-52" />
                )}
                <img src={e.image} alt={e.name} className="absolute top-0 left-1/2 h-64 w-48 -translate-x-1/2 rounded-3xl border-4 border-card object-cover shadow-card sm:h-72 sm:w-56" />
              </div>

              <p className="mt-4 text-sm">{e.description}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {e.date} · {e.time} · {e.venue}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-3 rounded-full bg-secondary px-4 py-2 text-sm font-medium">
                  <span className="flex items-center gap-1"><Heart className="size-4 fill-destructive text-destructive" /> {(e.attendees / 1000).toFixed(1)}k</span>
                  <span className="flex items-center gap-1"><MessageCircle className="size-4" /> {e.ticketsLeft}</span>
                </span>
                <Link to="/events" className="flex-1 rounded-full bg-secondary px-4 py-2 text-sm text-muted-foreground">
                  Get tickets · {e.price}
                </Link>
                <button aria-label="Share" className="grid size-9 place-items-center rounded-full bg-secondary">
                  <Share2 className="size-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>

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
          {events.slice(4, 7).map((e) => (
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
