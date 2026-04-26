"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";

export function MapMini({ lat, lng }: { lat: number; lng: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const map = new maplibregl.Map({
      container: ref.current,
      style: {
        version: 8,
        sources: {
          osm: {
            type: "raster",
            tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"],
            tileSize: 256,
            attribution: "© OpenStreetMap",
          },
        },
        layers: [{ id: "osm", type: "raster", source: "osm" }],
      } as maplibregl.StyleSpecification,
      center: [lng, lat],
      zoom: 14,
    });
    new maplibregl.Marker({ color: "#0EA5A4" }).setLngLat([lng, lat]).addTo(map);
    return () => map.remove();
  }, [lat, lng]);
  return <div ref={ref} className="h-full w-full" />;
}
