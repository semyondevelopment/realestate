import Link from "next/link";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Standard",
    price: "$50",
    cadence: "one-time, per listing",
    cta: "List your property",
    href: "/list-your-property",
    features: [
      "Listing stays up until sold",
      "Up to 5 photos",
      "Direct buyer enquiries to your inbox",
      "Map placement",
    ],
  },
  {
    name: "Boosted",
    price: "$50 + $29",
    cadence: "feature for 7 days",
    cta: "Feature my listing",
    href: "/list-your-property",
    highlight: true,
    features: [
      "Everything in Standard",
      "Pinned to top of search and homepage",
      '"Featured" badge',
      "3× average enquiry rate*",
    ],
  },
  {
    name: "Pro (subscription)",
    price: "$29",
    cadence: "per month",
    cta: "Coming soon",
    href: "#",
    features: [
      "Unlimited listings",
      "Premium photos on every listing",
      "Priority support",
      "Best for landlords with multiple properties",
    ],
  },
];

const addons = [
  { name: "Premium photo pack", price: "$19", body: "Unlock unlimited photos and a hero gallery on your listing." },
  { name: "Bump to top", price: "$9", body: "Reset your listing to the top of newest-first search results." },
  { name: "Lead unlock", price: "$5", body: "Get full lead details (phone) for high-intent enquiries." },
];

export default function PricingPage() {
  return (
    <div className="container-page py-16">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="font-display text-4xl font-semibold">Simple, fair pricing.</h1>
        <p className="mt-3 text-ink/60">No commission. No tricks. Pay $50 to list. Add boosts only if you want them.</p>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {plans.map((p) => (
          <div key={p.name} className={`card p-7 ${p.highlight ? "ring-2 ring-accent" : ""}`}>
            {p.highlight && <div className="chip bg-accent text-white mb-3">Most popular</div>}
            <div className="font-medium">{p.name}</div>
            <div className="mt-2 font-display text-4xl font-semibold">{p.price}</div>
            <div className="text-sm text-ink/50">{p.cadence}</div>
            <ul className="mt-5 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-accent-dark mt-0.5" /> {f}</li>
              ))}
            </ul>
            <Link href={p.href} className="btn-primary mt-6 w-full">{p.cta}</Link>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-display text-2xl font-semibold">Optional add-ons</h2>
      <div className="mt-5 grid sm:grid-cols-3 gap-5">
        {addons.map((a) => (
          <div key={a.name} className="card p-6">
            <div className="font-medium">{a.name}</div>
            <div className="mt-1 font-display text-2xl font-semibold">{a.price}</div>
            <p className="mt-2 text-sm text-ink/60">{a.body}</p>
          </div>
        ))}
      </div>

      <p className="mt-10 text-xs text-ink/50">*Indicative figure for illustration. Actual results vary.</p>
    </div>
  );
}
