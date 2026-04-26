import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { db, hasDb } from "@/lib/db/client";
import { listings } from "@/lib/db/schema";
import { searchListings } from "@/lib/listings";
import { geocode } from "@/lib/geocode";

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const bbox = sp.get("bbox")?.split(",").map(Number);
  const rows = await searchListings({
    mode: (sp.get("mode") as never) || undefined,
    type: sp.get("type") || undefined,
    minPrice: sp.get("minPrice") ? Number(sp.get("minPrice")) : undefined,
    maxPrice: sp.get("maxPrice") ? Number(sp.get("maxPrice")) : undefined,
    beds: sp.get("beds") ? Number(sp.get("beds")) : undefined,
    baths: sp.get("baths") ? Number(sp.get("baths")) : undefined,
    q: sp.get("q") || undefined,
    bbox: bbox && bbox.length === 4 ? (bbox as [number, number, number, number]) : undefined,
  });
  return NextResponse.json(rows);
}

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  if (!hasDb) return NextResponse.json({ error: "database not configured — add DATABASE_URL to publish real listings" }, { status: 503 });

  const body = await req.json();
  const coords = body.lat && body.lng
    ? { lat: body.lat as number, lng: body.lng as number }
    : await geocode(`${body.address}, ${body.suburb} ${body.state} ${body.postcode}`);

  const [row] = await db.insert(listings).values({
    ownerId: userId,
    title: body.title,
    description: body.description,
    mode: body.mode,
    type: body.type,
    status: "pending_payment",
    priceCents: body.priceCents,
    beds: body.beds, baths: body.baths, parking: body.parking,
    landSqm: body.landSqm ?? null,
    buildingSqm: body.buildingSqm ?? null,
    yearBuilt: body.yearBuilt ?? null,
    address: body.address, suburb: body.suburb, state: body.state, postcode: body.postcode,
    lat: coords?.lat ?? -33.8688, lng: coords?.lng ?? 151.2093,
    features: body.features ?? [],
    photos: body.photos ?? [],
  }).returning({ id: listings.id });

  return NextResponse.json({ id: row.id });
}
