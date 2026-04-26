import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-11-20.acacia" as never })
  : (null as never);

export const PRICES = {
  listing: { amount: 39900, label: "$399 / month listing", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_LISTING, recurring: true },
  listing_premium: { amount: 79900, label: "$799 / month — Premium listing", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_LISTING_PREMIUM, recurring: true },
  listing_concierge: { amount: 199900, label: "$1,999 / month — Concierge", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_LISTING_CONCIERGE, recurring: true },
  featured: { amount: 14900, label: "Feature for 7 days", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_FEATURED, recurring: false },
  bump: { amount: 4900, label: "Bump to top", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_BUMP, recurring: false },
  premium_photos: { amount: 9900, label: "Premium photo pack", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PREMIUM_PHOTOS, recurring: false },
  subscription: { amount: 9900, label: "Landlord Pro subscription", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_SUBSCRIPTION, recurring: true },
  lead_unlock: { amount: 1900, label: "Unlock lead details", priceId: undefined, recurring: false },
  hire_pro: { amount: 0, label: "Hire a pro deposit", priceId: undefined, recurring: false },
} as const;

export type PriceKey = keyof typeof PRICES;
