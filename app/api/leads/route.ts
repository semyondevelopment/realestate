import { NextResponse } from "next/server";
import { db, hasDb } from "@/lib/db/client";
import { leads } from "@/lib/db/schema";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(req: Request) {
  const body = await req.json();
  if (!body.listingId || !body.email || !body.name) {
    return NextResponse.json({ error: "missing fields" }, { status: 400 });
  }
  if (hasDb) {
    await db.insert(leads).values({
      listingId: Number(body.listingId),
      buyerName: body.name,
      buyerEmail: body.email,
      buyerPhone: body.phone ?? null,
      message: body.message ?? "",
    });
  }
  if (resend && process.env.RESEND_FROM) {
    try {
      await resend.emails.send({
        from: process.env.RESEND_FROM,
        to: process.env.ADMIN_EMAILS?.split(",") ?? [],
        subject: `New lead on listing #${body.listingId}`,
        text: `${body.name} <${body.email}> ${body.phone ?? ""}\n\n${body.message ?? ""}`,
      });
    } catch {}
  }
  return NextResponse.json({ ok: true });
}
