import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db, hasDb } from "@/lib/db/client";
import { listings, leads, payments } from "@/lib/db/schema";
import { desc, sql } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");
  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress;
  const admins = (process.env.ADMIN_EMAILS ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  if (admins.length && !admins.includes(email ?? "")) {
    return <div className="container-page py-16 text-center text-ink/60">Not authorized.</div>;
  }

  const rows = hasDb ? await db.select().from(listings).orderBy(desc(listings.createdAt)).limit(100) : [];
  const totalRevenue = hasDb
    ? (await db.select({ s: sql<number>`coalesce(sum(${payments.amountCents}), 0)` }).from(payments))[0].s
    : 0;
  const leadCount = hasDb ? (await db.select({ c: sql<number>`count(*)` }).from(leads))[0].c : 0;

  return (
    <div className="container-page py-10">
      <h1 className="font-display text-3xl font-semibold">Admin</h1>
      <div className="mt-6 grid sm:grid-cols-3 gap-4">
        <Stat label="Total listings" value={rows.length} />
        <Stat label="Total leads" value={Number(leadCount)} />
        <Stat label="Revenue" value={formatPrice(Number(totalRevenue))} />
      </div>
      <div className="mt-8 card overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-ink/5 text-left">
            <tr>
              <th className="p-3">ID</th>
              <th className="p-3">Title</th>
              <th className="p-3">Owner</th>
              <th className="p-3">Status</th>
              <th className="p-3">Price</th>
              <th className="p-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-line">
                <td className="p-3 font-mono">{r.id}</td>
                <td className="p-3">{r.title}</td>
                <td className="p-3 font-mono text-xs">{r.ownerId}</td>
                <td className="p-3"><span className="chip">{r.status}</span></td>
                <td className="p-3">{formatPrice(r.priceCents)}</td>
                <td className="p-3 text-ink/60">{r.createdAt.toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="text-sm text-ink/60">{label}</div>
      <div className="mt-1 font-display text-2xl font-semibold">{value}</div>
    </div>
  );
}
