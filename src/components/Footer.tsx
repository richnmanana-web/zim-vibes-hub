import { Link } from "@tanstack/react-router";
import { cities } from "@/data/events";
import zimLogo from "@/assets/zim-e-logo.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link to="/" aria-label="ZIM.E home" className="inline-flex items-center">
            <img src={zimLogo} alt="ZIM.E" className="h-16 w-auto object-contain" />
          </Link>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            Discover concerts, festivals, football, nightlife and culture across Zimbabwe — all in
            one place.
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
                <Link to={l.to} className="transition-colors hover:text-lime-ink">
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
              <Link to="/about" className="transition-colors hover:text-lime-ink">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="transition-colors hover:text-lime-ink">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/auth" className="transition-colors hover:text-lime-ink">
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
