import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "@/lib/stripe";
import { db, hasDb } from "@/lib/db/client";
import { listings, payments } from "@/lib/db/schema";
import { eq, sql } from "drizzle-orm";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!stripe || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "not configured" }, { status: 500 });
  }
  const sig = req.headers.get("stripe-signature");
  if (!sig) return NextResponse.json({ error: "no signature" }, { status: 400 });

  const raw = await req.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (e) {
    return NextResponse.json({ error: `bad signature: ${(e as Error).message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const meta = session.metadata ?? {};
    const type = meta.type as string;
    const listingId = meta.listingId ? Number(meta.listingId) : null;
    const userId = meta.userId ?? session.client_reference_id ?? "";

    if (hasDb) {
      await db.insert(payments).values({
        userId,
        listingId: listingId ?? null,
        type: type as never,
        stripeSessionId: session.id,
        amountCents: session.amount_total ?? 0,
        status: "paid",
      });

      if (listingId) {
        if (type === "listing") {
          await db.update(listings).set({ status: "published", bumpedAt: new Date() }).where(eq(listings.id, listingId));
        } else if (type === "featured") {
          const seven = new Date(Date.now() + 7 * 86_400_000);
          await db.update(listings).set({ featuredUntil: seven }).where(eq(listings.id, listingId));
        } else if (type === "bump") {
          await db.update(listings).set({ bumpedAt: new Date() }).where(eq(listings.id, listingId));
        } else if (type === "premium_photos") {
          await db.update(listings).set({ premiumPhotos: true }).where(eq(listings.id, listingId));
        }
        await db.update(listings).set({ viewCount: sql`${listings.viewCount}` }).where(eq(listings.id, listingId));
      }
    }
  }

  return NextResponse.json({ received: true });
}
