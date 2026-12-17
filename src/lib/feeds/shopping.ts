import { getCategory } from "@/lib/categories";
import { PARTNER_ADS_FEEDS } from "@/lib/feeds/config";
import type { FeedProduct, MachineCategorySlug } from "@/lib/feeds/types";
import { canonical, SITE } from "@/lib/site";

/** Butikker der må indgå i Google Shopping-feed + PDP. */
export const SHOPPING_MERCHANTS = new Set([
  "Ascendic.dk",
  "FITNESSFREE.DK",
  "GoPad",
  "WorkWalk",
  "AVA Beauty",
]);

/** Kun cardio-maskiner — ingen crosstrainer, styrke eller tilbehør. */
export const SHOPPING_CATEGORY_SLUGS = new Set<MachineCategorySlug>([
  "loebebaand",
  "romaskine",
  "motionscykel",
]);

const PRODUCT_TYPE_LABEL: Record<string, string> = {
  loebebaand: "Løbebånd",
  romaskine: "Romaskine",
  motionscykel: "Motionscykel",
};

const merchantIdByMerchant = new Map(
  PARTNER_ADS_FEEDS.filter((f) => SHOPPING_MERCHANTS.has(f.merchant)).map(
    (f) => [f.merchant, f.id] as const,
  ),
);

const merchantById = new Map(
  PARTNER_ADS_FEEDS.filter((f) => SHOPPING_MERCHANTS.has(f.merchant)).map(
    (f) => [f.id, f.merchant] as const,
  ),
);

export function shoppingMerchantId(merchant: string): string | undefined {
  return merchantIdByMerchant.get(merchant);
}

export function shoppingMerchantFromId(
  merchantId: string,
): string | undefined {
  return merchantById.get(merchantId);
}

/** Produkt-id-delen efter `merchant:` i FeedProduct.id. */
export function shoppingRawProductId(product: FeedProduct): string {
  const colon = product.id.indexOf(":");
  if (colon < 0) return product.id;
  return product.id.slice(colon + 1);
}

export function shoppingFeedProductId(
  merchant: string,
  productId: string,
): string {
  return `${merchant}:${productId}`;
}

export function isShoppingEligible(product: FeedProduct): boolean {
  if (!SHOPPING_MERCHANTS.has(product.merchant)) return false;
  if (
    !product.categorySlug ||
    !SHOPPING_CATEGORY_SLUGS.has(product.categorySlug)
  ) {
    return false;
  }
  if (product.price == null || !Number.isFinite(product.price)) return false;
  if (!product.image?.trim()) return false;
  if (!product.inStock) return false;
  if (!product.title?.trim()) return false;
  if (!product.url?.trim()) return false;
  return shoppingMerchantId(product.merchant) != null;
}

export function shoppingProductPath(product: FeedProduct): string | null {
  const merchantId = shoppingMerchantId(product.merchant);
  if (!merchantId) return null;
  const rawId = shoppingRawProductId(product);
  if (!rawId) return null;
  return `/produkt/${merchantId}/${encodeURIComponent(rawId)}`;
}

export function shoppingProductCanonical(product: FeedProduct): string | null {
  const path = shoppingProductPath(product);
  return path ? canonical(path) : null;
}

export function shoppingDescription(product: FeedProduct): string {
  const trimmed = product.desc?.trim();
  if (trimmed) return trimmed;

  const categoryName =
    (product.categorySlug && getCategory(product.categorySlug)?.name) ||
    (product.categorySlug && PRODUCT_TYPE_LABEL[product.categorySlug]) ||
    "fitnessmaskine";

  return `${product.title} — ${categoryName} hos ${product.merchant}. Se aktuel pris på Fitlist og gå videre til butikken for at købe.`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function cdata(value: string): string {
  return `<![CDATA[${value.replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
}

function googleAvailability(inStock: boolean): string {
  return inStock ? "in_stock" : "out_of_stock";
}

function googlePrice(price: number): string {
  return `${price.toFixed(2)} DKK`;
}

export type ShoppingFeedItem = {
  id: string;
  title: string;
  description: string;
  link: string;
  imageLink: string;
  price: string;
  availability: string;
  brand: string;
  productType: string;
  condition: "new";
  identifierExists: false;
};

export function toShoppingFeedItem(
  product: FeedProduct,
): ShoppingFeedItem | null {
  if (!isShoppingEligible(product)) return null;
  const link = shoppingProductCanonical(product);
  if (!link) return null;

  const brand = product.brand?.trim() || product.merchant;
  const productType =
    (product.categorySlug && PRODUCT_TYPE_LABEL[product.categorySlug]) ||
    product.categorySlug ||
    "Fitness";

  return {
    id: product.id,
    title: product.title.trim(),
    description: shoppingDescription(product),
    link,
    imageLink: product.image.trim(),
    price: googlePrice(product.price as number),
    availability: googleAvailability(product.inStock),
    brand,
    productType,
    condition: "new",
    identifierExists: false,
  };
}

/** RSS 2.0 + Google g: namespace til Merchant Center. */
export function buildGoogleShoppingXml(products: FeedProduct[]): string {
  const items = products
    .map(toShoppingFeedItem)
    .filter((item): item is ShoppingFeedItem => item != null);

  const itemXml = items
    .map((item) => {
      return [
        "    <item>",
        `      <g:id>${escapeXml(item.id)}</g:id>`,
        `      <title>${cdata(item.title)}</title>`,
        `      <description>${cdata(item.description)}</description>`,
        `      <link>${escapeXml(item.link)}</link>`,
        `      <g:image_link>${escapeXml(item.imageLink)}</g:image_link>`,
        `      <g:price>${escapeXml(item.price)}</g:price>`,
        `      <g:availability>${escapeXml(item.availability)}</g:availability>`,
        `      <g:condition>${item.condition}</g:condition>`,
        `      <g:brand>${escapeXml(item.brand)}</g:brand>`,
        `      <g:product_type>${escapeXml(item.productType)}</g:product_type>`,
        `      <g:identifier_exists>false</g:identifier_exists>`,
        `      <g:adult>no</g:adult>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    `<?xml version="1.0" encoding="UTF-8"?>`,
    `<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">`,
    `  <channel>`,
    `    <title>Fitlist Google Shopping</title>`,
    `    <link>${SITE}</link>`,
    `    <description>Løbebånd, romaskiner og motionscykler fra udvalgte partnere.</description>`,
    itemXml,
    `  </channel>`,
    `</rss>`,
    ``,
  ].join("\n");
}

export function filterShoppingProducts(
  products: FeedProduct[],
): FeedProduct[] {
  return products.filter(isShoppingEligible);
}
