import type { ReactNode } from "react";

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
    <div className="mb-6 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 sm:flex sm:justify-between">
      <div className="min-w-0">
        {eyebrow && (
          <p className="text-xs font-semibold tracking-[0.2em] text-primary uppercase">
            {eyebrow}
          </p>
        )}
        <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{title}</h2>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Section({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`mx-auto w-full min-w-0 max-w-7xl px-4 py-8 sm:px-6 sm:py-12 ${className}`}>
      {children}
    </section>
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
    <div className="relative overflow-hidden border-b border-border">
      <div
        className="absolute inset-0 opacity-40"
        style={{ background: "var(--gradient-emerald)", filter: "blur(120px)" }}
        aria-hidden
      />
      <div className="rise-in relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
          {subtitle}
        </p>
      </div>
    </div>
  );
}
