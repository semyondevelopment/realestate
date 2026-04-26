"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export function BoostButton({
  listingId,
  type,
  label,
  primary,
}: {
  listingId: number;
  type: "listing" | "featured" | "bump" | "premium_photos";
  label: string;
  primary?: boolean;
}) {
  const [loading, setLoading] = useState(false);
  async function go() {
    setLoading(true);
    try {
      const r = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ type, listingId }),
      });
      const j = await r.json();
      if (j.url) window.location.href = j.url;
      else setLoading(false);
    } catch {
      setLoading(false);
    }
  }
  return (
    <button onClick={go} disabled={loading} className={primary ? "btn-primary" : "btn-outline"}>
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : label}
    </button>
  );
}
