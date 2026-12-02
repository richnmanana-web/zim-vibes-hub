import { Bookmark, CalendarPlus, CarFront, Clock, MapPin, Share2, Users } from "lucide-react";
import { useState } from "react";
import type { ZimEvent } from "@/data/events";
import { cn } from "@/lib/utils";
import { TicketCheckout } from "@/components/TicketCheckout";

export function EventCard({ event, className }: { event: ZimEvent; className?: string }) {
  const [saved, setSaved] = useState(false);
  const [rideNotice, setRideNotice] = useState("");
  const [, day, month] = event.date.split(" ");
  const destination = `${event.venue}, ${event.city}, Zimbabwe`;

  function copyRideDestination() {
    if (!navigator.clipboard) {
      setRideNotice(`Enter this destination in inDrive: ${destination}`);
      return;
    }

    void navigator.clipboard.writeText(destination).then(
      () => setRideNotice("Venue copied. Paste it into inDrive's destination field."),
      (error: unknown) => {
        console.error("Could not copy the inDrive destination", error);
        setRideNotice(`Could not copy. Enter this destination in inDrive: ${destination}`);
      },
    );
  }

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-[2rem] bg-card p-2.5 shadow-card transition-transform duration-500 hover:-translate-y-1",
        className,
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
        <img
          src={event.image}
          alt={event.name}
          loading="lazy"
          width={1024}
          height={768}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="bg-veil absolute inset-0" />
        <span className="absolute top-3 left-3 rounded-full bg-card px-3.5 py-1.5 text-xs font-semibold text-foreground">
          {event.category}
        </span>
        {event.isLocalDraft && (
          <span className="absolute top-12 left-3 rounded-full bg-card/90 px-3.5 py-1.5 text-xs font-semibold text-foreground">
            Your local listing
          </span>
        )}
        <button
          aria-label="Save event"
          onClick={() => setSaved((v) => !v)}
          className="absolute top-3 right-3 grid size-9 place-items-center rounded-full bg-card"
        >
          <Bookmark
            className={cn("size-4", saved ? "fill-lime-ink text-lime-ink" : "text-foreground")}
          />
        </button>
        <div className="absolute bottom-3 left-4 flex items-baseline gap-2 text-white">
          <span className="text-3xl leading-none font-bold">{day}</span>
          <span className="text-xs tracking-widest uppercase">{month}</span>
        </div>
      </div>

      <div className="space-y-3 p-3.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-lg leading-snug font-bold">{event.name}</h3>
          <span className="shrink-0 rounded-xl bg-primary/50 px-3 py-1 text-sm font-bold">
            {event.price}
          </span>
        </div>
        <p className="line-clamp-2 text-sm text-muted-foreground">{event.description}</p>

        <div className="flex flex-wrap gap-2 text-xs font-medium">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.city}, Zimbabwe`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${event.venue}, ${event.city} on Google Maps`}
            title="Open in Google Maps"
            className="flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-border px-3 py-1.5 transition-colors hover:text-lime-ink"
          >
            <MapPin className="size-3.5 shrink-0" />
            <span className="truncate">
              {event.venue}, {event.city}
            </span>
          </a>
          <span className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Clock className="size-3.5" /> {event.time}
          </span>
          <span className="flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5">
            <Users className="size-3.5" /> {event.ticketsLeft} left
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">by {event.organizer}</p>
          <div className="flex flex-wrap items-center justify-end gap-1.5">
            {event.isLocalDraft ? (
              <span className="rounded-full border border-border px-3 py-2 text-xs text-muted-foreground">
                Local listing
              </span>
            ) : (
              <TicketCheckout event={event} />
            )}
            <a
              href="https://indrive.com/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={copyRideDestination}
              aria-label={`Copy ${destination} and open inDrive`}
              title="Copy venue and open inDrive"
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold transition-colors hover:border-primary hover:text-lime-ink"
            >
              <CarFront className="size-4" />
              inDrive
            </a>
            <button
              aria-label="Add to calendar"
              className="grid size-10 place-items-center rounded-full border border-border"
            >
              <CalendarPlus className="size-4" />
            </button>
            <button
              aria-label="Share event"
              className="grid size-10 place-items-center rounded-full bg-primary text-primary-foreground"
            >
              <Share2 className="size-4" />
            </button>
          </div>
          {rideNotice && (
            <p className="basis-full text-right text-xs text-muted-foreground" role="status">
              {rideNotice}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
