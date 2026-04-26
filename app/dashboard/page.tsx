import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { db, hasDb } from "@/lib/db/client";
import { listings as listingsTable } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { BoostButton } from "@/components/dashboard/boost-button";
import { Eye, MessageSquare, Star } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ success?: string; canceled?: string }>;
}) {
  const sp = await searchParams;
  const { userId } = await auth();
  const myListings = hasDb && userId
    ? await db.select().from(listingsTable).where(eq(listingsTable.ownerId, userId)).orderBy(desc(listingsTable.createdAt))
    : [];

  return (
    <div className="container-page py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl font-semibold">My listings</h1>
        <Link href="/list-your-property" className="btn-primary">+ New listing</Link>
      </div>

      {sp.success && (
        <div className="mt-4 card p-4 bg-accent/5 text-sm">Payment received — your listing is live.</div>
      )}
      {sp.canceled && (
        <div className="mt-4 card p-4 text-sm">Payment canceled. You can complete checkout from this page.</div>
      )}

      {!hasDb && (
        <div className="mt-6 card p-6 bg-yellow-50 border border-yellow-200">
          <div className="font-medium">Demo mode</div>
          <p className="text-sm text-ink/70 mt-1">
            The database isn&apos;t configured yet, so this dashboard is empty. Add <code className="text-xs bg-white px-1 rounded">DATABASE_URL</code> (Neon) to publish real listings.
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-4">
        {myListings.length === 0 && hasDb && (
          <div className="card p-12 text-center text-sm text-ink/60">
            No listings yet. <Link href="/list-your-property" className="text-accent-dark underline">List your first property</Link>.
          </div>
        )}
        {myListings.map((l) => {
          const isFeatured = l.featuredUntil && l.featuredUntil.getTime() > Date.now();
          return (
            <div key={l.id} className="card p-5 flex flex-col md:flex-row gap-5 items-start">
              <div className="h-32 w-48 rounded-xl bg-ink/5 overflow-hidden shrink-0">
                {l.photos[0] && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={l.photos[0]} className="h-full w-full object-cover" alt="" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="chip capitalize">{l.status.replace("_", " ")}</span>
                  {isFeatured && <span className="chip bg-accent/10 text-accent-dark"><Star className="h-3 w-3" />Featured</span>}
                </div>
                <Link href={`/listings/${l.id}`} className="block mt-1 font-medium hover:underline">{l.title}</Link>
                <div className="text-sm text-ink/60">{l.address}, {l.suburb}</div>
                <div className="mt-2 font-display text-lg font-semibold">{formatPrice(l.priceCents)}</div>
                <div className="mt-2 flex items-center gap-4 text-xs text-ink/60">
                  <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" /> {l.viewCount} views</span>
                  <span className="flex items-center gap-1"><MessageSquare className="h-3.5 w-3.5" /> {l.leadCount} enquiries</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 w-full md:w-auto">
                {l.status === "pending_payment" && (
                  <BoostButton listingId={l.id} type="listing" label="Pay $50 to publish" primary />
                )}
                {l.status === "published" && (
                  <>
                    <BoostButton listingId={l.id} type="featured" label="Feature ($29)" />
                    <BoostButton listingId={l.id} type="bump" label="Bump to top ($9)" />
                    <BoostButton listingId={l.id} type="premium_photos" label="Premium photos ($19)" />
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
