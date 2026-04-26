import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="container-page py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <div className="font-display text-lg font-semibold">HomeDirect</div>
          <p className="mt-2 text-ink/60">List your home for $50. No agents. No commissions.</p>
        </div>
        <div>
          <div className="font-medium mb-2">Product</div>
          <ul className="space-y-1.5 text-ink/60">
            <li><Link href="/search">Browse properties</Link></li>
            <li><Link href="/list-your-property">List property</Link></li>
            <li><Link href="/learn">Be Your Own Agent course</Link></li>
            <li><Link href="/hire">Hire a pro</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Company</div>
          <ul className="space-y-1.5 text-ink/60">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Legal</div>
          <ul className="space-y-1.5 text-ink/60">
            <li><Link href="/terms">Terms</Link></li>
            <li><Link href="/privacy">Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} HomeDirect. Built for homeowners, not middlemen.
      </div>
    </footer>
  );
}
