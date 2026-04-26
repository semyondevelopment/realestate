# HomeDirect — direct-to-owner real estate MVP

A Next.js + Vercel MVP for a real estate marketplace **without agents**. Owners list their property for a flat **$50** fee. Buyers and renters browse on an interactive map. Multiple monetization streams are wired in (featured listings, bumps, premium photos, subscription, lead unlocks, partner sponsorships, ad slots).

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS (custom design tokens)
- Clerk (auth) — Vercel Marketplace
- Neon Postgres + Drizzle ORM — Vercel Marketplace
- Stripe Checkout (test mode)
- Vercel Blob (photos)
- MapLibre GL + free OpenStreetMap tiles
- Resend (transactional email) — Vercel Marketplace

## Demo mode

The app **runs without any external services configured**. If `DATABASE_URL` is missing it serves 30 sample listings around Sydney from `lib/sample-data.ts`, so you can hand a preview URL to the client immediately.

To enable the full owner flow (creating listings, taking real $50 payments, sending lead emails) configure the env vars in `.env.example`.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Once a Neon DB is connected:

```bash
npm run db:push     # push schema
npm run db:seed     # load sample listings
```

To test Stripe webhooks locally:

```bash
stripe login
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Deploy

```bash
vercel link
vercel env pull .env.local
vercel deploy           # preview
vercel deploy --prod    # production
```

Add the Stripe webhook endpoint (`https://<domain>/api/stripe/webhook`) in the Stripe dashboard and copy the signing secret into `STRIPE_WEBHOOK_SECRET`.

## Monetization streams (already wired)

| Stream | Status |
| --- | --- |
| $50 listing fee | Stripe Checkout + webhook publishes listing |
| Featured listing ($29 / 7 days) | Pin to top via `featured_until` |
| Bump to top ($9) | Resets `bumped_at` for newest-first sort |
| Premium photo pack ($19) | Unlocks gallery hero + unlimited photos |
| Pro subscription ($29/mo) | Stripe subscription mode (price ID stub) |
| Lead unlock ($5) | Buyer contact details paywall (UI ready) |
| Partner sponsorships | `partners` table + `PartnerStrip` on listing detail |
| Display ads | Ad slot on listing detail (env-flag gated) |

## Routes

- `/` — landing page
- `/search` — split list + interactive map
- `/listings/[id]` — listing detail with photo gallery, contact form, partner strip
- `/list-your-property` — 5-step owner wizard ending in Stripe Checkout
- `/dashboard` — owner dashboard with boost upsells
- `/pricing` — public pricing page
- `/admin` — admin overview (gated by `ADMIN_EMAILS`)
