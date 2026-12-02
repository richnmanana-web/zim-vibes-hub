# Paynow EcoCash checkout

## Get Paynow credentials

1. Register and sign in at [Paynow Zimbabwe](https://www.paynow.co.zw/Customer/Register).
2. Set up a merchant integration under **Other Ways To Get Paid → Create/Manage Shopping Carts → Create Advanced Integration**.
3. Enable EcoCash for the integration and keep its currency consistent with the event prices shown in the app.
4. Copy the Integration ID and request the Integration Key by email. Treat the key as a password.

See Paynow's [official integration-key guide](https://developers.paynow.co.zw/docs/paynow/integration_generation/) and [Node.js quickstart](https://developers.paynow.co.zw/docs/paynow/nodejs_quickstart/).

## Local development

Copy `.env.example` to `.env`, then set:

```dotenv
PAYNOW_INTEGRATION_ID=your-integration-id
PAYNOW_INTEGRATION_KEY=your-integration-key
```

Restart `npm run dev`. The ticket checkout calls `/api/paynow/checkout`, which sends an EcoCash prompt, and `/api/paynow/status`, which verifies the transaction with Paynow. Only server routes read the credentials. Never use a `VITE_` prefix, put secrets in frontend code, or commit `.env`.

The mobile-money integration supports EcoCash on Econet numbers (077/078). This app currently verifies a payment and displays its reference; it does not persist orders, reserve inventory, or issue electronic tickets. Organizers must verify references in Paynow until durable ticket storage and delivery are added.

Google Maps venue links use the Maps search URL and do not require a Google Maps API key. An API key is only needed if the app later adds an embedded Maps API.

## Production

Add `PAYNOW_INTEGRATION_ID` and `PAYNOW_INTEGRATION_KEY` as server-side environment secrets in the hosting provider, then redeploy. For Cloudflare, use **Workers & Pages → Settings → Variables and Secrets** or:

```sh
npx wrangler secret put PAYNOW_INTEGRATION_ID
npx wrangler secret put PAYNOW_INTEGRATION_KEY
```

Use the production integration credentials only after testing with Paynow's development integration. Do not send API keys in chat or store them in source control.
