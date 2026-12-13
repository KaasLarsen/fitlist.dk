export type CampaignBannerConfig = {
  id: string;
  enabled: boolean;
  href: string;
  label: string;
  ariaLabel: string;
};

/**
 * Sæsonkampagner (sticky top-bar).
 * Sæt `enabled: false` for at skjule banneret efter kampagnen.
 */
export const julCampaign: CampaignBannerConfig = {
  id: "jul-2026",
  enabled: true,
  href: "https://www.partner-ads.com/dk/klikbanner.php?partnerid=57983&bannerid=116577&uid=JUL&htmlurl=https://sportgym.dk/collections/jul",
  label: "Juletilbud er i gang — se årets kup på træningsmaskiner her »",
  ariaLabel: "Juletilbud hos SportGym — se tilbud (affiliate-link)",
};

/** Aktiv kampagne til sticky banner, eller null hvis ingen. */
export function getActiveCampaignBanner(): CampaignBannerConfig | null {
  if (!julCampaign.enabled) return null;
  return julCampaign;
}
