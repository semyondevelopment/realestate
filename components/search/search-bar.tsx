"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search, MapPin } from "lucide-react";

export function SearchBar({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const [q, setQ] = useState(defaultValue);
  const [mode, setMode] = useState<"sale" | "rent">("sale");

  function go(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    params.set("mode", mode);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form
      onSubmit={go}
      className="card flex items-stretch p-2 shadow-card border border-line"
    >
      <div className="flex rounded-xl bg-ink/5 p-1 mr-2">
        {(["sale", "rent"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-4 py-1.5 text-sm rounded-lg font-medium transition ${
              mode === m ? "bg-white shadow text-ink" : "text-ink/60"
            }`}
          >
            {m === "sale" ? "Buy" : "Rent"}
          </button>
        ))}
      </div>
      <div className="flex flex-1 items-center gap-2 px-3">
        <MapPin className="h-4 w-4 text-ink/40" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Suburb, postcode, or address"
          className="w-full bg-transparent py-2.5 outline-none text-sm"
        />
      </div>
      <button type="submit" className="btn-primary">
        <Search className="h-4 w-4" /> Search
      </button>
    </form>
  );
}
