import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-24 text-center">
      <div className="font-display text-5xl font-semibold">404</div>
      <p className="mt-3 text-ink/60">We couldn&apos;t find that page.</p>
      <Link href="/" className="btn-primary mt-6 inline-flex">Back to home</Link>
    </div>
  );
}
