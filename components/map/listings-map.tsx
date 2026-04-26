"use client";

import { useEffect, useMemo, useRef } from "react";
import maplibregl from "maplibre-gl";
import type { SlimListing } from "@/components/search/search-results";
import { formatPrice } from "@/lib/utils";

// Free OSM raster style — no API key needed.
const OSM_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: [
        "https://a.tile.openstreetmap.org/{z}/{x}/{y}.png",
        "https://b.tile.openstreetmap.org/{z}/{x}/{y}.png",
        "https://c.tile.openstreetmap.org/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      attribution: "© OpenStreetMap contributors",
    },
  },
  glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
  layers: [{ id: "osm", type: "raster", source: "osm" }],
};

export function ListingsMap({
  listings,
  activeId,
  onActiveChange,
  onBoundsChange,
}: {
  listings: SlimListing[];
  activeId: number | null;
  onActiveChange?: (id: number | null) => void;
  onBoundsChange?: (b: [number, number, number, number]) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<Map<number, maplibregl.Marker>>(new Map());

  const center = useMemo<[number, number]>(() => {
    if (!listings.length) return [151.2093, -33.8688];
    const lats = listings.map((l) => l.lat);
    const lngs = listings.map((l) => l.lng);
    return [
      (Math.min(...lngs) + Math.max(...lngs)) / 2,
      (Math.min(...lats) + Math.max(...lats)) / 2,
    ];
  }, [listings]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = new maplibregl.Map({
      container: containerRef.current,
      style: OSM_STYLE,
      center,
      zoom: 11,
      attributionControl: { compact: true },
    });
    map.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
    mapRef.current = map;

    const emitBounds = () => {
      const b = map.getBounds();
      onBoundsChange?.([b.getWest(), b.getSouth(), b.getEast(), b.getNorth()]);
    };
    map.on("moveend", emitBounds);
    map.on("load", emitBounds);

    return () => {
      map.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const seen = new Set<number>();

    listings.forEach((l) => {
      seen.add(l.id);
      let marker = markersRef.current.get(l.id);
      const isActive = activeId === l.id;
      const label = formatPriceCompact(l.priceCents, l.mode);
      const el = document.createElement("button");
      el.type = "button";
      el.className =
        "px-2.5 py-1 rounded-full text-xs font-semibold shadow-md border transition cursor-pointer " +
        (isActive
          ? "bg-ink text-white border-ink scale-110"
          : "bg-white text-ink border-line hover:bg-accent hover:text-white hover:border-accent");
      el.textContent = label;
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        onActiveChange?.(l.id);
        window.location.href = `/listings/${l.id}`;
      });
      el.addEventListener("mouseenter", () => onActiveChange?.(l.id));
      el.addEventListener("mouseleave", () => onActiveChange?.(null));

      if (!marker) {
        marker = new maplibregl.Marker({ element: el }).setLngLat([l.lng, l.lat]).addTo(map);
        markersRef.current.set(l.id, marker);
      } else {
        marker.getElement().replaceWith(el);
        // re-create marker since we replaced its element
        marker.remove();
        marker = new maplibregl.Marker({ element: el }).setLngLat([l.lng, l.lat]).addTo(map);
        markersRef.current.set(l.id, marker);
      }
    });

    // Remove markers for listings no longer present
    for (const [id, marker] of markersRef.current.entries()) {
      if (!seen.has(id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    }
  }, [listings, activeId, onActiveChange]);

  return <div ref={containerRef} className="h-full w-full" />;
}

function formatPriceCompact(cents: number, mode: string) {
  const v = cents / 100;
  if (mode === "rent") return `$${Math.round(v)}/wk`;
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(v >= 10_000_000 ? 0 : 1)}M`;
  if (v >= 1_000) return `$${Math.round(v / 1_000)}K`;
  return formatPrice(cents);
}
