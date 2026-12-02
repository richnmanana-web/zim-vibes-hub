import { SongList } from "@/components/SongList";
import { createFileRoute } from "@tanstack/react-router";
import { ArtistCard } from "@/components/ArtistCard";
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

const genres = ["Afrobeat", "Amapiano", "Hip-Hop", "Dancehall", "Gospel", "Sungura", "Jazz"];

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
        <div className="mx-auto max-w-3xl">
          <SectionHeader eyebrow="Top charts" title="Trending Songs" />
          <SongList songs={songs} />
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="Followed most" title="Top Artists" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {artists.map((artist) => (
            <ArtistCard key={artist.name} artist={artist} />
          ))}
        </div>
      </Section>
    </>
  );
}
