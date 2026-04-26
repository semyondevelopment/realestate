import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  bigint,
  doublePrecision,
  timestamp,
  boolean,
  pgEnum,
  index,
} from "drizzle-orm/pg-core";

export const listingStatus = pgEnum("listing_status", [
  "draft",
  "pending_payment",
  "published",
  "unpublished",
]);

export const propertyType = pgEnum("property_type", [
  "house",
  "apartment",
  "townhouse",
  "land",
  "rural",
  "other",
]);

export const listingMode = pgEnum("listing_mode", ["sale", "rent"]);

export const paymentType = pgEnum("payment_type", [
  "listing",
  "featured",
  "bump",
  "premium_photos",
  "subscription",
  "lead_unlock",
]);

export const users = pgTable("users", {
  id: varchar("id", { length: 64 }).primaryKey(), // Clerk user id
  email: varchar("email", { length: 255 }).notNull(),
  name: varchar("name", { length: 255 }),
  phone: varchar("phone", { length: 32 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const listings = pgTable(
  "listings",
  {
    id: serial("id").primaryKey(),
    ownerId: varchar("owner_id", { length: 64 }).notNull(),
    title: varchar("title", { length: 200 }).notNull(),
    description: text("description").notNull().default(""),
    mode: listingMode("mode").notNull().default("sale"),
    type: propertyType("type").notNull().default("house"),
    status: listingStatus("status").notNull().default("draft"),
    priceCents: bigint("price_cents", { mode: "number" }).notNull().default(0),
    beds: integer("beds").notNull().default(0),
    baths: integer("baths").notNull().default(0),
    parking: integer("parking").notNull().default(0),
    landSqm: integer("land_sqm"),
    buildingSqm: integer("building_sqm"),
    yearBuilt: integer("year_built"),
    address: varchar("address", { length: 255 }).notNull(),
    suburb: varchar("suburb", { length: 100 }).notNull(),
    state: varchar("state", { length: 50 }).notNull(),
    postcode: varchar("postcode", { length: 16 }).notNull(),
    country: varchar("country", { length: 50 }).notNull().default("Australia"),
    lat: doublePrecision("lat").notNull(),
    lng: doublePrecision("lng").notNull(),
    features: text("features").array().notNull().default([] as never),
    photos: text("photos").array().notNull().default([] as never),
    premiumPhotos: boolean("premium_photos").notNull().default(false),
    featuredUntil: timestamp("featured_until"),
    viewCount: integer("view_count").notNull().default(0),
    leadCount: integer("lead_count").notNull().default(0),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    bumpedAt: timestamp("bumped_at").defaultNow().notNull(),
  },
  (t) => ({
    statusIdx: index("listings_status_idx").on(t.status),
    geoIdx: index("listings_geo_idx").on(t.lat, t.lng),
    ownerIdx: index("listings_owner_idx").on(t.ownerId),
  }),
);

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  listingId: integer("listing_id").notNull(),
  buyerName: varchar("buyer_name", { length: 200 }).notNull(),
  buyerEmail: varchar("buyer_email", { length: 255 }).notNull(),
  buyerPhone: varchar("buyer_phone", { length: 32 }),
  message: text("message").notNull().default(""),
  paidUnlock: boolean("paid_unlock").notNull().default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id", { length: 64 }).notNull(),
  listingId: integer("listing_id"),
  type: paymentType("type").notNull(),
  stripeSessionId: varchar("stripe_session_id", { length: 255 }),
  amountCents: integer("amount_cents").notNull(),
  status: varchar("status", { length: 32 }).notNull().default("pending"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const partners = pgTable("partners", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  logoUrl: text("logo_url"),
  link: text("link").notNull(),
  blurb: varchar("blurb", { length: 200 }),
  active: boolean("active").notNull().default(true),
});

export type Listing = typeof listings.$inferSelect;
export type NewListing = typeof listings.$inferInsert;
export type Lead = typeof leads.$inferSelect;
export type Payment = typeof payments.$inferSelect;
