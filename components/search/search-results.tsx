"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { ListingCard } from "./listing-card";
import { Filters } from "./filters";
import { SearchBar } from "./search-bar";

const ListingsMap = dynamic(() => import("@/components/map/listings-map").then((m) => m.ListingsMap), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-ink/5 animate-pulse" />,
});

export type SlimListing = {
  id: number;
  title: string;
  address: string;
  suburb: string;
  state: string;
  priceCents: number;
  mode: "sale" | "rent";
  type: string;
  beds: number;
  baths: number;
  parking: number;
  photos: string[];
  lat: number;
  lng: number;
  featuredUntil: string | null;
};

export function SearchResults({
  results,
  query,
  mode,
}: {
  results: SlimListing[];
  query: string;
  mode: string;
}) {
  const [activeId, setActiveId] = useState<number | null>(null);
  const [bbox, setBbox] = useState<[number, number, number, number] | null>(null);

  const visible = useMemo(() => {
    if (!bbox) return results;
    return results.filter(
      (r) => r.lng >= bbox[0] && r.lat >= bbox[1] && r.lng <= bbox[2] && r.lat <= bbox[3],
    );
  }, [results, bbox]);

  const cardListings = visible.map((v) => ({
    ...v,
    featuredUntil: v.featuredUntil ? new Date(v.featuredUntil) : null,
    description: "",
    ownerId: "",
    status: "published" as const,
    landSqm: null,
    buildingSqm: null,
    yearBuilt: null,
    country: "Australia",
    postcode: "",
    features: [],
    premiumPhotos: false,
    viewCount: 0,
    leadCount: 0,
    createdAt: new Date(),
    bumpedAt: new Date(),
  }));

  return (
    <div className="container-page py-6">
      <div className="flex flex-col md:flex-row md:items-center gap-3 mb-5">
        <div className="flex-1"><SearchBar defaultValue={query} /></div>
        <Filters />
      </div>
      <div className="grid lg:grid-cols-[1fr_minmax(0,_56%)] gap-6 h-[calc(100vh-220px)] min-h-[600px]">
        <div className="overflow-y-auto pr-2 -mr-2">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm text-ink/60">
              <span className="font-semibold text-ink">{visible.length}</span> properties for {mode === "rent" ? "rent" : "sale"}
              {query && <> in <span className="font-medium text-ink">{query}</span></>}
            </div>
          </div>
          {visible.length === 0 ? (
            <div className="card p-12 text-center text-sm text-ink/60">
              No properties match your filters. Try zooming out or clearing filters.
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-5">
              {cardListings.map((l) => (
                <ListingCard
                  key={l.id}
                  listing={l as never}
                  onHover={setActiveId}
                  active={activeId === l.id}
                />
              ))}
            </div>
          )}
        </div>
        <div className="rounded-2xl overflow-hidden shadow-card border border-line sticky top-24 h-full">
          <ListingsMap
            listings={results}
            activeId={activeId}
            onActiveChange={setActiveId}
            onBoundsChange={setBbox}
          />
        </div>
      </div>
    </div>
  );
}
