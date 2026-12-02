import { Bookmark, CalendarPlus, Clock, MapPin, Share2, Users } from "lucide-react";
import { useState } from "react";
import type { ZimEvent } from "@/data/events";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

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
        "group glass min-w-0 overflow-hidden rounded-3xl shadow-card transition-transform duration-500 hover:-translate-y-1.5",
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
        <Button variant="ghost" size="icon"
          aria-label="Save event"
          onClick={() => setSaved((v) => !v)}
          className="glass-strong absolute top-3 right-3 size-11 rounded-full"
        >
          <Bookmark
            className={cn("size-4", saved ? "fill-primary text-primary" : "text-foreground")}
          />
        </Button>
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
            <MapPin className="size-4 shrink-0 text-primary" />
            {event.venue}, {event.city}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="size-4 shrink-0 text-primary" />
            {event.date} · {event.time}
          </span>
          <span className="flex items-center gap-2">
            <Users className="size-4 shrink-0 text-primary" />
            {event.attendees.toLocaleString()} going · {event.ticketsLeft} tickets left
          </span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-t border-border pt-4">
          <div className="min-w-0">
            <p className="text-lg font-semibold text-primary">{event.price}</p>
            <p className="text-xs text-muted-foreground">by {event.organizer}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5 text-muted-foreground">
            <Button variant="secondary" size="icon"
              aria-label="Add to calendar"
              className="size-11 rounded-full transition-colors hover:text-foreground"
            >
              <CalendarPlus className="size-4" />
            </Button>
            <Button variant="secondary" size="icon"
              aria-label="Share event"
              className="size-11 rounded-full transition-colors hover:text-foreground"
            >
              <Share2 className="size-4" />
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
