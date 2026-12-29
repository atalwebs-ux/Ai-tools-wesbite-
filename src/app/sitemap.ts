import type { MetadataRoute } from "next";
import { readCmsDataAsync } from "@/lib/cms";
import { getBlogPath } from "@/lib/blogUrl";

export const dynamic = "force-dynamic";

function parseDate(value?: string): Date {
  if (!value) return new Date();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cms = await readCmsDataAsync();
  const baseUrl = (cms.globalSeo?.baseUrl || "https://aitoolsnest.com").replace(
    /\/+$/,
    ""
  );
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
      url: `${baseUrl}${item.path === "/" ? "" : item.path}`,
      lastModified: now,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    }));

  const categoryEntries: MetadataRoute.Sitemap = cms.categories.map((cat) => ({
    url: `${baseUrl}/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const blogEntries: MetadataRoute.Sitemap = cms.blogs
    .filter((b) => b.id && !b.seo?.noIndex)
    .map((blog) => ({
      url: `${baseUrl}${getBlogPath(blog)}`,
      lastModified: parseDate(blog.updatedDate || blog.date),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  return [...staticEntries, ...categoryEntries, ...blogEntries];
}
