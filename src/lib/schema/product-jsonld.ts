import type { FeedProduct } from "@/lib/feeds/types";
import { shoppingDescription } from "@/lib/feeds/shopping";
import { SITE } from "@/lib/site";

type JsonLdNode = Record<string, unknown>;

const PUBLISHER_LOGO = `${SITE}/icon`;

export function buildShoppingProductJsonLd(
  product: FeedProduct,
  productUrl: string,
): JsonLdNode {
  const brandName = product.brand?.trim() || product.merchant;

  const offer: JsonLdNode = {
    "@type": "Offer",
    url: product.url,
    priceCurrency: "DKK",
    availability: product.inStock
      ? "https://schema.org/InStock"
      : "https://schema.org/OutOfStock",
    seller: {
      "@type": "Organization",
      name: product.merchant,
    },
  };

  if (product.price != null) {
    offer.price = String(product.price);
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Fitlist",
        url: SITE,
        logo: {
          "@type": "ImageObject",
          url: PUBLISHER_LOGO,
        },
      },
      {
        "@type": "Product",
        name: product.title,
        description: shoppingDescription(product),
        url: productUrl,
        image: product.image,
        brand: {
          "@type": "Brand",
          name: brandName,
        },
        offers: offer,
      },
    ],
  };
}
