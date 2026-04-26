import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { stripe, PRICES, type PriceKey } from "@/lib/stripe";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!stripe) return NextResponse.json({ error: "stripe not configured" }, { status: 500 });

  const body = (await req.json()) as { type: PriceKey; listingId?: number };
  const price = PRICES[body.type];
  if (!price) return NextResponse.json({ error: "invalid type" }, { status: 400 });

  const base = process.env.NEXT_PUBLIC_APP_URL || new URL(req.url).origin;
  const isRecurring = "recurring" in price && price.recurring;
  const session = await stripe.checkout.sessions.create({
    mode: isRecurring ? "subscription" : "payment",
    payment_method_types: ["card"],
    line_items: [
      price.priceId
        ? { price: price.priceId, quantity: 1 }
        : {
            quantity: 1,
            price_data: {
              currency: "aud",
              unit_amount: price.amount,
              product_data: { name: price.label },
              ...(isRecurring ? { recurring: { interval: "month" } } : {}),
            },
          },
    ],
    success_url: `${base}/dashboard?success=1&listing=${body.listingId ?? ""}`,
    cancel_url: `${base}/dashboard?canceled=1`,
    client_reference_id: userId,
    metadata: {
      userId,
      listingId: String(body.listingId ?? ""),
      type: body.type,
    },
  });

  return NextResponse.json({ url: session.url });
}
