import { createFileRoute } from "@tanstack/react-router";
import {
  getPaynowClient,
  isTrustedPollUrl,
  jsonResponse,
  readJsonObject,
  requestIsRateLimited,
} from "@/lib/paynow-server";

export const Route = createFileRoute("/api/paynow/status")({
  server: {
    handlers: {
      POST: async ({ request }: { request: Request }) => {
        if (requestIsRateLimited(request, "paynow-status", 20)) {
          return jsonResponse({ message: "Too many status checks. Please wait a moment." }, 429);
        }

        const client = getPaynowClient();
        if (!client) {
          console.error("Paynow integration credentials are not configured");
          return jsonResponse({ message: "EcoCash checkout is not configured yet." }, 503);
        }

        const body = await readJsonObject(request);
        const pollUrl = body?.pollUrl;
        if (typeof pollUrl !== "string" || !isTrustedPollUrl(pollUrl)) {
          return jsonResponse({ message: "Invalid Paynow payment reference." }, 400);
        }

        try {
          const result = await client.pollTransaction(pollUrl);
          if (!result?.status) {
            return jsonResponse({ message: "Paynow did not return a payment status." }, 502);
          }

          return jsonResponse({
            status: result.status,
            paid: result.status.trim().toLowerCase() === "paid",
          });
        } catch (error) {
          console.error("Paynow status check failed", error);
          return jsonResponse({ message: "Unable to verify payment with Paynow." }, 502);
        }
      },
    },
  },
});
