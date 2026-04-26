import { NextResponse } from "next/server";
import { db, hasDb } from "@/lib/db/client";
import { listings } from "@/lib/db/schema";
import { lt, isNotNull, and } from "drizzle-orm";

export async function GET() {
  if (!hasDb) return NextResponse.json({ ok: true, skipped: true });
  await db
    .update(listings)
    .set({ featuredUntil: null })
    .where(and(isNotNull(listings.featuredUntil), lt(listings.featuredUntil, new Date())));
  return NextResponse.json({ ok: true });
}
