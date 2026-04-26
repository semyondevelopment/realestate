import { notFound } from "next/navigation";
import Image from "next/image";
import { Bath, BedDouble, Car, MapPin, Ruler, CalendarDays, Star } from "lucide-react";
import { getListing } from "@/lib/listings";
import { formatPrice } from "@/lib/utils";
import { ContactOwnerForm } from "@/components/listings/contact-owner-form";
import { PartnerStrip } from "@/components/listings/partner-strip";
import { MapMini } from "@/components/listings/map-mini";

export default async function ListingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const listing = await getListing(Number(id));
  if (!listing) notFound();

  const photos = listing.photos.length ? listing.photos : ["/placeholder.jpg"];
  const isFeatured = listing.featuredUntil && listing.featuredUntil.getTime() > Date.now();

  return (
    <div className="container-page py-6">
      {/* Photo gallery */}
      <div className="grid grid-cols-4 grid-rows-2 gap-2 h-[420px] rounded-2xl overflow-hidden">
        <div className="col-span-2 row-span-2 relative bg-ink/5">
          <Image src={photos[0]} alt={listing.title} fill className="object-cover" priority />
        </div>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="relative bg-ink/5">
            {photos[i] && (
              <Image src={photos[i]} alt="" fill className="object-cover" />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-10 mt-8">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="chip capitalize">For {listing.mode}</span>
            <span className="chip capitalize">{listing.type}</span>
            {isFeatured && (
              <span className="chip bg-accent/10 text-accent-dark">
                <Star className="h-3 w-3 fill-current" /> Featured
              </span>
            )}
          </div>
          <h1 className="mt-3 font-display text-3xl font-semibold">{listing.title}</h1>
          <div className="mt-1 flex items-center gap-1.5 text-ink/60">
            <MapPin className="h-4 w-4" /> {listing.address}, {listing.suburb} {listing.state} {listing.postcode}
          </div>
          <div className="mt-4 font-display text-3xl font-semibold text-accent-dark">
            {formatPrice(listing.priceCents)}
            {listing.mode === "rent" && <span className="text-base font-normal text-ink/60"> / week</span>}
          </div>

          <div className="mt-6 flex items-center gap-6 border-y border-line py-4 text-sm">
            <Stat icon={BedDouble} label="Beds" value={listing.beds} />
            <Stat icon={Bath} label="Baths" value={listing.baths} />
            <Stat icon={Car} label="Parking" value={listing.parking} />
            {listing.buildingSqm && <Stat icon={Ruler} label="Building" value={`${listing.buildingSqm} m²`} />}
            {listing.yearBuilt && <Stat icon={CalendarDays} label="Built" value={listing.yearBuilt} />}
          </div>

          <section className="mt-8">
            <h2 className="font-display text-xl font-semibold mb-2">About this property</h2>
            <p className="text-ink/70 leading-relaxed whitespace-pre-line">{listing.description}</p>
          </section>

          {listing.features.length > 0 && (
            <section className="mt-8">
              <h2 className="font-display text-xl font-semibold mb-3">Features</h2>
              <div className="flex flex-wrap gap-2">
                {listing.features.map((f) => (
                  <span key={f} className="chip">{f}</span>
                ))}
              </div>
            </section>
          )}

          <section className="mt-8">
            <h2 className="font-display text-xl font-semibold mb-3">Location</h2>
            <div className="rounded-2xl overflow-hidden border border-line h-80">
              <MapMini lat={listing.lat} lng={listing.lng} />
            </div>
          </section>

          <PartnerStrip />
        </div>

        <aside className="lg:sticky lg:top-24 self-start">
          <div className="card p-6">
            <div className="text-sm text-ink/60">Talk directly to the owner</div>
            <div className="font-medium mt-1">No agent. No commission.</div>
            <div className="mt-4">
              <ContactOwnerForm listingId={listing.id} />
            </div>
          </div>
          <div className="card p-6 mt-4 bg-gradient-to-br from-accent/5 to-white">
            <div className="font-medium">Selling soon?</div>
            <p className="mt-1 text-sm text-ink/60">
              List your own property for $50. Reach buyers directly — keep the commission.
            </p>
            <a href="/list-your-property" className="btn-primary mt-4 w-full">List your property</a>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <Icon className="h-4 w-4 text-ink/50" />
      <div>
        <div className="font-medium">{value}</div>
        <div className="text-xs text-ink/50">{label}</div>
      </div>
    </div>
  );
}
