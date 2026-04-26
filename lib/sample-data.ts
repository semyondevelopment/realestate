import type { Listing } from "./db/schema";

// Sample listings clustered around Sydney for demo purposes — used when DB is not configured.
const photos = [
  "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200",
  "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=1200",
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
  "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=1200",
  "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200",
  "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=1200",
];

type Sample = Omit<Listing, "createdAt" | "bumpedAt" | "featuredUntil"> & {
  createdAt: Date;
  bumpedAt: Date;
  featuredUntil: Date | null;
};

const SUBURBS = [
  { suburb: "Surry Hills", state: "NSW", postcode: "2010", lat: -33.886, lng: 151.211 },
  { suburb: "Bondi Beach", state: "NSW", postcode: "2026", lat: -33.891, lng: 151.276 },
  { suburb: "Newtown", state: "NSW", postcode: "2042", lat: -33.898, lng: 151.179 },
  { suburb: "Manly", state: "NSW", postcode: "2095", lat: -33.797, lng: 151.288 },
  { suburb: "Paddington", state: "NSW", postcode: "2021", lat: -33.884, lng: 151.227 },
  { suburb: "Chatswood", state: "NSW", postcode: "2067", lat: -33.797, lng: 151.183 },
  { suburb: "Parramatta", state: "NSW", postcode: "2150", lat: -33.815, lng: 151.003 },
  { suburb: "Mosman", state: "NSW", postcode: "2088", lat: -33.829, lng: 151.243 },
  { suburb: "Glebe", state: "NSW", postcode: "2037", lat: -33.879, lng: 151.184 },
  { suburb: "Redfern", state: "NSW", postcode: "2016", lat: -33.892, lng: 151.204 },
];

const TYPES = ["house", "apartment", "townhouse"] as const;
const FEATURE_POOL = [
  "Air conditioning",
  "Dishwasher",
  "Built-in wardrobes",
  "Balcony",
  "Garden",
  "Pool",
  "Garage",
  "City views",
  "Open plan living",
  "Renovated kitchen",
  "Hardwood floors",
  "Pet friendly",
];

function pick<T>(arr: readonly T[], i: number) { return arr[i % arr.length]; }
function pickMany<T>(arr: T[], n: number, salt: number) {
  const out: T[] = [];
  for (let i = 0; i < n; i++) out.push(arr[(i * 3 + salt) % arr.length]);
  return Array.from(new Set(out));
}

export const SAMPLE_LISTINGS: Sample[] = Array.from({ length: 30 }, (_, i) => {
  const s = pick(SUBURBS, i);
  const type = pick(TYPES, i);
  const beds = 1 + (i % 4);
  const baths = 1 + (i % 3);
  const price = 600_000 + (i * 137_000) % 2_400_000;
  const mode: "sale" | "rent" = i % 6 === 0 ? "rent" : "sale";
  const priceCents = mode === "rent" ? (450 + (i * 47) % 800) * 100 : price * 100;
  const photoCount = 4 + (i % 5);
  const listPhotos = Array.from({ length: photoCount }, (_, k) => photos[(i + k) % photos.length]);
  const jitter = ((i * 7919) % 1000) / 100000;
  return {
    id: i + 1,
    ownerId: "demo",
    title: `${["Stylish", "Sun-drenched", "Charming", "Renovated", "Modern", "Spacious", "Designer"][i % 7]} ${beds}-bed ${type} in ${s.suburb}`,
    description: `A beautifully presented ${type} in the heart of ${s.suburb}. Featuring ${beds} bedrooms, ${baths} bathrooms, and an inviting open-plan living space filled with natural light. Walking distance to cafés, transport, and parks. Perfect for ${mode === "rent" ? "tenants" : "owner-occupiers or investors"}.`,
    mode,
    type,
    status: "published" as const,
    priceCents,
    beds,
    baths,
    parking: i % 3,
    landSqm: type === "apartment" ? null : 200 + (i * 13) % 600,
    buildingSqm: 60 + (i * 11) % 200,
    yearBuilt: 1960 + (i * 3) % 60,
    address: `${10 + i} ${["Elizabeth", "George", "King", "Crown", "Oxford", "Victoria"][i % 6]} St`,
    suburb: s.suburb,
    state: s.state,
    postcode: s.postcode,
    country: "Australia",
    lat: s.lat + jitter - 0.005,
    lng: s.lng + jitter - 0.005,
    features: pickMany(FEATURE_POOL, 4 + (i % 4), i),
    photos: listPhotos,
    premiumPhotos: i % 5 === 0,
    featuredUntil: i % 7 === 0 ? new Date(Date.now() + 86_400_000 * 7) : null,
    viewCount: 50 + (i * 17) % 900,
    leadCount: i % 9,
    createdAt: new Date(Date.now() - i * 86_400_000),
    bumpedAt: new Date(Date.now() - i * 86_400_000),
  };
});

export const SAMPLE_PARTNERS = [
  { id: 1, name: "BrightRate Mortgages", category: "mortgage", link: "#", blurb: "Get pre-approved in 24 hrs", logoUrl: null, active: true },
  { id: 2, name: "Inspekt Building Reports", category: "inspection", link: "#", blurb: "Pre-purchase inspections from $299", logoUrl: null, active: true },
  { id: 3, name: "MoveSimple Removalists", category: "moving", link: "#", blurb: "Flat-rate moves across Sydney", logoUrl: null, active: true },
];

export type SampleListing = Sample;
