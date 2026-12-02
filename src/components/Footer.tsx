import { Link } from "@tanstack/react-router";
import { cities } from "@/data/events";

export function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-surface/40 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:mt-24">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 sm:py-14 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid size-9 place-items-center rounded-xl bg-primary font-bold text-primary-foreground">
              Z
            </span>
            <span className="text-sm font-semibold">
              ZIMBABWE
              <span className="block text-xs text-primary">EVENTS HUB</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Discover concerts, festivals, football, nightlife and culture across Zimbabwe —
            all in one place.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {[
              { to: "/events", label: "Events" },
              { to: "/music", label: "Music" },
              { to: "/sports", label: "Sports" },
              { to: "/nightlife", label: "Nightlife" },
              { to: "/trending", label: "Trending" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Cities</h3>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-muted-foreground">
            {cities.slice(0, 8).map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold">Company</h3>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/about" className="transition-colors hover:text-primary">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-primary">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/auth" className="transition-colors hover:text-primary">
                Organizer access
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Zimbabwe Events Hub. Made in Harare.
      </div>
    </footer>
  );
}
