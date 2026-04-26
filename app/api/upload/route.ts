import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { put } from "@vercel/blob";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const fd = await req.formData();
  const file = fd.get("file") as File | null;
  if (!file) return NextResponse.json({ error: "no file" }, { status: 400 });

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    // Demo fallback: echo a data URL so the wizard preview still works locally without Blob configured.
    const buf = Buffer.from(await file.arrayBuffer());
    const url = `data:${file.type};base64,${buf.toString("base64")}`;
    return NextResponse.json({ url });
  }

  const blob = await put(`listings/${userId}/${Date.now()}-${file.name}`, file, {
    access: "public",
    addRandomSuffix: true,
  });
  return NextResponse.json({ url: blob.url });
}
