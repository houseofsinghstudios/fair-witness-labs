/**
 * Every statistic on the site and where it comes from (mirrors website/12-sources.md).
 * Rule: no new statistic goes on the site without an entry here.
 */
export type Source = { id: string; label: string; href: string };

export const sources = {
  seyfarth2026: {
    id: "seyfarth2026",
    label: "Seyfarth Shaw, ADA Title III blog, March 2026",
    href: "https://www.adatitleiii.com/2026/03/federal-court-website-accessibility-lawsuit-filings-bounce-back-in-2025/",
  },
  usablenetMidyear2026: {
    id: "usablenetMidyear2026",
    label: "UsableNet 2026 midyear report (sells accessibility services)",
    href: "https://blog.usablenet.com/inside-the-2026-midyear-numbers-where-digital-accessibility-litigation-is-going",
  },
  usablenetJan2026: {
    id: "usablenetJan2026",
    label: "UsableNet, January 2026 (sells accessibility services)",
    href: "https://blog.usablenet.com/ada-web-lawsuit-trends-2026",
  },
  wsgrAutoRenewal: {
    id: "wsgrAutoRenewal",
    label: "Wilson Sonsini, 2025, on California's automatic renewal law",
    href: "https://www.wsgr.com/en/insights/california-amends-automatic-renewal-law-again.html",
  },
  webDevAgents: {
    id: "webDevAgents",
    label: "Google Chrome team, web.dev, 2026",
    href: "https://web.dev/articles/ai-agent-site-ux?hl=en",
  },
  ftc2025: {
    id: "ftc2025",
    label: "US Federal Trade Commission, April 2025",
    href: "https://www.ftc.gov/news-events/news/press-releases/2025/04/ftc-approves-final-order-requiring-accessibe-pay-1-million",
  },
} satisfies Record<string, Source>;
