import type { Artist } from "@/data/events";

export function ArtistCard({ artist }: { artist: Artist }) {
  const profileUrl = `https://open.spotify.com/artist/${artist.spotifyId}`;

  return (
    <article className="glass min-w-0 overflow-hidden rounded-3xl p-2.5">
      <iframe
        src={`https://open.spotify.com/embed/artist/${artist.spotifyId}?utm_source=generator`}
        title={`${artist.name} photos and music on Spotify`}
        width="100%"
        height={352}
        loading="lazy"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        className="block w-full rounded-xl border-0"
      />
      <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
        <p className="text-xs text-muted-foreground">{artist.genre}</p>
        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 text-xs font-medium text-lime-ink hover:underline"
        >
          Open Spotify
        </a>
      </div>
    </article>
  );
}
