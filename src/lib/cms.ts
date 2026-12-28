import fs from "node:fs";
import path from "node:path";
import type { RowDataPacket } from "mysql2";
import {
  ALL_ARTICLES,
  CATEGORIES,
  type BlogArticle,
} from "@/data/blogData";
import { getPool } from "@/lib/db";

export type BlogSeo = {
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  robots?: string;
  noIndex?: boolean;
  schemaType?:
    | "BlogPosting"
    | "Article"
    | "HowTo"
    | "NewsArticle"
    | "TechArticle"
    | "FAQPage";
  schemaTypes?: string[];
  customSchema?: string;
  extraSchemas?: string[];
};

export type BlogSection = {
  heading: string;
  paragraphs: string;
  takeaway?: string;
  quote?: string;
};

export type BlogCtaStrip = {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
};

export type CmsBlog = {
  id: string; // slug
  title: string;
  category: string;
  categorySlug?: string;
  image: string;
  imageAlt?: string;
  imageCaption?: string;
  time: number;
  reads: number;
  author: string;
  authorRole?: string;
  date: string;
  updatedDate?: string;
  featured?: boolean;
  stage?: "Plan" | "Build" | "Scale";
  thumbnailType?: BlogArticle["thumbnailType"];
  tags?: string[];
  intro: string;
  tips: string[];
  bodyHtml?: string;
  sections?: BlogSection[];
  ctaStrip?: BlogCtaStrip;
  seo?: BlogSeo;
};

export type CmsCategory = {
  label: string;
  nav: string;
  icon: string;
  slug: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
};

export type PageSeoConfig = {
  path: string;
  label: string;
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  noIndex: boolean;
  schemaType: string;
  schemaTypes?: string[];
  customSchema: string;
  extraSchemas?: string[];
};

export type GlobalSeoConfig = {
  siteName: string;
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  baseUrl: string;
  defaultOgImage: string;
  twitterHandle: string;
  robotsDirective: string;
  gscCode: string;
  ga4Id: string;
};

export type CmsData = {
  blogs: CmsBlog[];
  categories: CmsCategory[];
  pages: PageSeoConfig[];
  globalSeo?: GlobalSeoConfig;
};

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "cms.json");

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const defaultPages: PageSeoConfig[] = [
  {
    path: "/",
    label: "Home Page",
    title: "AI Tool Nest | AI Tools, Guides, Comparisons & Workflows",
    description:
      "Discover practical AI tools, step-by-step tutorials, honest comparisons, and smart automation workflows for builders, teams, and creators.",
    keywords:
      "ai tools, ai image generator, ai writing tools, ai agents, prompt engineering",
    canonicalUrl: "https://aitoolnest.com/",
    noIndex: false,
    schemaType: "WebSite",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "AI Tool Nest",
        url: "https://aitoolnest.com",
        description:
          "Practical AI tools, step-by-step tutorials, comparisons, and workflow guides.",
      },
      null,
      2
    ),
  },
  {
    path: "/about",
    label: "About Page",
    title: "About Us | AI Tool Nest",
    description:
      "AI Tool Nest is an independent editorial platform helping builders, teams, and everyday creators explore AI tools without the hype.",
    keywords: "about ai tool nest, ai tools editorial team",
    canonicalUrl: "https://aitoolnest.com/about",
    noIndex: false,
    schemaType: "AboutPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About AI Tool Nest",
        url: "https://aitoolnest.com/about",
      },
      null,
      2
    ),
  },
  {
    path: "/contact",
    label: "Contact Page",
    title: "Contact Us | AI Tool Nest",
    description:
      "Get in touch with the AI Tool Nest editorial team for tool submissions or inquiries.",
    keywords: "contact ai tool nest, submit ai tool",
    canonicalUrl: "https://aitoolnest.com/contact",
    noIndex: false,
    schemaType: "ContactPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact AI Tool Nest",
        url: "https://aitoolnest.com/contact",
      },
      null,
      2
    ),
  },
  {
    path: "/privacy-policy",
    label: "Privacy Policy Page",
    title: "Privacy Policy | AI Tool Nest",
    description:
      "Read how AI Tool Nest handles visitor information, cookies, and privacy.",
    keywords: "privacy policy, ai tool nest privacy",
    canonicalUrl: "https://aitoolnest.com/privacy-policy",
    noIndex: false,
    schemaType: "WebPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Privacy Policy | AI Tool Nest",
        url: "https://aitoolnest.com/privacy-policy",
      },
      null,
      2
    ),
  },
  {
    path: "/terms",
    label: "Terms & Conditions Page",
    title: "Terms & Conditions | AI Tool Nest",
    description:
      "Review the Terms & Conditions for using AI Tool Nest guides and tutorials.",
    keywords: "terms and conditions, ai tool nest terms",
    canonicalUrl: "https://aitoolnest.com/terms",
    noIndex: false,
    schemaType: "WebPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Terms & Conditions | AI Tool Nest",
        url: "https://aitoolnest.com/terms",
      },
      null,
      2
    ),
  },
];

