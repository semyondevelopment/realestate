import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css";
import "maplibre-gl/dist/maplibre-gl.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "HomeDirect — List your home for $50. No agents.",
  description:
    "Sell or rent your property directly. Flat $50 listing fee, beautiful map search, no commission, no middlemen.",
};

const clerkConfigured = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const body = (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
  return clerkConfigured ? <ClerkProvider>{body}</ClerkProvider> : body;
}
