import { Link } from "@tanstack/react-router";
import { Compass, Home, MessageCircle, Plus, User } from "lucide-react";

export function BottomNav() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-50 flex justify-center px-4">
      <nav className="pointer-events-auto flex items-center gap-2 rounded-full glass-strong p-2 shadow-card">
        <Link
          to="/"
          activeOptions={{ exact: true }}
          className="flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground"
          activeProps={{ className: "bg-ink text-ink-foreground" }}
        >
          <Home className="size-4" /> Home
        </Link>
        <Link to="/events" aria-label="Explore" className="grid size-10 place-items-center rounded-full text-muted-foreground" activeProps={{ className: "bg-ink text-ink-foreground" }}>
          <Compass className="size-5" />
        </Link>
        <Link to="/auth" aria-label="Create" className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow">
          <Plus className="size-6" />
        </Link>
        <Link to="/contact" aria-label="Messages" className="grid size-10 place-items-center rounded-full text-muted-foreground" activeProps={{ className: "bg-ink text-ink-foreground" }}>
          <MessageCircle className="size-5" />
        </Link>
        <Link to="/auth" aria-label="Profile" className="grid size-10 place-items-center rounded-full bg-ink text-ink-foreground">
          <User className="size-5" />
        </Link>
      </nav>
    </div>
  );
}
