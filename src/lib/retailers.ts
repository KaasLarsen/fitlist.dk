import {
  ADTRACTION_EPI,
  ADTRACTION_FEEDS,
  PARTNER_ADS_FEEDS,
  PARTNER_ADS_PARTNER_ID,
  PARTNER_ADS_UID,
} from "@/lib/feeds/config";

export type Retailer = {
  id: string;
  name: string;
  /** Domæne uden protokol — bruges til logo-favicon. */
  domain: string;
  href: string;
  /** Lokal override når Google Favicons mangler et brugbart ikon. */
  logoSrc?: string;
};

/** Lokale logoer for shops uden favicon (eller med ubrugeligt favicon). */
const RETAILER_LOGO_OVERRIDES: Partial<
  Record<(typeof PARTNER_ADS_FEEDS)[number]["id"] | (typeof ADTRACTION_FEEDS)[number]["id"], string>
> = {
  "fysio-shop": "/images/retailers/fysio-shop.png",
};

const PARTNER_ADS_DOMAINS: Record<
  (typeof PARTNER_ADS_FEEDS)[number]["id"],
  string
> = {
  apuls: "apuls.dk",
  ascendic: "ascendic.dk",
  "ava-beauty": "avabeauty.dk",
  "billig-fitness": "billig-fitness.dk",
  billigsport24: "billigsport24.dk",
  "cbl-fitness": "cbl-fitness.dk",
  cykelpartner: "cykelpartner.dk",
  "den-intelligente-krop": "denintelligentekrop.dk",
  fitnessengros: "fitnessengros.dk",
  fitnessfree: "fitnessfree.dk",
  fitnessgruppen: "fitnessgruppen.dk",
  "fysio-shop": "fysio-shop.dk",
  gopad: "gopad.dk",
  homex: "homex.dk",
  "jt-sport": "jtsport.dk",
  kinetik: "kinetikshop.dk",
  mysports: "mysports.dk",
  sportgym: "sportgym.dk",
  "tpf-gear": "tpfgear.dk",
  traeningspartner: "traeningspartner.dk",
  workwalk: "workwalk.dk",
};

const ADTRACTION_DOMAINS: Record<
  (typeof ADTRACTION_FEEDS)[number]["id"],
  string
> = {
  sportgymbutikken: "sportgymbutikken.dk",
  fitnessshoppen: "fitnessshoppen.dk",
  ihero: "ihero.dk",
  bodystore: "bodystore.dk",
  bokseshoppen: "bokseshoppen.dk",
};

function partnerAdsShopHref(bannerId: string): string {
  const params = new URLSearchParams({
    partnerid: PARTNER_ADS_PARTNER_ID,
    bannerid: bannerId,
    uid: PARTNER_ADS_UID,
  });
  return `https://www.partner-ads.com/dk/klikbanner.php?${params.toString()}`;
}

function adtractionShopHref(feedUrl: string): string {
  const u = new URL(feedUrl);
  const apid = u.searchParams.get("apid") ?? "";
  const asid = u.searchParams.get("asid") ?? "";
  const params = new URLSearchParams({
    a: apid,
    as: asid,
    t: "2",
    tk: "1",
    epi: ADTRACTION_EPI,
  });
  return `https://track.adtraction.com/t/t?${params.toString()}`;
}

export function retailerLogoUrl(
  retailer: Pick<Retailer, "domain" | "logoSrc">,
): string {
  if (retailer.logoSrc) return retailer.logoSrc;
  return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(retailer.domain)}&sz=128`;
}

const partnerAdsRetailers: Retailer[] = PARTNER_ADS_FEEDS.map((feed) => ({
  id: feed.id,
  name: feed.merchant,
  domain: PARTNER_ADS_DOMAINS[feed.id],
  href: partnerAdsShopHref(feed.bannerId),
  logoSrc: RETAILER_LOGO_OVERRIDES[feed.id],
}));

const adtractionRetailers: Retailer[] = ADTRACTION_FEEDS.map((feed) => ({
  id: feed.id,
  name: feed.merchant,
  domain: ADTRACTION_DOMAINS[feed.id],
  href: adtractionShopHref(feed.feedUrl),
  logoSrc: RETAILER_LOGO_OVERRIDES[feed.id],
}));

/** Alle katalog-partnere, sorteret A–Å. */
export const RETAILERS: readonly Retailer[] = [
  ...partnerAdsRetailers,
  ...adtractionRetailers,
].sort((a, b) => a.name.localeCompare(b.name, "da"));
