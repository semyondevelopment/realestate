"use client";

import Image from "next/image";
import Link from "next/link";
import { Bath, BedDouble, Car, Star } from "lucide-react";
import { useState } from "react";
import { formatPrice, cn } from "@/lib/utils";
import type { ListingRow } from "@/lib/listings";

export function ListingCard({
  listing,
  onHover,
  active,
}: {
  listing: ListingRow;
  onHover?: (id: number | null) => void;
  active?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const photos = listing.photos.length ? listing.photos : ["/placeholder.jpg"];
  const isFeatured = listing.featuredUntil && listing.featuredUntil.getTime() > Date.now();

  return (
    <Link
      href={`/listings/${listing.id}`}
      onMouseEnter={() => onHover?.(listing.id)}
      onMouseLeave={() => onHover?.(null)}
      className={cn(
        "card group block transition hover:-translate-y-0.5",
        active && "ring-2 ring-accent",
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
        <Image
          src={photos[idx]}
          alt={listing.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition group-hover:scale-105"
        />
        {isFeatured && (
          <span className="absolute left-3 top-3 chip bg-white shadow text-accent-dark">
            <Star className="h-3 w-3 fill-current" /> Featured
          </span>
        )}
        <div className="absolute right-3 top-3 chip bg-white/95 shadow capitalize">{listing.mode}</div>
        {photos.length > 1 && (
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
            {photos.slice(0, 6).map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.preventDefault();
                  setIdx(i);
                }}
                className={cn(
                  "h-1.5 rounded-full transition",
                  i === idx ? "w-5 bg-white" : "w-1.5 bg-white/60",
                )}
              />
            ))}
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-baseline justify-between gap-2">
          <div className="font-display text-lg font-semibold">
            {formatPrice(listing.priceCents)}
            {listing.mode === "rent" && <span className="text-sm font-normal text-ink/60"> / week</span>}
          </div>
        </div>
        <div className="mt-1 text-sm text-ink/60 truncate">
          {listing.address}, {listing.suburb} {listing.state}
        </div>
        <div className="mt-3 flex items-center gap-4 text-xs text-ink/70">
          <span className="flex items-center gap-1"><BedDouble className="h-3.5 w-3.5" /> {listing.beds}</span>
          <span className="flex items-center gap-1"><Bath className="h-3.5 w-3.5" /> {listing.baths}</span>
          <span className="flex items-center gap-1"><Car className="h-3.5 w-3.5" /> {listing.parking}</span>
          <span className="ml-auto chip capitalize">{listing.type}</span>
        </div>
      </div>
    </Link>
  );
}
