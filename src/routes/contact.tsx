import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";
import { PageHero, Section } from "@/components/Section";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Zimbabwe Events Hub — List an Event or Partner With Us" },
      {
        name: "description",
        content:
          "Get in touch to list an event, become a verified organizer or partner with Zimbabwe Events Hub.",
      },
      { property: "og:title", content: "Contact Zimbabwe Events Hub" },
      {
        property: "og:description",
        content: "List an event, verify as an organizer or partner with us.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's put your event on the map"
        subtitle="Organizers, venues, artists and partners — tell us what you're planning and we'll get it in front of Zimbabwe."
      />

      <Section>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {[
              { icon: Mail, label: "hello@zimeventshub.co.zw" },
              { icon: Phone, label: "+263 77 000 0000" },
              { icon: MapPin, label: "Harare, Zimbabwe" },
            ].map((c) => (
              <div key={c.label} className="glass flex items-center gap-4 rounded-3xl p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary">
                  <c.icon className="size-4 text-primary" />
                </span>
                <p className="min-w-0 text-sm">{c.label}</p>
              </div>
            ))}
          </div>

          <form
            className="glass space-y-4 rounded-3xl p-6 sm:p-8"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                placeholder="Your name"
                className="rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
              />
              <input
                required
                type="email"
                placeholder="Email address"
                className="rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
              />
            </div>
            <input
              placeholder="Event or organization"
              className="w-full rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <textarea
              required
              rows={5}
              placeholder="Tell us about your event…"
              className="w-full rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <Button type="submit" size="lg" className="w-full rounded-full">
              {sent ? "Thanks — we'll be in touch" : "Send message"}
            </Button>
          </form>
        </div>
      </Section>
    </>
  );
}
