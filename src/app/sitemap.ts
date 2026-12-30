import type { MetadataRoute } from "next";
import { readCmsDataAsync } from "@/lib/cms";
import { getBlogPath } from "@/lib/blogUrl";

export const dynamic = "force-dynamic";

const CANONICAL_ORIGIN = "https://aitoolsnest.com";

function parseDate(value?: string): Date {
  if (!value) return new Date();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

function normalizeBaseUrl(raw?: string): string {
  if (!raw) return CANONICAL_ORIGIN;
  const cleaned = raw.trim().replace(/\/+$/, "");
  if (
    !cleaned ||
    cleaned.includes("aitoolnest.com") ||
    cleaned.includes("aitoolsnest.com")
  ) {
    return CANONICAL_ORIGIN;
  }
  return cleaned.replace(/^http:\/\//i, "https://");
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cms = await readCmsDataAsync();
  const baseUrl = normalizeBaseUrl(cms.globalSeo?.baseUrl);
  const now = new Date();

  const noIndexPaths = new Set(
    cms.pages.filter((p) => p.noIndex).map((p) => p.path)
  );

  const corePaths: Array<{
    path: string;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
    priority: number;
  }> = [
    { path: "/", changeFrequency: "daily", priority: 1.0 },
    { path: "/about", changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly", priority: 0.6 },
    { path: "/category/all", changeFrequency: "daily", priority: 0.8 },
    { path: "/privacy-policy", changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
  ];

  const staticEntries: MetadataRoute.Sitemap = corePaths
    .filter((item) => !noIndexPaths.has(item.path))
    .map((item) => ({
      url: `${baseUrl}${item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    }));

  const categoryEntries: MetadataRoute.Sitemap = cms.categories
    .filter((cat) => Boolean(cat.slug?.trim()) && cat.slug !== "all")
    .map((cat) => ({
      url: `${baseUrl}/category/${encodeURIComponent(cat.slug.trim())}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

  const blogEntries: MetadataRoute.Sitemap = cms.blogs
    .filter((b) => Boolean(b.id?.trim()) && !b.seo?.noIndex)
    .map((blog) => ({
      url: `${baseUrl}${getBlogPath(blog)}`,
      lastModified: parseDate(blog.updatedDate || blog.date),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const seen = new Set<string>();
  const deduped: MetadataRoute.Sitemap = [];
  for (const entry of [...staticEntries, ...categoryEntries, ...blogEntries]) {
    if (seen.has(entry.url)) continue;
    seen.add(entry.url);
    deduped.push(entry);
  }

  return deduped;
}
