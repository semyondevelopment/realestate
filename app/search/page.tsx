import { searchListings } from "@/lib/listings";
import { SearchResults } from "@/components/search/search-results";

export const dynamic = "force-dynamic";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const results = await searchListings({
    mode: (sp.mode as "sale" | "rent") || undefined,
    type: sp.type,
    minPrice: sp.minPrice ? Number(sp.minPrice) : undefined,
    maxPrice: sp.maxPrice ? Number(sp.maxPrice) : undefined,
    beds: sp.beds ? Number(sp.beds) : undefined,
    baths: sp.baths ? Number(sp.baths) : undefined,
    q: sp.q,
  });

  // Pass minimal serializable data to client.
  const slim = results.map((r) => ({
    id: r.id,
    title: r.title,
    address: r.address,
    suburb: r.suburb,
    state: r.state,
    priceCents: r.priceCents,
    mode: r.mode,
    type: r.type,
    beds: r.beds,
    baths: r.baths,
    parking: r.parking,
    photos: r.photos,
    lat: r.lat,
    lng: r.lng,
    featuredUntil: r.featuredUntil ? r.featuredUntil.toISOString() : null,
  }));

  return <SearchResults results={slim} query={sp.q ?? ""} mode={sp.mode ?? "sale"} />;
}
