import type { MetadataRoute } from "next"

const SITE_URL = "https://www.asbestosexposure.ca"

/**
 * XML sitemap.
 *
 * Only canonical, indexable, 200-status URLs. When we add the provincial
 * mechanics pages and occupational-history pages, add them here — not
 * before they exist (thin doorway pages are the single most common cause
 * of penalties in this vertical).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }> = [
    { path: "/", priority: 1.0, changeFrequency: "monthly" },
    { path: "/about", priority: 0.7, changeFrequency: "yearly" },
    { path: "/disclaimer", priority: 0.6, changeFrequency: "yearly" },
    { path: "/how-we-make-money", priority: 0.6, changeFrequency: "yearly" },
    { path: "/editorial-policy", priority: 0.6, changeFrequency: "yearly" },
    { path: "/privacy", priority: 0.5, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.5, changeFrequency: "yearly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/asbestos-testing", priority: 0.8, changeFrequency: "monthly" },
    { path: "/check-eligibility", priority: 0.9, changeFrequency: "monthly" },
    { path: "/compensation", priority: 0.9, changeFrequency: "monthly" },
    { path: "/health-risks", priority: 0.8, changeFrequency: "monthly" },
    { path: "/about-asbestos", priority: 0.7, changeFrequency: "monthly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/blog", priority: 0.6, changeFrequency: "weekly" },
    { path: "/mesothelioma", priority: 0.9, changeFrequency: "monthly" },
    { path: "/lung-cancer", priority: 0.8, changeFrequency: "monthly" },
    { path: "/asbestosis", priority: 0.8, changeFrequency: "monthly" },
    { path: "/pleural-disease", priority: 0.7, changeFrequency: "monthly" },
    { path: "/laryngeal-cancer", priority: 0.7, changeFrequency: "monthly" },
    { path: "/ovarian-cancer", priority: 0.7, changeFrequency: "monthly" },
    // Round 3 (Aug 2026): homeowner, historical, and provincial mechanics pages
    { path: "/asbestos-ban-canada", priority: 0.9, changeFrequency: "monthly" },
    { path: "/asbestos-in-your-home", priority: 0.9, changeFrequency: "monthly" },
    { path: "/vermiculite-zonolite-insulation", priority: 0.8, changeFrequency: "monthly" },
    { path: "/popcorn-ceiling-asbestos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/asbestos-removal-cost-canada", priority: 0.8, changeFrequency: "monthly" },
    { path: "/thetford-mines-asbestos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/baie-verte-mine-asbestos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/bc-shipyards-asbestos", priority: 0.8, changeFrequency: "monthly" },
    { path: "/wsib-asbestos-claim", priority: 0.9, changeFrequency: "monthly" },
    { path: "/worksafebc-asbestos-claim", priority: 0.9, changeFrequency: "monthly" },
    { path: "/cnesst-asbestos-claim", priority: 0.9, changeFrequency: "monthly" },
  ]

  return staticRoutes.map((r) => ({
    url: `${SITE_URL}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }))
}
