"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

const TYPES = ["house", "apartment", "townhouse", "land"];

export function Filters() {
  const sp = useSearchParams();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState({
    type: sp.get("type") ?? "",
    beds: sp.get("beds") ?? "",
    baths: sp.get("baths") ?? "",
    minPrice: sp.get("minPrice") ?? "",
    maxPrice: sp.get("maxPrice") ?? "",
  });

  function apply() {
    const next = new URLSearchParams(sp.toString());
    Object.entries(draft).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    router.push(`/search?${next.toString()}`);
    setOpen(false);
  }

  function clear() {
    setDraft({ type: "", beds: "", baths: "", minPrice: "", maxPrice: "" });
  }

  return (
    <div className="relative">
      <button onClick={() => setOpen((v) => !v)} className="btn-outline">
        <SlidersHorizontal className="h-4 w-4" /> Filters
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-line bg-white shadow-card p-5 z-30">
          <div className="flex items-center justify-between mb-3">
            <div className="font-medium">Filters</div>
            <button onClick={() => setOpen(false)}><X className="h-4 w-4" /></button>
          </div>
          <div className="space-y-3">
            <div>
              <label className="label">Property type</label>
              <select className="input" value={draft.type} onChange={(e) => setDraft({ ...draft, type: e.target.value })}>
                <option value="">Any</option>
                {TYPES.map((t) => <option key={t} value={t}>{t[0].toUpperCase() + t.slice(1)}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Beds (min)</label>
                <input type="number" min={0} className="input" value={draft.beds} onChange={(e) => setDraft({ ...draft, beds: e.target.value })} />
              </div>
              <div>
                <label className="label">Baths (min)</label>
                <input type="number" min={0} className="input" value={draft.baths} onChange={(e) => setDraft({ ...draft, baths: e.target.value })} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label">Min price</label>
                <input type="number" placeholder="$" className="input" value={draft.minPrice} onChange={(e) => setDraft({ ...draft, minPrice: e.target.value })} />
              </div>
              <div>
                <label className="label">Max price</label>
                <input type="number" placeholder="$" className="input" value={draft.maxPrice} onChange={(e) => setDraft({ ...draft, maxPrice: e.target.value })} />
              </div>
            </div>
          </div>
          <div className="mt-5 flex gap-2">
            <button onClick={clear} className="btn-ghost flex-1">Clear</button>
            <button onClick={apply} className="btn-primary flex-1">Apply</button>
          </div>
        </div>
      )}
    </div>
  );
}
