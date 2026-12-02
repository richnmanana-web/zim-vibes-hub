import { Link } from "@tanstack/react-router";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/", label: "Home" },
  { to: "/events", label: "Events" },
  { to: "/music", label: "Music" },
  { to: "/sports", label: "Sports" },
  { to: "/entertainment", label: "Entertainment" },
  { to: "/nightlife", label: "Nightlife" },
  { to: "/food-lifestyle", label: "Food & Lifestyle" },
  { to: "/trending", label: "Trending" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:px-6 xl:flex">
        <Link to="/" aria-label="Zimbabwe Events Hub home" className="flex min-w-0 shrink-0 items-center gap-2">
          <span className="grid size-9 place-items-center rounded-xl bg-primary text-base font-bold text-primary-foreground">
            Z
          </span>
          <span className="text-xs leading-tight font-semibold sm:text-sm">
            ZIMBABWE
            <span className="block text-xs font-medium text-primary">EVENTS HUB</span>
          </span>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center xl:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="shrink-0 rounded-full px-2 py-2 text-xs whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground 2xl:text-sm"
              activeProps={{ className: "bg-secondary text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Link
            to="/events"
            aria-label="Search events, artists, venues"
            className="hidden size-11 shrink-0 items-center justify-center rounded-full border border-border bg-secondary/60 text-muted-foreground transition-colors hover:text-foreground md:flex"
          >
            <Search className="size-4" />
          </Link>
          <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
            <Link to="/auth">Log in</Link>
          </Button>
          <Button asChild size="sm" className="rounded-full">
            <Link to="/auth">Sign up</Link>
          </Button>
          <Button
            variant="secondary"
            size="icon"
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((v) => !v)}
            className="size-11 shrink-0 rounded-xl xl:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </div>

      {open && (
        <nav id="mobile-navigation" className="grid max-h-[calc(100dvh-5rem)] gap-1 overflow-y-auto border-t border-border px-4 pb-4 xl:hidden">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm text-muted-foreground hover:bg-secondary hover:text-foreground"
              activeProps={{ className: "bg-secondary text-foreground" }}
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
