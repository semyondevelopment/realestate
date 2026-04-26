import Link from "next/link";
import { HirePros } from "@/components/hire/hire-pros";
import { ShieldCheck, BadgeCheck, Wallet } from "lucide-react";

export default async function HirePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  return (
    <div>
      <section className="container-page py-12">
        <div className="max-w-3xl">
          <span className="chip bg-accent/10 text-accent-dark">Vetted pros · Fixed prices</span>
          <h1 className="mt-4 font-display text-4xl md:text-5xl font-semibold tracking-tight">
            Hire the pros — pay fair flat rates.
          </h1>
          <p className="mt-4 text-ink/70 text-lg">
            Photographers, solicitors, stylists, valuers, copywriters — every professional you&apos;d normally pay
            an agent to coordinate. Choose your own, see real reviews, lock the price up front.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="#pros" className="btn-primary">Browse pros</Link>
            <Link href="/list-your-property" className="btn-outline">List your property</Link>
          </div>
        </div>
        <div className="mt-10 grid sm:grid-cols-3 gap-4">
          {[
            { icon: BadgeCheck, t: "Vetted & reviewed", b: "Every pro is ID-verified, licensed where required, and reviewed by past sellers." },
            { icon: Wallet, t: "Fixed prices, in writing", b: "No hourly surprises. Lock your scope and price before they start work." },
            { icon: ShieldCheck, t: "HomeDirect Guarantee", b: "Pay through us. Funds release on completion. We sort disputes." },
          ].map((x) => (
            <div key={x.t} className="card p-5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent-dark">
                <x.icon className="h-5 w-5" />
              </div>
              <div className="mt-3 font-medium">{x.t}</div>
              <p className="text-sm text-ink/60 mt-1">{x.b}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pros" className="container-page pb-16">
        <HirePros initialCategory={sp.category} />
      </section>
    </div>
  );
}
