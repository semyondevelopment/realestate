import "dotenv/config";
import { db, hasDb } from "../lib/db/client";
import { listings, partners } from "../lib/db/schema";
import { SAMPLE_LISTINGS, SAMPLE_PARTNERS } from "../lib/sample-data";

async function main() {
  if (!hasDb) {
    console.log("DATABASE_URL not set — nothing to seed.");
    return;
  }
  console.log(`Seeding ${SAMPLE_LISTINGS.length} listings...`);
  await db.insert(listings).values(
    SAMPLE_LISTINGS.map((l) => ({
      ownerId: l.ownerId,
      title: l.title,
      description: l.description,
      mode: l.mode,
      type: l.type as never,
      status: l.status,
      priceCents: l.priceCents,
      beds: l.beds, baths: l.baths, parking: l.parking,
      landSqm: l.landSqm, buildingSqm: l.buildingSqm, yearBuilt: l.yearBuilt,
      address: l.address, suburb: l.suburb, state: l.state, postcode: l.postcode, country: l.country,
      lat: l.lat, lng: l.lng,
      features: l.features, photos: l.photos,
      premiumPhotos: l.premiumPhotos,
      featuredUntil: l.featuredUntil,
    })),
  );
  await db.insert(partners).values(
    SAMPLE_PARTNERS.map((p) => ({ name: p.name, category: p.category, link: p.link, blurb: p.blurb, active: p.active })),
  );
  console.log("Done.");
}

main().catch((e) => { console.error(e); process.exit(1); });
