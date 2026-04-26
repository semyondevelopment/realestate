import Stripe from "stripe";

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: "2024-11-20.acacia" as never })
  : (null as never);

export const PRICES = {
  listing: { amount: 5000, label: "$50 listing fee", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_LISTING },
  featured: { amount: 2900, label: "Feature for 7 days", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_FEATURED },
  bump: { amount: 900, label: "Bump to top", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_BUMP },
  premium_photos: { amount: 1900, label: "Premium photo pack", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_PREMIUM_PHOTOS },
  subscription: { amount: 2900, label: "Pro subscription", priceId: process.env.NEXT_PUBLIC_STRIPE_PRICE_SUBSCRIPTION },
  lead_unlock: { amount: 500, label: "Unlock lead details", priceId: undefined },
} as const;

export type PriceKey = keyof typeof PRICES;
