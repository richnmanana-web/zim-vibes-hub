import { Paynow } from "paynow";

type RuntimeEnv = {
  PAYNOW_INTEGRATION_ID?: string;
  PAYNOW_INTEGRATION_KEY?: string;
};

const requestHits = new Map<string, number[]>();

export function getPaynowClient(): Paynow | null {
  const runtime = globalThis as typeof globalThis & {
    process?: { env?: RuntimeEnv };
  };
  const env = runtime.process?.env;
  const integrationId = env?.PAYNOW_INTEGRATION_ID;
  const integrationKey = env?.PAYNOW_INTEGRATION_KEY;
  if (!integrationId || !integrationKey) return null;
  return new Paynow(integrationId, integrationKey);
}

export function isTrustedPollUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === "www.paynow.co.zw" &&
      (url.port === "" || url.port === "443") &&
      url.username === "" &&
      url.password === "" &&
      url.pathname.replace(/\/+$/, "") === "/interface/checkstatus"
    );
  } catch {
    return false;
  }
}

export function requestIsRateLimited(request: Request, bucket: string, limit: number): boolean {
  const ip =
    request.headers.get("cf-connecting-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    "unknown";
  const key = `${bucket}:${ip}`;
  const now = Date.now();
  if (requestHits.size > 5000) requestHits.clear();
  const recent = (requestHits.get(key) ?? []).filter((hit) => now - hit < 60_000);
  recent.push(now);
  requestHits.set(key, recent);
  return recent.length > limit;
}

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export async function readJsonObject(request: Request): Promise<Record<string, unknown> | null> {
  let value: unknown;
  try {
    value = await request.json();
  } catch {
    return null;
  }
  if (typeof value !== "object" || value === null || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}
