import { Bookmark, CalendarPlus, Clock, MapPin, Share2, Users } from "lucide-react";
import { useState } from "react";
import type { ZimEvent } from "@/data/events";
import { cn } from "@/lib/utils";

export function EventCard({
  event,
  className,
}: {
  event: ZimEvent;
  className?: string;
}) {
  const [saved, setSaved] = useState(false);

  return (
    <article
      className={cn(
        "group glass overflow-hidden rounded-3xl shadow-card transition-transform duration-500 hover:-translate-y-1.5",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={event.image}
          alt={event.name}
          loading="lazy"
          width={1024}
          height={768}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="bg-veil absolute inset-0" />
        <span className="absolute top-3 left-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
          {event.category}
        </span>
        <button
          aria-label="Save event"
          onClick={() => setSaved((v) => !v)}
          className="glass-strong absolute top-3 right-3 grid size-9 place-items-center rounded-full"
        >
          <Bookmark
            className={cn("size-4", saved ? "fill-primary text-primary" : "text-foreground")}
          />
        </button>
        <div className="absolute bottom-3 left-3 flex items-baseline gap-2">
          <span className="text-3xl leading-none font-bold">{event.date.split(" ")[1]}</span>
          <span className="text-xs tracking-widest text-muted-foreground uppercase">
            {event.date.split(" ")[2]}
          </span>
        </div>
      </div>

      <div className="space-y-3 p-5">
        <h3 className="text-lg font-semibold">{event.name}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">{event.description}</p>

        <div className="grid gap-1.5 text-sm text-muted-foreground">
          <span className="flex items-center gap-2">
            <MapPin className="size-4 text-primary" />
            {event.venue}, {event.city}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="size-4 text-primary" />
            {event.date} · {event.time}
          </span>
          <span className="flex items-center gap-2">
            <Users className="size-4 text-primary" />
            {event.attendees.toLocaleString()} going · {event.ticketsLeft} tickets left
          </span>
        </div>

        <div className="flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-lg font-semibold text-primary">{event.price}</p>
            <p className="text-xs text-muted-foreground">by {event.organizer}</p>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <button
              aria-label="Add to calendar"
              className="grid size-9 place-items-center rounded-full bg-secondary transition-colors hover:text-foreground"
            >
              <CalendarPlus className="size-4" />
            </button>
            <button
              aria-label="Share event"
              className="grid size-9 place-items-center rounded-full bg-secondary transition-colors hover:text-foreground"
            >
              <Share2 className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
