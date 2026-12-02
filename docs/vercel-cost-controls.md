# Vercel cost controls (fitlist.dk)

Team-wide steps: Spend Management hard pause, Usage audit, Preview Deployment Protection, Bot Protection Challenge — see saltet `docs/vercel-cost-controls.md` or Vercel **Team → Settings → Billing → Spend Management**.

## In this repo

- `vercel.json` — WAF deny for known AI/SEO scrapers (keeps existing cron)
- `src/middleware.ts` — same bots blocked on `/_next/image`
- `next.config.ts` — longer image CDN TTL, single quality, fewer widths (lower Image Optimization cardinality)

## Affiliate images

`remotePatterns` still allow partner CDNs through `/_next/image`. If Usage shows Image Optimization as the spike, switch product thumbnails to native `<img>` / `unoptimized` and shrink the allowlist.
