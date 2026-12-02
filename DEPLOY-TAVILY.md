# Tavily web search — deployment guide

## How it works

Browser (`WebResults.tsx`) → `POST /api/search` (server route `src/routes/api.search.ts`) → `https://api.tavily.com/search`.
The API key is read from `process.env.TAVILY_API_KEY` **on the server only**. It is never bundled or sent to the browser.
The server validates the query, rate-limits per IP (12/min), times out after 10 s, and returns normalized
`{ title, url, snippet, source }` results. No mock data anywhere.
On the Events page, searches are automatically enriched with Zimbabwe event keywords. If no API key is set,
the route uses Tavily's rate-limited keyless Search mode; configure a key for more dependable production use.

## 1. Get a key

Create one at https://app.tavily.com (free tier available). It looks like `tvly-...`.

## 2. Local test

```sh
cp .env.example .env      # put your key after TAVILY_API_KEY=
bun install               # or npm i
bun run dev               # or npm run dev
```

Open /events, type e.g. "Harare concerts" (3+ characters). After ~0.6 s a "From the web" section appears.
Or: `curl -X POST localhost:8080/api/search -H 'content-type: application/json' -d '{"query":"Harare concerts"}'`

## 3. Live site

**Lovable:** Project → Settings/Cloud → Secrets → add `TAVILY_API_KEY`, then Publish (re-publish after adding the secret).
**Cloudflare (default build target):** Workers & Pages → your project → Settings → Variables and Secrets → add
`TAVILY_API_KEY` as a _Secret_, or `npx wrangler secret put TAVILY_API_KEY`. Make sure the `nodejs_compat` flag is on
so `process.env` is populated, then redeploy.
**Vercel / Netlify / Node host:** add `TAVILY_API_KEY` in the dashboard's environment variables, redeploy.
Never prefix it with `VITE_`, and never commit `.env`.

## 4. Verify on the live domain

`curl -X POST https://YOUR-DOMAIN/api/search -H 'content-type: application/json' -d '{"query":"Harare concerts"}'`

- 200 with `results` → working
- 503 `not_configured` → secret missing or not redeployed
- 502 → key invalid/expired or Tavily outage (check server logs)

## Notes

- The rate limiter is per server instance (best effort). Use a shared store (e.g. Cloudflare KV / Upstash) for strict limits.
- Each search costs 1 Tavily credit (`search_depth: "basic"`).
