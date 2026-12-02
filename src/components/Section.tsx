import type { ReactNode } from "react";
import { images } from "@/data/events";

export function SectionHeader({
  eyebrow,
  title,
  action,
}: {
  eyebrow?: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold tracking-[0.2em] text-lime-ink uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function Section({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`mx-auto max-w-7xl px-4 py-12 sm:px-6 ${className}`}>{children}</section>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className="relative overflow-hidden border-b border-border bg-sky"
      style={{
        backgroundImage: `url(${images.hero})`,
        backgroundPosition: "center 40%",
        backgroundSize: "cover",
      }}
    >
      <div aria-hidden="true" className="absolute inset-0 bg-black/55" />
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: "var(--gradient-emerald)", filter: "blur(120px)" }}
        aria-hidden
      />
      <div className="rise-in relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.25em] text-lime-ink uppercase">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-bold text-white sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-white/90 sm:text-lg">{subtitle}</p>
      </div>
    </div>
  );
}
