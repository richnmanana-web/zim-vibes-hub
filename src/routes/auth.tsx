import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Log In or Sign Up — Zimbabwe Events Hub" },
      {
        name: "description",
        content:
          "Create a Zimbabwe Events Hub account to save events, follow artists and get notified about what's next.",
      },
      { property: "og:title", content: "Join Zimbabwe Events Hub" },
      {
        property: "og:description",
        content: "Save events, follow artists and never miss a night out.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("signup");

  return (
    <Section className="max-w-md py-20">
      <div className="glass rounded-3xl p-5 sm:p-8">
        <div className="grid grid-cols-2 gap-1 rounded-full bg-secondary p-1">
          {(["signup", "login"] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`rounded-full py-2 text-sm font-medium transition-colors ${
                mode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground"
              }`}
            >
              {m === "signup" ? "Sign up" : "Log in"}
            </button>
          ))}
        </div>

        <h1 className="mt-7 text-2xl font-bold">
          {mode === "signup" ? "Join the hub" : "Welcome back"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Save events, follow artists and get notified before tickets sell out.
        </p>

        <form className="mt-6 space-y-3" onSubmit={(e) => e.preventDefault()}>
          {mode === "signup" && (
            <input
              placeholder="Full name"
              className="w-full rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            className="w-full rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-border bg-secondary/50 px-4 py-3 text-sm outline-none focus:border-primary"
          />
          <Button size="lg" className="w-full rounded-full" type="submit">
            {mode === "signup" ? "Create account" : "Log in"}
          </Button>
        </form>

        <p className="mt-5 text-center text-xs text-muted-foreground">
          Accounts aren't connected yet — enable Lovable Cloud to switch this on.{" "}
          <Link to="/" className="text-primary">
            Back home
          </Link>
        </p>
      </div>
    </Section>
  );
}
