import type { Metadata } from "next";
import { connection } from "next/server";
import { notFound } from "next/navigation";
import { ProductPage } from "@/components/ProductPage";
import { getFeedProductById } from "@/lib/feeds/catalog";
import {
  isShoppingEligible,
  shoppingDescription,
  shoppingFeedProductId,
  shoppingMerchantFromId,
  shoppingProductCanonical,
  shoppingProductPath,
} from "@/lib/feeds/shopping";
import { buildShoppingProductJsonLd } from "@/lib/schema/product-jsonld";
import { canonical } from "@/lib/site";

export const revalidate = 21600;

type Props = {
  params: Promise<{ merchantId: string; productId: string }>;
};

async function loadEligibleProduct(merchantId: string, productId: string) {
  const merchant = shoppingMerchantFromId(merchantId);
  if (!merchant) return undefined;

  const decodedId = decodeURIComponent(productId);
  const feedId = shoppingFeedProductId(merchant, decodedId);
  const product = await getFeedProductById(feedId);
  if (!product || !isShoppingEligible(product)) return undefined;
  return product;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  await connection();
  const { merchantId, productId } = await params;
  const product = await loadEligibleProduct(merchantId, productId);
  if (!product) return { title: "Produkt ikke fundet" };

  const path = shoppingProductPath(product);
  const url = path ? canonical(path) : canonical("/");
  const description = shoppingDescription(product);

  return {
    title: product.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: product.title,
      description,
      url,
      type: "website",
      locale: "da_DK",
      siteName: "Fitlist",
      images: product.image
        ? [
            {
              url: product.image,
              alt: product.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: product.title,
      description,
      images: product.image ? [product.image] : undefined,
    },
  };
}

export default async function ShoppingProductPage({ params }: Props) {
  await connection();
  const { merchantId, productId } = await params;
  const product = await loadEligibleProduct(merchantId, productId);
  if (!product) notFound();

  const productUrl =
    shoppingProductCanonical(product) ??
    canonical(`/produkt/${merchantId}/${productId}`);
  const jsonLd = buildShoppingProductJsonLd(product, productUrl);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProductPage product={product} />
    </>
  );
}