const defaultGlobalSeo: GlobalSeoConfig = {
  siteName: "AI Tool Nest",
  titleTemplate: "%s | AI Tool Nest",
  defaultTitle: "AI Tool Nest | AI Tools, Guides, Comparisons & Workflows",
  defaultDescription:
    "Discover practical AI tools, step-by-step tutorials, honest comparisons, and smart automation workflows.",
  baseUrl: "https://aitoolnest.com",
  defaultOgImage: "",
  twitterHandle: "@aitoolnest",
  robotsDirective: "index, follow",
  gscCode: "",
  ga4Id: "",
};

function articleToHtml(a: BlogArticle): string {
  return a.sections
    .map((s) => {
      const ps = s.paragraphs.map((p) => `<p>${p}</p>`).join("\n");
      const ul = s.bullets?.length
        ? `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`
        : "";
      const tip = s.tip ? `<blockquote>${s.tip}</blockquote>` : "";
      return `<h2>${s.heading}</h2>\n${ps}\n${ul}\n${tip}`;
    })
    .join("\n\n");
}

function buildDefaultData(): CmsData {
  return {
    blogs: ALL_ARTICLES.map((a) => ({
      id: a.slug,
      title: a.title,
      category: a.category,
      categorySlug: a.categorySlug,
      image: a.thumbnailType,
      imageAlt: a.title,
      time: parseInt(a.readTime, 10) || 6,
      reads: a.reads,
      author: a.author,
      authorRole: a.authorRole,
      date: a.date,
      updatedDate: a.date,
      featured: Boolean(a.featured),
      stage: a.stage,
      thumbnailType: a.thumbnailType,
      tags: a.tags,
      intro: a.excerpt,
      tips: a.takeaways,
      bodyHtml: articleToHtml(a),
      sections: a.sections.map((s) => ({
        heading: s.heading,
        paragraphs: s.paragraphs.join("\n\n"),
        takeaway: s.tip || "",
        quote: "",
      })),
      seo: {
        seoTitle: `${a.title} | AI Tool Nest`,
        seoDescription: a.excerpt,
        seoKeywords: a.tags.join(", ").toLowerCase(),
        canonicalUrl: `https://aitoolnest.com/blog/${a.slug}`,
        ogTitle: a.title,
        ogDescription: a.excerpt,
        robots: "index, follow",
        noIndex: false,
        schemaType: "BlogPosting",
        schemaTypes: ["BlogPosting"],
      },
    })),
    categories: CATEGORIES.map((c) => ({
      label: c.label,
      nav: c.label,
      icon: c.icon,
      slug: c.slug,
      description: c.description,
      seoTitle: `${c.label} | AI Tool Nest`,
      seoDescription: c.description,
    })),
    pages: defaultPages,
    globalSeo: defaultGlobalSeo,
  };
}

