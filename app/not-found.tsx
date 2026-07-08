import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-start justify-center px-5 md:px-8">
      <p className="label mb-4">404</p>
      <h1 className="mono-title text-[clamp(3rem,12vw,10rem)]">Not here</h1>
      <p className="mt-6 max-w-md text-lg text-ink/60">
        That page has moved or never existed. Head back to the selected work.
      </p>
      <Link
        href="/"
        className="mt-8 border border-ink bg-ink px-6 py-3 text-[0.72rem] uppercase tracking-[0.22em] text-paper transition-colors hover:bg-terracotta hover:border-terracotta"
      >
        ← Back to work
      </Link>
    </section>
  );
}
