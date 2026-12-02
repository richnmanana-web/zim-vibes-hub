import type { FormEvent } from "react";
import { categories, categoryImages, cities, images, type ZimEvent } from "@/data/events";
import { Button } from "@/components/ui/button";

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary";
const labelClass = "grid gap-1.5 text-sm font-medium";

export function CreateEventForm({ onCreate }: { onCreate: (event: ZimEvent) => void }) {
  function handleSubmit(submitEvent: FormEvent<HTMLFormElement>) {
    submitEvent.preventDefault();
    const form = submitEvent.currentTarget;
    const data = new FormData(form);
    const category = String(data.get("category"));
    const date = new Date(`${String(data.get("date"))}T12:00:00`);

    const event: ZimEvent = {
      id: `local-${crypto.randomUUID()}`,
      name: String(data.get("name")).trim(),
      description: String(data.get("description")).trim(),
      date: new Intl.DateTimeFormat("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }).format(date),
      time: String(data.get("time")),
      venue: String(data.get("venue")).trim(),
      city: String(data.get("city")),
      price: String(data.get("price")).trim(),
      organizer: String(data.get("organizer")).trim(),
      category,
      ticketsLeft: Number(data.get("ticketsLeft")),
      attendees: 0,
      image: categoryImages[category] ?? images.concert,
      isLocalDraft: true,
    };

    onCreate(event);
    form.reset();
  }

  return (
    <form id="create-event-form" onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
      <label className={labelClass}>
        Event name
        <input name="name" required maxLength={100} className={fieldClass} />
      </label>
      <label className={labelClass}>
        Organizer
        <input name="organizer" required maxLength={80} className={fieldClass} />
      </label>
      <label className={labelClass}>
        Category
        <select name="category" required defaultValue={categories[0]} className={fieldClass}>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClass}>
        City
        <select name="city" required defaultValue={cities[0]} className={fieldClass}>
          {cities.map((city) => (
            <option key={city} value={city}>
              {city}
            </option>
          ))}
        </select>
      </label>
      <label className={labelClass}>
        Date
        <input name="date" type="date" required className={fieldClass} />
      </label>
      <label className={labelClass}>
        Start time
        <input name="time" type="time" required className={fieldClass} />
      </label>
      <label className={labelClass}>
        Venue
        <input name="venue" required maxLength={120} className={fieldClass} />
      </label>
      <label className={labelClass}>
        Ticket price
        <input
          name="price"
          required
          maxLength={20}
          placeholder="Free or $10"
          className={fieldClass}
        />
      </label>
      <label className={labelClass}>
        Tickets available
        <input
          name="ticketsLeft"
          type="number"
          required
          min={0}
          max={100000}
          defaultValue={100}
          className={fieldClass}
        />
      </label>
      <label className={`${labelClass} sm:col-span-2`}>
        Description
        <textarea name="description" required maxLength={500} rows={3} className={fieldClass} />
      </label>
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-xs text-muted-foreground">
          Events created here are saved in this browser only. Shared publishing and ticket sales
          need an organizer database.
        </p>
        <Button type="submit" className="rounded-full">
          Save event
        </Button>
      </div>
    </form>
  );
}
