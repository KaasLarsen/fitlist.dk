import type { Metadata } from "next";
import Link from "next/link";
import { CalorieCalculator } from "@/components/CalorieCalculator";
import { canonical } from "@/lib/site";

export const metadata: Metadata = {
  title: "Kalorieberegner",
  description:
    "Vejledende kalorieforbrug på løbebånd, romaskine, spinningcykel, airbike og crosstrainer. Et estimat ud fra vægt, tid og intensitet — ikke en måling.",
  alternates: { canonical: canonical("/kalorieberegner") },
  openGraph: {
    title: "Kalorieberegner",
    description:
      "Vejledende kcal for løbebånd, romaskine, spinning, airbike og crosstrainer.",
    url: canonical("/kalorieberegner"),
    type: "website",
    locale: "da_DK",
    siteName: "Fitlist",
  },
};

export default function CaloriePage() {
  return (
    <div className="noise hero-glow flex flex-1 flex-col">
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-28 pt-28 sm:px-8 sm:pb-32 sm:pt-32">
        <p className="font-display text-sm font-medium uppercase tracking-[0.2em] text-accent">
          Værktøj
        </p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold uppercase tracking-wide text-foreground sm:text-5xl">
          Kalorieberegner
        </h1>
        <p className="mt-4 max-w-2xl text-muted">
          Et groft estimat for fem maskiner. Tallet ændrer sig med vægt, tid og
          hvor hårdt du arbejder. Det erstatter ikke displayet på maskinen, og
          det siger ikke, hvad du skal spise.
        </p>
        <CalorieCalculator />
        <p className="mt-8 text-sm text-muted">
          Usikker på maskinen?{" "}
          <Link href="/hjemme-gym" className="text-accent hover:text-accent-dim">
            Find din maskine
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
