import { db, hasDb } from "./db/client";
import { listings, type Listing } from "./db/schema";
import { and, desc, eq, gte, lte, sql } from "drizzle-orm";
import { SAMPLE_LISTINGS, type SampleListing } from "./sample-data";

export type SearchParams = {
  mode?: "sale" | "rent";
  type?: string;
  minPrice?: number;
  maxPrice?: number;
  beds?: number;
  baths?: number;
  q?: string;
  bbox?: [number, number, number, number]; // [w, s, e, n]
};

export type ListingRow = SampleListing | Listing;

function inBbox(l: ListingRow, b: [number, number, number, number]) {
  return l.lng >= b[0] && l.lat >= b[1] && l.lng <= b[2] && l.lat <= b[3];
}

export async function searchListings(p: SearchParams = {}): Promise<ListingRow[]> {
  if (!hasDb) {
    let rows: ListingRow[] = [...SAMPLE_LISTINGS];
    if (p.mode) rows = rows.filter((r) => r.mode === p.mode);
    if (p.type) rows = rows.filter((r) => r.type === p.type);
    if (p.minPrice) rows = rows.filter((r) => r.priceCents >= p.minPrice!);
    if (p.maxPrice) rows = rows.filter((r) => r.priceCents <= p.maxPrice!);
    if (p.beds) rows = rows.filter((r) => r.beds >= p.beds!);
    if (p.baths) rows = rows.filter((r) => r.baths >= p.baths!);
    if (p.q) {
      const q = p.q.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.suburb.toLowerCase().includes(q) ||
          r.address.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q),
      );
    }
    if (p.bbox) rows = rows.filter((r) => inBbox(r, p.bbox!));
    rows.sort((a, b) => {
      const af = a.featuredUntil ? a.featuredUntil.getTime() : 0;
      const bf = b.featuredUntil ? b.featuredUntil.getTime() : 0;
      if (af !== bf) return bf - af;
      return b.bumpedAt.getTime() - a.bumpedAt.getTime();
    });
    return rows;
  }

  const conds = [eq(listings.status, "published")];
  if (p.mode) conds.push(eq(listings.mode, p.mode));
  if (p.type) conds.push(eq(listings.type, p.type as never));
  if (p.minPrice) conds.push(gte(listings.priceCents, p.minPrice));
  if (p.maxPrice) conds.push(lte(listings.priceCents, p.maxPrice));
  if (p.beds) conds.push(gte(listings.beds, p.beds));
  if (p.baths) conds.push(gte(listings.baths, p.baths));
  if (p.q) conds.push(sql`(${listings.suburb} ILIKE ${`%${p.q}%`} OR ${listings.title} ILIKE ${`%${p.q}%`})`);
  if (p.bbox) {
    conds.push(gte(listings.lng, p.bbox[0]));
    conds.push(gte(listings.lat, p.bbox[1]));
    conds.push(lte(listings.lng, p.bbox[2]));
    conds.push(lte(listings.lat, p.bbox[3]));
  }
  return db
    .select()
    .from(listings)
    .where(and(...conds))
    .orderBy(desc(listings.featuredUntil), desc(listings.bumpedAt));
}

export async function getListing(id: number): Promise<ListingRow | null> {
  if (!hasDb) return SAMPLE_LISTINGS.find((l) => l.id === id) ?? null;
  const [row] = await db.select().from(listings).where(eq(listings.id, id)).limit(1);
  return row ?? null;
}
