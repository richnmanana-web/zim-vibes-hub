import { Link } from "@tanstack/react-router";
import { Compass, Home, MessageCircle, Plus, User } from "lucide-react";

const item =
  "grid size-11 place-items-center rounded-full border border-border bg-card/70 text-muted-foreground transition-transform active:scale-95";
const active = { className: "border-transparent bg-primary text-primary-foreground" };

export function BottomNav() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4 xl:hidden">
      <nav
        aria-label="Main"
        className="pointer-events-auto flex items-center gap-2.5 rounded-full glass-strong p-2 shadow-card"
      >
        <Link
          to="/"
          aria-label="Home"
          activeOptions={{ exact: true }}
          className={item}
          activeProps={active}
        >
          <Home className="size-5" />
        </Link>
        <Link to="/events" aria-label="Explore" className={item} activeProps={active}>
          <Compass className="size-5" />
        </Link>
        <Link
          to="/auth"
          aria-label="Create"
          className="-mt-5 grid size-14 place-items-center rounded-full border-4 border-background bg-primary text-primary-foreground shadow-glow transition-transform active:scale-95"
        >
          <Plus className="size-6" />
        </Link>
        <Link to="/contact" aria-label="Messages" className={item} activeProps={active}>
          <MessageCircle className="size-5" />
        </Link>
        <Link to="/auth" aria-label="Profile" className={item} activeProps={active}>
          <User className="size-5" />
        </Link>
      </nav>
    </div>
  );
}
