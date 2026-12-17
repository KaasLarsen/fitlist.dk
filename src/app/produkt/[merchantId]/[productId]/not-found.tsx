import Link from "next/link";

export default function ProduktNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <p className="font-display text-xs uppercase tracking-[0.16em] text-muted">
        404
      </p>
      <h1 className="mt-3 font-display text-3xl font-medium uppercase tracking-wide text-foreground">
        Produktet findes ikke
      </h1>
      <p className="mt-4 text-muted leading-relaxed">
        Produktet er ikke længere i kataloget, eller det matcher ikke vores
        Shopping-udvalg (kun løbebånd, romaskiner og motionscykler fra udvalgte
        partnere).
      </p>
      <Link
        href="/maskiner"
        className="mt-8 inline-flex bg-accent px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.12em] text-accent-fg transition-colors hover:bg-accent-dim"
      >
        Se maskiner
      </Link>
    </main>
  );
}
