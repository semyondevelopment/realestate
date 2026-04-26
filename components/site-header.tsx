import Link from "next/link";
import { Home } from "lucide-react";
import { AuthControls } from "./auth-controls";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/80 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-display text-lg font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-xl bg-accent text-white">
            <Home className="h-4 w-4" />
          </span>
          HomeDirect
        </Link>
        <nav className="hidden items-center gap-6 md:flex text-sm">
          <Link href="/search" className="text-ink/70 hover:text-ink">Buy</Link>
          <Link href="/search?type=rent" className="text-ink/70 hover:text-ink">Rent</Link>
          <Link href="/list-your-property" className="text-ink/70 hover:text-ink">Sell</Link>
          <Link href="/learn" className="text-ink/70 hover:text-ink">Learn</Link>
          <Link href="/hire" className="text-ink/70 hover:text-ink">Hire a pro</Link>
          <Link href="/pricing" className="text-ink/70 hover:text-ink">Pricing</Link>
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/list-your-property" className="btn-primary hidden sm:inline-flex">
            List your property
          </Link>
          <AuthControls />
        </div>
      </div>
    </header>
  );
}
