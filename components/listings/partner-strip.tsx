import { Banknote, Hammer, Truck } from "lucide-react";
import { SAMPLE_PARTNERS } from "@/lib/sample-data";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  mortgage: Banknote,
  inspection: Hammer,
  moving: Truck,
};

export function PartnerStrip() {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold mb-3">Recommended partners</h2>
      <div className="grid sm:grid-cols-3 gap-4">
        {SAMPLE_PARTNERS.map((p) => {
          const Icon = ICONS[p.category] ?? Banknote;
          return (
            <a
              key={p.id}
              href={p.link}
              className="card p-5 hover:shadow-lg transition flex items-start gap-3"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent-dark">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-medium">{p.name}</div>
                <div className="text-sm text-ink/60 mt-0.5">{p.blurb}</div>
                <div className="text-xs text-ink/40 mt-2 uppercase tracking-wide">Sponsored</div>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
