import Link from "next/link";

const clerkConfigured = !!process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

export async function AuthControls() {
  if (!clerkConfigured) {
    return (
      <span className="text-xs text-ink/40 hidden md:inline">Auth not configured (demo mode)</span>
    );
  }
  // Lazy import so the build doesn't try to evaluate Clerk without a key.
  const { SignedIn, SignedOut, UserButton } = await import("@clerk/nextjs");
  return (
    <>
      <SignedIn>
        <Link href="/dashboard" className="text-sm text-ink/70 hover:text-ink">Dashboard</Link>
        <UserButton afterSignOutUrl="/" />
      </SignedIn>
      <SignedOut>
        <Link href="/sign-in" className="text-sm text-ink/70 hover:text-ink">Sign in</Link>
      </SignedOut>
    </>
  );
}
