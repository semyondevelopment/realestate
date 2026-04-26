"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, MapPin, CheckCircle2 } from "lucide-react";
import { PROS, PRO_CATEGORIES, type Pro } from "@/lib/pros";
import { formatPrice, cn } from "@/lib/utils";

export function HirePros({ initialCategory }: { initialCategory?: string }) {
  const [cat, setCat] = useState<string>(initialCategory ?? "all");
  const [active, setActive] = useState<Pro | null>(null);

  const filtered = cat === "all" ? PROS : PROS.filter((p) => p.category === cat);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6 sticky top-16 bg-soft/90 backdrop-blur py-3 z-20 -mx-2 px-2">
        <button
          onClick={() => setCat("all")}
          className={cn("chip cursor-pointer transition", cat === "all" ? "bg-ink text-white" : "hover:bg-ink/10")}
        >
          All pros
        </button>
        {PRO_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setCat(c.id)}
            className={cn("chip cursor-pointer transition", cat === c.id ? "bg-ink text-white" : "hover:bg-ink/10")}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((p) => (
          <div key={p.id} className="card p-5 hover:shadow-lg transition flex flex-col">
            <div className="flex items-center gap-3">
              <Image src={p.avatar} alt="" width={48} height={48} className="rounded-full" />
              <div className="min-w-0">
                <div className="font-medium truncate">{p.name}</div>
                <div className="text-xs text-ink/60 truncate">{p.role}</div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs text-ink/60">
              <span className="flex items-center gap-1"><Star className="h-3.5 w-3.5 fill-accent-dark text-accent-dark" /> {p.rating} <span className="text-ink/40">({p.reviews})</span></span>
              <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {p.city}</span>
            </div>
            <p className="mt-3 text-sm text-ink/70 flex-1">{p.blurb}</p>
            <ul className="mt-3 space-y-1 text-xs text-ink/70">
              {p.bullets.slice(0, 3).map((b) => (
                <li key={b} className="flex items-start gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-accent-dark mt-0.5 shrink-0" /> {b}</li>
              ))}
            </ul>
            <div className="mt-4 flex items-end justify-between">
              <div>
                <div className="text-xs text-ink/50">From</div>
                <div className="font-display text-xl font-semibold">{formatPrice(p.fromPrice)}</div>
              </div>
              <button onClick={() => setActive(p)} className="btn-primary">Hire</button>
            </div>
          </div>
        ))}
      </div>

      {active && <HireDialog pro={active} onClose={() => setActive(null)} />}
    </div>
  );
}

function HireDialog({ pro, onClose }: { pro: Pro; onClose: () => void }) {
  const [sent, setSent] = useState(false);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 backdrop-blur-sm p-4" onClick={onClose}>
      <div className="card max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
        {sent ? (
          <div className="text-center py-6">
            <CheckCircle2 className="h-10 w-10 mx-auto text-accent-dark" />
            <div className="mt-2 font-medium">Request sent</div>
            <p className="text-sm text-ink/60 mt-1">{pro.name} will reach out within 24 hours.</p>
            <button onClick={onClose} className="btn-primary mt-5">Close</button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3">
              <Image src={pro.avatar} alt="" width={48} height={48} className="rounded-full" />
              <div>
                <div className="font-medium">{pro.name}</div>
                <div className="text-xs text-ink/60">{pro.role}</div>
              </div>
            </div>
            <div className="mt-4 card bg-ink/5 p-3 text-sm">
              <div className="flex justify-between"><span>From</span><span className="font-semibold">{formatPrice(pro.fromPrice)}</span></div>
              <div className="text-xs text-ink/50 mt-1">Final quote confirmed in writing before any work begins.</div>
            </div>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="mt-4 space-y-3"
            >
              <div>
                <label className="label">Property address</label>
                <input className="input" required placeholder="12 Elizabeth St, Surry Hills" />
              </div>
              <div>
                <label className="label">When do you need them?</label>
                <select className="input">
                  <option>This week</option>
                  <option>Next 2 weeks</option>
                  <option>This month</option>
                  <option>Flexible</option>
                </select>
              </div>
              <div>
                <label className="label">Notes (optional)</label>
                <textarea rows={3} className="input" placeholder="Anything they should know?" />
              </div>
              <button className="btn-primary w-full">Request booking</button>
              <p className="text-xs text-ink/50 text-center">No charge yet — you confirm the quote first.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
