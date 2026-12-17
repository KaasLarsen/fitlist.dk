import Image from "next/image";
import Link from "next/link";
import {
  categoryIntentHref,
  getCategory,
} from "@/lib/categories";
import type { FeedProduct } from "@/lib/feeds/types";
import { shoppingDescription } from "@/lib/feeds/shopping";
import { discountPercent, formatPriceDkk } from "@/lib/format-price";

type Props = {
  product: FeedProduct;
};

export function ProductPage({ product }: Props) {
  const category = product.categorySlug
    ? getCategory(product.categorySlug)
    : undefined;
  const isGaabaand = product.intentSlugs?.includes("gaabaand") ?? false;
  const categoryHref = product.categorySlug
    ? categoryIntentHref(
        product.categorySlug,
        isGaabaand ? "gaabaand" : undefined,
      )
    : "/maskiner";
  const categoryLabel = isGaabaand
    ? "Gåbånd"
    : category?.name ?? "Maskiner";

  const hasDiscount =
    product.oldPrice != null &&
    product.price != null &&
    product.oldPrice > product.price;
  const discount = discountPercent(product);
  const description = shoppingDescription(product);
  const brand =
    product.brand && product.brand !== product.merchant
      ? product.brand
      : null;

  return (
    <main className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
      <nav
        aria-label="Brødkrumme"
        className="font-display text-xs uppercase tracking-[0.14em] text-muted"
      >
        <Link href="/maskiner" className="transition-colors hover:text-accent">
          Maskiner
        </Link>
        <span className="mx-2 text-border" aria-hidden>
          /
        </span>
        <Link
          href={categoryHref}
          className="transition-colors hover:text-accent"
        >
          {categoryLabel}
        </Link>
      </nav>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-14">
        <div className="relative aspect-square w-full overflow-hidden border border-border bg-surface sm:aspect-[4/3]">
          {product.image ? (
            <Image
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-contain p-6 sm:p-10"
            />
          ) : (
            <div className="flex h-full items-center justify-center font-display text-sm uppercase tracking-[0.14em] text-muted">
              Intet billede
            </div>
          )}
        </div>

        <div>
          <p className="font-display text-xs uppercase tracking-[0.16em] text-muted">
            {product.merchant}
            {brand ? <span className="text-border"> · </span> : null}
            {brand}
          </p>

          <h1 className="mt-3 font-display text-3xl font-medium uppercase tracking-wide text-foreground sm:text-4xl">
            {product.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-end gap-3">
            {hasDiscount ? (
              <p className="text-base text-muted line-through">
                {formatPriceDkk(product.oldPrice)}
              </p>
            ) : null}
            <p className="font-display text-3xl font-semibold tabular-nums text-foreground">
              {formatPriceDkk(product.price)}
            </p>
            {discount != null ? (
              <span className="font-display text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                −{discount}%
              </span>
            ) : null}
          </div>

          <p className="mt-2 font-display text-xs uppercase tracking-[0.14em] text-muted">
            {product.inStock ? "På lager hos partner" : "Ikke på lager"}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="inline-flex items-center justify-center bg-accent px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-fg transition-colors hover:bg-accent-dim"
            >
              Se pris hos {product.merchant}
            </a>
            <Link
              href={categoryHref}
              className="inline-flex items-center justify-center border border-border bg-surface px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              Flere {categoryLabel.toLowerCase()}
            </Link>
          </div>

          <p className="mt-8 max-w-prose text-base leading-relaxed text-muted">
            {description}
          </p>

          <p className="mt-6 max-w-prose text-sm leading-relaxed text-muted">
            Fitlist viser live partnerpris. Når du klikker “Se pris”, åbner{" "}
            {product.merchant} i et nyt vindue, hvor du kan gennemføre købet.
          </p>
        </div>
      </div>
    </main>
  );
}
