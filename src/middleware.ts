import { NextResponse, type NextRequest } from "next/server";
import { categoryIntentHref, getCategory } from "@/lib/categories";
import { canonical } from "@/lib/site";

/**
 * Aggressive scrapers der banker /_next/image — spejler vercel.json WAF deny.
 * Googlebot / Bingbot røres ikke.
 */
const AGGRESSIVE_IMAGE_BOTS =
  /bytespider|gptbot|oai-searchbot|chatgpt-user|ccbot|claudebot|claude-web|claude-user|anthropic-ai|amazonbot|meta-externalagent|facebookbot|petalbot|semrushbot|ahrefsbot|dotbot|mj12bot|dataforseobot|perplexitybot|youbot|diffbot|omgili|timpibot|imagesiftbot|cohere-ai|ai2bot|webzio-extended/i;

/** Legacy /maskiner/[slug]?intent=… → https://www.fitlist.dk/maskiner/[slug]/[intent] */
export function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/_next/image")) {
    const ua = request.headers.get("user-agent") ?? "";
    if (AGGRESSIVE_IMAGE_BOTS.test(ua)) {
      return new NextResponse(null, { status: 403 });
    }
    return NextResponse.next();
  }

  const intentSlug = request.nextUrl.searchParams.get("intent");
  if (!intentSlug) return NextResponse.next();

  const match = request.nextUrl.pathname.match(/^\/maskiner\/([^/]+)\/?$/);
  if (!match) return NextResponse.next();

  const category = getCategory(match[1]);
  const intent = category?.intents.find((i) => i.slug === intentSlug);
  if (!intent || !category) return NextResponse.next();

  const destination = new URL(
    canonical(categoryIntentHref(category.slug, intent.slug)),
  );
  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: ["/_next/image", "/maskiner/:slug"],
};
