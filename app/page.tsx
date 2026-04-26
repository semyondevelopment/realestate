import Link from "next/link";
import { ArrowRight, Check, Map as MapIcon, ShieldCheck, Sparkles } from "lucide-react";
import { searchListings } from "@/lib/listings";
import { ListingCard } from "@/components/search/listing-card";
import { SearchBar } from "@/components/search/search-bar";

export default async function HomePage() {
  const featured = (await searchListings()).slice(0, 6);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-accent/10 via-soft to-soft" />
        <div className="container-page py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="chip bg-accent/10 text-accent-dark">No agents · No commissions · Be your own agent</span>
            <h1 className="mt-5 font-display text-4xl md:text-6xl font-semibold tracking-tight">
              Sell your own home.<br />Keep the <span className="text-accent">commission</span>.
            </h1>
            <p className="mt-5 text-lg text-ink/70">
              List from <span className="font-semibold text-ink">$399/month</span>. We give you the platform,
              the playbook, and the pros — photographer, solicitor, stylist — at fair flat rates.
              You keep up to <span className="font-semibold text-ink">$22,400</span> on a typical sale.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Link href="/list-your-property" className="btn-primary">
                List your property <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/search" className="btn-outline">Browse properties</Link>
            </div>
          </div>
          <div className="mx-auto mt-12 max-w-3xl">
            <SearchBar />
          </div>
        </div>
      </section>

      {/* Value props */}
      <section className="container-page py-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: ShieldCheck, title: "$399 flat monthly fee", body: "No 2.5% commission. Cancel any time. On a $900k sale that's $22k+ back in your pocket." },
          { icon: MapIcon, title: "Be your own agent", body: "Step-by-step video course shows you how to price, market, negotiate, and close — like a pro." },
          { icon: Sparkles, title: "Hire pros à la carte", body: "Photographers, solicitors, stylists, valuers — fixed-price, vetted, on-demand." },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="card p-6">
            <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent-dark">
              <Icon className="h-5 w-5" />
            </div>
            <div className="mt-4 font-medium">{title}</div>
            <p className="mt-1 text-sm text-ink/60">{body}</p>
          </div>
        ))}
      </section>

      {/* Featured listings */}
      <section className="container-page py-16">
        <div className="flex items-end justify-between mb-6">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-semibold">Featured properties</h2>
            <p className="text-ink/60 text-sm mt-1">Hand-picked direct-from-owner listings.</p>
          </div>
          <Link href="/search" className="text-sm text-accent-dark hover:underline">View all →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white border-y border-line py-16">
        <div className="container-page grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold">How it works</h2>
            <ol className="mt-6 space-y-4">
              {[
                ["Take the masterclass", "60-minute video course on pricing, marketing, open homes, and negotiation."],
                ["Build your listing — and hire pros", "Photographer, solicitor, stylist, valuer — book at fixed rates from inside the wizard."],
                ["Go live for $399/month", "Subscription stays active until you sell or cancel. Buyers contact you directly."],
              ].map(([t, b], i) => (
                <li key={t} className="flex gap-4">
                  <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-white text-sm font-semibold">{i + 1}</div>
                  <div>
                    <div className="font-medium">{t}</div>
                    <div className="text-sm text-ink/60">{b}</div>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/list-your-property" className="btn-primary mt-8">Get started</Link>
          </div>
          <div className="card p-8 bg-gradient-to-br from-accent/5 to-white">
            <div className="text-sm text-ink/60">Average savings vs. agent commission*</div>
            <div className="mt-2 font-display text-5xl font-semibold text-accent-dark">$22,400</div>
            <p className="mt-3 text-sm text-ink/60">
              *Based on a $900,000 sale at 2.5% commission, excluding marketing fees.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              {["No commission on sale", "Cancel anytime", "Tutorial course included", "Pros you can hire à la carte"].map((f) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-accent-dark" /> {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
