import { getMachineCatalog } from "@/lib/feeds/catalog";
import {
  buildGoogleShoppingXml,
  filterShoppingProducts,
} from "@/lib/feeds/shopping";

export const revalidate = 21600;

const FEED_CACHE_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400",
};

export async function GET() {
  const catalog = await getMachineCatalog();
  const eligible = filterShoppingProducts(catalog);
  const xml = buildGoogleShoppingXml(eligible);

  return new Response(xml, {
    status: 200,
    headers: FEED_CACHE_HEADERS,
  });
}
