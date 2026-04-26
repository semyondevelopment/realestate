import Link from "next/link";
import { Check, Sparkles, Crown } from "lucide-react";

const plans = [
  {
    name: "Standard",
    price: "$399",
    cadence: "per month, cancel anytime",
    cta: "List your property",
    href: "/list-your-property",
    icon: Check,
    features: [
      "Listing live until you cancel",
      "Up to 15 photos + 1 hero video",
      "Direct buyer enquiries to your inbox",
      "Full Be-Your-Own-Agent video course (9 lessons)",
      "Downloadable contract & open-home templates",
      "Map placement on /search",
    ],
  },
  {
    name: "Premium",
    price: "$799",
    cadence: "per month",
    cta: "Go premium",
    href: "/list-your-property?plan=premium",
    icon: Sparkles,
    highlight: true,
    features: [
      "Everything in Standard",
      "Featured placement on homepage + search",
      "Unlimited photos + 4K video walkthrough",
      "Premium copywriting on your listing",
      "Social media ad templates (Meta + TikTok)",
      "Priority enquiry forwarding by SMS",
    ],
  },
  {
    name: "Concierge",
    price: "$1,999",
    cadence: "per month",
    cta: "Talk to us",
    href: "/list-your-property?plan=concierge",
    icon: Crown,
    features: [
      "Everything in Premium",
      "Dedicated HomeDirect coach (weekly 1:1 call)",
      "Done-for-you listing build (we write it for you)",
      "Negotiation support on live offers",
      "All vetted-pro bookings discounted 15%",
      "Average customer saves $40k+ in commissions",
    ],
  },
];

const addons = [
  { name: "Feature for 7 days", price: "$149", body: "Pinned to top of search results and homepage. Triples enquiries on average." },
  { name: "Bump to top", price: "$49", body: "Refresh your listing to the top of newest-first search." },
  { name: "Premium photo pack", price: "$99", body: "Unlock unlimited photos and a hero gallery on your listing." },
  { name: "Lead unlock", price: "$19", body: "Unlock buyer phone numbers for high-intent enquiries." },
  { name: "Landlord Pro", price: "$99 / mo", body: "Unlimited rental listings — for landlords with multiple properties." },
];

const proPricing = [
  { name: "Photographer", from: "$290" },
  { name: "Videographer", from: "$890" },
  { name: "Solicitor / Conveyancer", from: "$990" },
  { name: "Property stylist", from: "$2,450" },
  { name: "Independent valuer", from: "$490" },
  { name: "Listing copywriter", from: "$149" },
  { name: "Auctioneer", from: "$790" },
  { name: "Building inspector", from: "$399" },
];

export default function PricingPage() {
  return (
    <div className="container-page py-16">
      <div className="text-center max-w-2xl mx-auto">
        <span className="chip bg-accent/10 text-accent-dark">Subscription · Cancel anytime</span>
        <h1 className="mt-4 font-display text-4xl font-semibold">Pay a fair monthly fee.<br />Keep your commission.</h1>
        <p className="mt-3 text-ink/60">
          Three plans. No commission on the sale. Hire the same pros agents use — at fixed rates you control.
        </p>
      </div>

      <div className="mt-12 grid md:grid-cols-3 gap-5">
        {plans.map((p) => (
          <div key={p.name} className={`card p-7 ${p.highlight ? "ring-2 ring-accent" : ""}`}>
            {p.highlight && <div className="chip bg-accent text-white mb-3">Most popular</div>}
            <div className="flex items-center gap-2 font-medium">
              <p.icon className="h-4 w-4 text-accent-dark" /> {p.name}
            </div>
            <div className="mt-2 font-display text-4xl font-semibold">{p.price}</div>
            <div className="text-sm text-ink/50">{p.cadence}</div>
            <ul className="mt-5 space-y-2 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex gap-2"><Check className="h-4 w-4 text-accent-dark mt-0.5 shrink-0" /> {f}</li>
              ))}
            </ul>
            <Link href={p.href} className="btn-primary mt-6 w-full">{p.cta}</Link>
          </div>
        ))}
      </div>

      <h2 className="mt-16 font-display text-2xl font-semibold">À la carte add-ons</h2>
      <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {addons.map((a) => (
          <div key={a.name} className="card p-6">
            <div className="font-medium">{a.name}</div>
            <div className="mt-1 font-display text-2xl font-semibold">{a.price}</div>
            <p className="mt-2 text-sm text-ink/60">{a.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 card p-8 bg-gradient-to-br from-accent/5 to-white">
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="flex-1">
            <h2 className="font-display text-2xl font-semibold">Hire pros at fixed prices</h2>
            <p className="mt-2 text-ink/60">
              Photographers, solicitors, stylists, valuers, copywriters and more. Vetted, reviewed,
              and paid through HomeDirect&apos;s escrow guarantee.
            </p>
            <Link href="/hire" className="btn-primary mt-5">Browse pros</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            {proPricing.map((r) => (
              <div key={r.name} className="flex justify-between gap-6 border-b border-line/60 py-1.5">
                <span className="text-ink/70">{r.name}</span>
                <span className="font-medium">from {r.from}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-10 text-xs text-ink/50">All prices in AUD. Subscriptions billed monthly. No commission on sale.</p>
    </div>
  );
}
