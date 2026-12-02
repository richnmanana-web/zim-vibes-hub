import { Smartphone } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { ZimEvent } from "@/data/events";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type CheckoutState =
  | { kind: "idle" }
  | { kind: "starting" }
  | {
      kind: "pending";
      reference: string;
      pollUrl: string;
      instructions: string;
      checking: boolean;
      feedback?: string;
    }
  | { kind: "paid"; reference: string };

function objectValue(value: unknown): Record<string, unknown> | null {
  return typeof value === "object" && value !== null && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function responseMessage(value: unknown, fallback: string): string {
  const message = objectValue(value)?.message;
  return typeof message === "string" ? message : fallback;
}

export function TicketCheckout({ event }: { event: ZimEvent }) {
  const unitPrice = Number(event.price.replace(/[$,]/g, ""));
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<CheckoutState>({ kind: "idle" });
  const [error, setError] = useState("");

  if (!Number.isFinite(unitPrice) || unitPrice <= 0) return null;

  async function startCheckout(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setState({ kind: "starting" });

    try {
      const response = await fetch("/api/paynow/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ eventId: event.id, quantity, email, phone }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const data = objectValue(payload);

      if (
        !response.ok ||
        typeof data?.reference !== "string" ||
        typeof data.pollUrl !== "string" ||
        typeof data.instructions !== "string"
      ) {
        setState({ kind: "idle" });
        setError(responseMessage(payload, "Could not start EcoCash checkout. Please try again."));
        return;
      }

      setState({
        kind: "pending",
        reference: data.reference,
        pollUrl: data.pollUrl,
        instructions: data.instructions,
        checking: false,
      });
    } catch {
      setState({ kind: "idle" });
      setError("Could not reach the checkout service. Check your connection and try again.");
    }
  }

  async function checkPayment(pending: Extract<CheckoutState, { kind: "pending" }>) {
    setError("");
    setState({ ...pending, checking: true, feedback: undefined });

    try {
      const response = await fetch("/api/paynow/status", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ pollUrl: pending.pollUrl }),
      });
      const payload: unknown = await response.json().catch(() => null);
      const data = objectValue(payload);

      if (!response.ok || typeof data?.paid !== "boolean" || typeof data.status !== "string") {
        setState({
          ...pending,
          checking: false,
          feedback: responseMessage(payload, "Unable to verify yet."),
        });
        return;
      }

      if (data.paid) {
        setState({ kind: "paid", reference: pending.reference });
        return;
      }

      setState({
        ...pending,
        checking: false,
        feedback: `Paynow status: ${data.status}. Approve the EcoCash request, then check again.`,
      });
    } catch {
      setState({
        ...pending,
        checking: false,
        feedback: "Unable to verify yet. Please try again.",
      });
    }
  }

  const total = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(unitPrice * quantity);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" className="rounded-full">
          <Smartphone />
          Buy tickets
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto sm:w-full">
        <DialogHeader>
          <DialogTitle>Pay with EcoCash</DialogTitle>
          <DialogDescription>
            {event.name} · {event.price} per ticket
          </DialogDescription>
        </DialogHeader>

        {state.kind === "paid" ? (
          <div
            className="space-y-3 rounded-2xl border border-primary/30 bg-primary/10 p-4"
            role="status"
          >
            <p className="font-semibold">Paynow confirmed your payment.</p>
            <p className="text-sm text-muted-foreground">
              Booking reference:{" "}
              <span className="font-semibold text-foreground">{state.reference}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Ticket delivery is not automated yet. Keep this reference and confirm entry with the
              event organizer.
            </p>
          </div>
        ) : state.kind === "pending" ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-secondary p-4">
              <p className="text-sm font-medium">{state.instructions}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                Reference: {state.reference} · Total: {total}
              </p>
            </div>
            {state.feedback && (
              <p className="text-sm text-muted-foreground" role="status">
                {state.feedback}
              </p>
            )}
            <Button
              type="button"
              className="w-full rounded-full"
              disabled={state.checking}
              onClick={() => void checkPayment(state)}
            >
              {state.checking ? "Checking with Paynow…" : "Check payment status"}
            </Button>
          </div>
        ) : (
          <form className="space-y-4" onSubmit={startCheckout}>
            <label className="block space-y-2 text-sm font-medium">
              Number of tickets
              <select
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full rounded-xl border border-input bg-background px-3 py-2.5"
              >
                {[1, 2, 3, 4, 5, 6].map((count) => (
                  <option key={count} value={count}>
                    {count}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-2 text-sm font-medium">
              EcoCash number
              <Input
                required
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder="0771234567"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
              <span className="block text-xs font-normal text-muted-foreground">
                EcoCash on Econet numbers (077 or 078).
              </span>
            </label>
            <label className="block space-y-2 text-sm font-medium">
              Email for your payment reference
              <Input
                required
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <div className="flex items-center justify-between rounded-xl bg-secondary px-4 py-3 text-sm">
              <span>Total</span>
              <span className="font-bold">{total}</span>
            </div>
            {error && (
              <p className="text-sm text-destructive" role="alert">
                {error}
              </p>
            )}
            <Button
              type="submit"
              className="w-full rounded-full"
              disabled={state.kind === "starting"}
            >
              {state.kind === "starting" ? "Connecting to Paynow…" : "Send EcoCash payment prompt"}
            </Button>
            <p className="text-xs text-muted-foreground">
              You’ll receive an EcoCash prompt on your phone. Confirm the amount before approving
              it.
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
