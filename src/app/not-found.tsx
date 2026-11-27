import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[70vh] flex-col items-center justify-center pt-28 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/monkey.png" alt="" className="h-32" />
      <h1 className="mt-6 font-display text-5xl font-semibold">Lost on the map</h1>
      <p className="mt-3 text-ink/60">We couldn&apos;t find that page. Let&apos;s get you back on track.</p>
      <Link href="/" className="btn-primary mt-8">Back home</Link>
    </div>
  );
}