export async function readCmsDataAsync(): Promise<CmsData> {
  try {
    const pool = getPool();
    await pool.query(
      "CREATE TABLE IF NOT EXISTS atn_cms_store (id VARCHAR(64) PRIMARY KEY, payload LONGTEXT NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)"
    );
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT payload FROM atn_cms_store WHERE id = 'main' LIMIT 1"
    );
    if (rows.length > 0 && rows[0].payload) {
      const parsed = JSON.parse(String(rows[0].payload)) as Partial<CmsData>;
      const defaults = buildDefaultData();
      return {
        blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
        categories: Array.isArray(parsed.categories)
          ? parsed.categories
          : defaults.categories,
        pages: Array.isArray(parsed.pages) ? parsed.pages : defaults.pages,
        globalSeo: parsed.globalSeo ?? defaults.globalSeo,
      };
    }

    const seed = readCmsData();
    await pool.query(
      "INSERT IGNORE INTO atn_cms_store (id, payload) VALUES ('main', ?)",
      [JSON.stringify(seed)]
    );
    writeCmsData(seed);
    return seed;
  } catch {
    return readCmsData();
  }
}

export async function writeCmsDataAsync(data: CmsData): Promise<boolean> {
  let dbSaved = false;
  try {
    const pool = getPool();
    await pool.query(
      "CREATE TABLE IF NOT EXISTS atn_cms_store (id VARCHAR(64) PRIMARY KEY, payload LONGTEXT NOT NULL, updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP)"
    );
    await pool.query(
      "INSERT INTO atn_cms_store (id, payload) VALUES ('main', ?) ON DUPLICATE KEY UPDATE payload = VALUES(payload)",
      [JSON.stringify(data)]
    );
    dbSaved = true;
  } catch {
    dbSaved = false;
  }
  const fileSaved = writeCmsData(data);
  return dbSaved || fileSaved;
}

export function readCmsData(): CmsData {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<CmsData>;
      const defaults = buildDefaultData();
      return {
        blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
        categories: Array.isArray(parsed.categories)
          ? parsed.categories
          : defaults.categories,
        pages: Array.isArray(parsed.pages) ? parsed.pages : defaults.pages,
        globalSeo: parsed.globalSeo ?? defaults.globalSeo,
      };
    }
  } catch {
    // Fall back to defaults
  }
  return buildDefaultData();
}

export function writeCmsData(data: CmsData): boolean {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch {
    return false;
  }
}

export async function getPageSeoAsync(
  pagePath: string
): Promise<PageSeoConfig | undefined> {
  const data = await readCmsDataAsync();
  return data.pages.find((p) => p.path === pagePath);
}

export function getPageSeo(pagePath: string): PageSeoConfig | undefined {
  const data = readCmsData();
  return data.pages.find((p) => p.path === pagePath);
}

export function buildBlogSchemas(blog: CmsBlog): Record<string, unknown>[] {
  const types = blog.seo?.schemaTypes?.length
    ? blog.seo.schemaTypes
    : [blog.seo?.schemaType || "BlogPosting"];

  const list: Record<string, unknown>[] = types.map((t) => {
    if (t === "BreadcrumbList") {
      return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://aitoolnest.com/",
          },
          { "@type": "ListItem", position: 2, name: blog.category },
          { "@type": "ListItem", position: 3, name: blog.title },
        ],
      };
    }
    if (t === "HowTo") {
      return {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: blog.seo?.seoTitle || blog.title,
        description: blog.seo?.seoDescription || blog.intro,
        step: blog.tips.map((tip, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          text: tip,
        })),
      };
    }
    return {
      "@context": "https://schema.org",
      "@type": t,
      headline: blog.seo?.seoTitle || blog.title,
      description: blog.seo?.seoDescription || blog.intro,
      keywords: blog.seo?.seoKeywords,
      author: { "@type": "Person", name: blog.author },
      datePublished: blog.date,
      dateModified: blog.updatedDate || blog.date,
      articleSection: blog.category,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          blog.seo?.canonicalUrl || `https://aitoolnest.com/blog/${blog.id}`,
      },
    };
  });

  if (blog.seo?.customSchema?.trim()) {
    try {
      list.push(JSON.parse(blog.seo.customSchema) as Record<string, unknown>);
    } catch {
      // ignore invalid JSON
    }
  }
  for (const extra of blog.seo?.extraSchemas || []) {
    if (!extra.trim()) continue;
    try {
      list.push(JSON.parse(extra) as Record<string, unknown>);
    } catch {
      // ignore invalid JSON
    }
  }
  return list;
}
