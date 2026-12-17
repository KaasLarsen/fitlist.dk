import type { Metadata } from "next";
import Link from "next/link";
import { RETAILERS, retailerLogoUrl } from "@/lib/retailers";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Forhandlere",
  description:
    "De danske webshops Fitlist samarbejder med — klik videre via vores affiliate-links.",
  alternates: { canonical: canonical("/forhandlere") },
};

export default function ForhandlerePage() {
  return (
    <div className="noise hero-glow flex flex-1 flex-col">
      <div className="relative z-10 mx-auto w-full max-w-5xl px-5 pb-28 pt-28 sm:px-8 sm:pb-32 sm:pt-32">
        <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Partnere
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold uppercase tracking-wide text-foreground sm:text-5xl">
          Forhandlere
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
          Fitlist linker til danske webshops via affiliate-netværk. Når du køber
          via vores links, kan vi modtage en kommission — uden at det koster dig
          ekstra. Læs mere under{" "}
          <Link
            href="/saadan-tjener-vi-penge"
            className="text-foreground underline-offset-2 hover:underline"
          >
            Sådan tjener vi penge
          </Link>
          .
        </p>

        <ul className="mt-14 grid grid-cols-1 gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
          {RETAILERS.map((retailer) => (
            <li key={retailer.id}>
              <a
                href={retailer.href}
                target="_blank"
                rel="sponsored nofollow noopener"
                className="group flex items-center gap-3 py-3 transition-colors"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={retailerLogoUrl(retailer.domain)}
                  alt=""
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 rounded-sm bg-surface object-contain"
                />
                <span className="font-display text-sm font-medium uppercase tracking-wide text-foreground transition-colors group-hover:text-accent">
                  {retailer.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
