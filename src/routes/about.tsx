import { createFileRoute } from "@tanstack/react-router";
import { PageHero, Section, SectionHeader } from "@/components/Section";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Zimbabwe Events Hub — Our Story & Mission" },
      {
        name: "description",
        content:
          "Zimbabwe Events Hub brings concerts, festivals, sport, nightlife and culture from every Zimbabwean city into one premium platform.",
      },
      { property: "og:title", content: "About Zimbabwe Events Hub" },
      {
        property: "og:description",
        content: "Why we're building Zimbabwe's go-to destination for live culture.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const pillars = [
  {
    title: "For discoverers",
    body: "One feed for concerts, football, festivals, nightlife and food — filtered by your city.",
  },
  {
    title: "For organizers",
    body: "Publish events, upload artwork, manage attendees and see how your audience responds.",
  },
  {
    title: "For culture",
    body: "A platform that puts Zimbabwean artists, venues and creators in front of the whole country.",
  },
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built in Zimbabwe, for Zimbabwe"
        subtitle="We're building the country's go-to destination for discovering what's happening — from Harare rooftops to Victoria Falls festival grounds."
      />

      <Section>
        <SectionHeader eyebrow="Why we exist" title="Three things we care about" />
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="glass rounded-3xl p-7">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="pt-0">
        <div className="glass rounded-3xl p-8 sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">What's coming next</h2>
          <ul className="mt-6 grid gap-3 text-sm text-muted-foreground sm:grid-cols-2">
            {[
              "Online ticket purchasing",
              "QR code ticket validation",
              "Maps and directions",
              "Push notifications",
              "AI event recommendations",
              "Reviews and ratings",
              "Organizer analytics dashboard",
              "Premium memberships",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
