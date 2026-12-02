import { useEffect, useRef, useState } from "react";
import { ExternalLink, Pause, Play } from "lucide-react";
import type { Song } from "@/data/events";

export function SongList({ songs }: { songs: Song[] }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<number | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  function toggle(s: Song) {
    if (!s.audio) return;
    if (playing === s.rank) {
      audioRef.current?.pause();
      setPlaying(null);
      return;
    }
    audioRef.current?.pause();
    const a = new Audio(s.audio);
    a.onended = () => setPlaying(null);
    audioRef.current = a;
    a.play()
      .then(() => setPlaying(s.rank))
      .catch(() => setPlaying(null));
  }

  return (
    <ul className="glass divide-y divide-border overflow-hidden rounded-3xl">
      {songs.map((s) => {
        const isOn = playing === s.rank;
        return (
          <li
            key={s.rank}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-5"
          >
            <span className="w-5 text-sm text-muted-foreground">{s.rank}</span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium">{s.title}</p>
              <p className="truncate text-xs text-muted-foreground">{s.artist}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="text-xs text-muted-foreground">{s.length}</span>
              {s.audio ? (
                <button
                  type="button"
                  onClick={() => toggle(s)}
                  aria-label={`${isOn ? "Pause" : "Play"} ${s.title}`}
                  className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  {isOn ? (
                    <Pause className="size-4 fill-current" />
                  ) : (
                    <Play className="size-4 fill-current" />
                  )}
                </button>
              ) : (
                <a
                  href={`https://music.youtube.com/search?q=${encodeURIComponent(`${s.artist} ${s.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Find ${s.title} by ${s.artist} on YouTube Music`}
                  title="Find this song on YouTube Music"
                  className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground"
                >
                  <ExternalLink className="size-4" />
                </a>
              )}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
