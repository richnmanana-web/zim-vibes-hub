import { createFileRoute } from "@tanstack/react-router";
import { events } from "@/data/events";
import {
  getPaynowClient,
  isTrustedPollUrl,
  jsonResponse,
  readJsonObject,
  requestIsRateLimited,
} from "@/lib/paynow-server";

export const Route = createFileRoute("/api/paynow/checkout")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        if (requestIsRateLimited(request, "paynow-checkout", 5)) {
          return jsonResponse(
            { message: "Too many checkout attempts. Please wait a moment." },
            429,
          );
        }

        const client = getPaynowClient();
        if (!client) {
          console.error("Paynow integration credentials are not configured");
          return jsonResponse({ message: "EcoCash checkout is not configured yet." }, 503);
        }

        const body = await readJsonObject(request);
        const eventId = body?.eventId;
        const quantity = body?.quantity;
        const email = body?.email;
        const rawPhone = body?.phone;

        if (
          typeof eventId !== "string" ||
          !Number.isInteger(quantity) ||
          typeof quantity !== "number" ||
          quantity < 1 ||
          quantity > 6 ||
          typeof email !== "string" ||
          email.length > 254 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          typeof rawPhone !== "string"
        ) {
          return jsonResponse(
            { message: "Enter a valid email, EcoCash number, and ticket quantity." },
            400,
          );
        }

        const event = events.find((item) => item.id === eventId);
        if (!event) return jsonResponse({ message: "Event not found." }, 404);

        const amount = Number(event.price.replace(/[$,]/g, ""));
        if (!Number.isFinite(amount) || amount <= 0) {
          return jsonResponse({ message: "This event does not require an EcoCash payment." }, 400);
        }

        const phone = rawPhone.replace(/[\s()-]/g, "").replace(/^\+?263/, "0");
        if (!/^07[78]\d{7}$/.test(phone)) {
          return jsonResponse(
            { message: "Enter a valid EcoCash Econet number, such as 0771234567." },
            400,
          );
        }

        const reference = `ZVH-${Date.now()}-${crypto.randomUUID().slice(0, 8)}`;
        const payment = client.createPayment(reference, email);
        payment.add(`${event.name} ticket(s)`, amount, quantity);
        client.resultUrl = "";
        client.returnUrl = "";

        try {
          const result = await client.sendMobile(payment, phone, "ecocash");
          if (!result?.success || !result.pollUrl || !isTrustedPollUrl(result.pollUrl)) {
            console.error(
              "Paynow rejected ticket checkout",
              result?.error ?? "Invalid initiation response",
            );
            return jsonResponse(
              { message: result?.error || "Paynow could not start this payment. Try again." },
              502,
            );
          }

          return jsonResponse({
            reference,
            pollUrl: result.pollUrl,
            instructions:
              result.instructions ?? "Approve the EcoCash prompt on your phone to continue.",
          });
        } catch (error) {
          console.error("Paynow checkout request failed", error);
          return jsonResponse({ message: "Unable to contact Paynow. Please try again." }, 502);
        }
      },
    },
  },
});
