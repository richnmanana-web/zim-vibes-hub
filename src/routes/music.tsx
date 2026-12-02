import { SongList } from "@/components/SongList";
import { createFileRoute } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { PageHero, Section, SectionHeader } from "@/components/Section";
import { artists, songs } from "@/data/events";

export const Route = createFileRoute("/music")({
  head: () => ({
    meta: [
      { title: "Zimbabwean Music — Charts, Artists & New Releases | Events Hub" },
      {
        name: "description",
        content:
          "Trending Zimbabwean songs, top charts, new releases and the artists shaping Amapiano, dancehall, gospel and hip-hop.",
      },
      { property: "og:title", content: "Zimbabwean Music Charts & Artists" },
      {
        property: "og:description",
        content: "Trending songs, new releases and popular Zimbabwean artists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MusicPage,
});

const genres = [
  "Afrobeat",
  "Amapiano",
  "Hip-Hop",
  "Dancehall",
  "Gospel",
  "Sungura",
  "Jazz",
];

function MusicPage() {
  return (
    <>
      <PageHero
        eyebrow="Music"
        title="The sound of Zimbabwe, week by week"
        subtitle="Trending songs, new releases, top charts and the artists everyone is streaming right now."
      />

      <Section>
        <div className="flex flex-wrap gap-2.5">
          {genres.map((g) => (
            <span key={g} className="glass rounded-full px-5 py-2.5 text-sm">
              {g}
            </span>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeader eyebrow="Top charts" title="Trending Songs" />
            <SongList songs={songs} />
          </div>

          <div>
            <SectionHeader eyebrow="Followed most" title="Top Artists" />
            <div className="grid grid-cols-2 gap-4">
              {artists.map((a) => (
                <div key={a.name} className="glass rounded-3xl p-5">
                  <div
                    className="grid size-14 place-items-center rounded-full text-lg font-bold text-primary-foreground"
                    style={{ background: "var(--gradient-emerald)" }}
                  >
                    {a.name.charAt(0)}
                  </div>
                  <p className="mt-3 text-sm font-semibold">{a.name}</p>
                  <p className="text-xs text-muted-foreground">{a.genre}</p>
                  <p className="mt-2 text-xs text-primary">{a.listeners} monthly listeners</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
