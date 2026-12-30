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
    canonicalUrl: "https://aitoolsnest.com/",
    noIndex: false,
    schemaType: "WebSite",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "AI Tool Nest",
        url: "https://aitoolsnest.com",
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
    canonicalUrl: "https://aitoolsnest.com/about",
    noIndex: false,
    schemaType: "AboutPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: "About AI Tool Nest",
        url: "https://aitoolsnest.com/about",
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
    canonicalUrl: "https://aitoolsnest.com/contact",
    noIndex: false,
    schemaType: "ContactPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "ContactPage",
        name: "Contact AI Tool Nest",
        url: "https://aitoolsnest.com/contact",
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
    canonicalUrl: "https://aitoolsnest.com/privacy-policy",
    noIndex: false,
    schemaType: "WebPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Privacy Policy | AI Tool Nest",
        url: "https://aitoolsnest.com/privacy-policy",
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
    canonicalUrl: "https://aitoolsnest.com/terms",
    noIndex: false,
    schemaType: "WebPage",
    customSchema: JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        name: "Terms & Conditions | AI Tool Nest",
        url: "https://aitoolsnest.com/terms",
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
  baseUrl: "https://aitoolsnest.com",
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
        canonicalUrl: `https://aitoolsnest.com/blog/${a.categorySlug}/${a.slug}`,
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

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function forceHttpsUrls(text: string): string {
  return text
    .replace(/http:\/\/(www\.)?aitoolsnest\.com/gi, "https://aitoolsnest.com")
    .replace(
      /http:\/\/(?!(?:localhost|127\.0\.0\.1|www\.w3\.org)\b)/gi,
      "https://"
    );
}

function cleanWpHtml(raw: string): string {
  return forceHttpsUrls(
    raw
      .replace(/<!--\s*\/?wp:[^>]*-->/g, "")
      .replace(/\n{3,}/g, "\n\n")
      .trim()
  );
}

function stripTags(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));
}

function guessIcon(slug: string): string {
  if (slug.includes("model")) return "models";
  if (slug.includes("agent")) return "agents";
  if (slug.includes("workflow") || slug.includes("auto")) return "workflows";
  if (slug.includes("prompt")) return "prompts";
  if (slug.includes("cod") || slug.includes("dev")) return "coding";
  return "tools";
}

async function importFromWordPressTables(): Promise<CmsData | null> {
  const pool = getPool();
  const [tables] = await pool.query<RowDataPacket[]>("SHOW TABLES LIKE 'wp_posts'");
  if (!tables.length) return null;

  const [catRows] = await pool.query<RowDataPacket[]>(
    "SELECT t.term_id, t.name, t.slug, tt.description FROM wp_terms t JOIN wp_term_taxonomy tt ON t.term_id = tt.term_id WHERE tt.taxonomy = 'category' ORDER BY tt.count DESC"
  );

  const wpCategories: CmsCategory[] = catRows.map((c) => {
    const label = decodeHtmlEntities(String(c.name));
    const slug = String(c.slug);
    return {
      label,
      nav: label,
      icon: guessIcon(slug),
      slug,
      description:
        String(c.description || "") ||
        `Browse practical ${label.toLowerCase()} guides and ideas.`,
      seoTitle: `${label} | AI Tool Nest`,
      seoDescription: `Explore ${label.toLowerCase()} guides, tips, and inspiration.`,
    };
  });

  const [postRows] = await pool.query<RowDataPacket[]>(
    "SELECT p.ID, p.post_title, p.post_name, p.post_excerpt, p.post_content, p.post_date, p.post_modified, u.display_name AS author_name FROM wp_posts p LEFT JOIN wp_users u ON p.post_author = u.ID WHERE p.post_status = 'publish' AND p.post_type = 'post' ORDER BY p.post_date DESC"
  );

  const [relRows] = await pool.query<RowDataPacket[]>(
    "SELECT tr.object_id, t.name FROM wp_term_relationships tr JOIN wp_term_taxonomy tt ON tr.term_taxonomy_id = tt.term_taxonomy_id JOIN wp_terms t ON tt.term_id = t.term_id WHERE tt.taxonomy = 'category'"
  );
  const catByPost = new Map<number, string>();
  for (const r of relRows) {
    if (!catByPost.has(Number(r.object_id))) {
      catByPost.set(Number(r.object_id), decodeHtmlEntities(String(r.name)));
    }
  }

  const [metaRows] = await pool.query<RowDataPacket[]>(
    "SELECT post_id, meta_key, meta_value FROM wp_postmeta WHERE meta_key IN ('_thumbnail_id', 'rank_math_title', 'rank_math_description', 'rank_math_focus_keyword')"
  );
  const metaByPost = new Map<number, Record<string, string>>();
  const thumbIds = new Set<number>();
  for (const m of metaRows) {
    const pid = Number(m.post_id);
    const entry = metaByPost.get(pid) || {};
    entry[String(m.meta_key)] = String(m.meta_value || "");
    metaByPost.set(pid, entry);
    if (m.meta_key === "_thumbnail_id" && m.meta_value) {
      thumbIds.add(Number(m.meta_value));
    }
  }

  const thumbUrlById = new Map<number, string>();
  if (thumbIds.size > 0) {
    const ids = Array.from(thumbIds).join(",");
    const [attRows] = await pool.query<RowDataPacket[]>(
      `SELECT ID, guid FROM wp_posts WHERE ID IN (${ids})`
    );
    for (const a of attRows) {
      const url = String(a.guid || "").replace(/^http:\/\//i, "https://");
      if (url) thumbUrlById.set(Number(a.ID), url);
    }
  }

  const wpBlogs: CmsBlog[] = postRows.map((p, index) => {
    const pid = Number(p.ID);
    const title = decodeHtmlEntities(String(p.post_title));
    const slug = String(p.post_name || `post-${pid}`);
    const bodyHtml = cleanWpHtml(String(p.post_content || ""));
    const plain = stripTags(bodyHtml);
    const meta = metaByPost.get(pid) || {};
    const excerpt =
      decodeHtmlEntities(String(p.post_excerpt || "")) ||
      meta.rank_math_description ||
      `${plain.slice(0, 165).trim()}...`;
    const category = catByPost.get(pid) || wpCategories[0]?.label || "AI Tools";
    const thumbId = Number(meta._thumbnail_id || 0);
    const image = thumbUrlById.get(thumbId) || "directory";
    const words = plain ? plain.split(" ").length : 600;
    const time = Math.max(3, Math.round(words / 220));
    const date = new Date(String(p.post_date)).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const updatedDate = new Date(
      String(p.post_modified || p.post_date)
    ).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    return {
      id: slug,
      title,
      category,
      categorySlug: slugify(category),
      image,
      imageAlt: title,
      time,
      reads: Math.max(1200, 5200 - index * 210),
      author: String(p.author_name || "AI Tool Nest"),
      authorRole: "Editorial Team",
      date,
      updatedDate,
      featured: index < 3,
      tags: [category],
      intro: excerpt,
      tips: [],
      bodyHtml,
      seo: {
        seoTitle: decodeHtmlEntities(
          meta.rank_math_title || `${title} | AI Tool Nest`
        ),
        seoDescription: decodeHtmlEntities(
          meta.rank_math_description || excerpt
        ),
        seoKeywords: meta.rank_math_focus_keyword || category.toLowerCase(),
        canonicalUrl: `https://aitoolsnest.com/blog/${slugify(category)}/${slug}`,
        ogTitle: decodeHtmlEntities(meta.rank_math_title || title),
        ogDescription: decodeHtmlEntities(
          meta.rank_math_description || excerpt
        ),
        ogImage: image.startsWith("http") ? image : undefined,
        robots: "index, follow",
        noIndex: false,
        schemaType: "BlogPosting",
        schemaTypes: ["BlogPosting"],
      },
    };
  });

  const defaults = buildDefaultData();
  return {
    blogs: wpBlogs.length > 0 ? wpBlogs : defaults.blogs,
    categories:
      wpCategories.length > 0 ? wpCategories : defaults.categories,
    pages: defaults.pages,
    globalSeo: defaults.globalSeo,
  };
}

function normalizeCmsHttps(data: CmsData): CmsData {
  return {
    ...data,
    blogs: data.blogs.map((b) => ({
      ...b,
      image: forceHttpsUrls(b.image || ""),
      bodyHtml: b.bodyHtml ? forceHttpsUrls(b.bodyHtml) : b.bodyHtml,
      ctaStrip: b.ctaStrip
        ? {
            ...b.ctaStrip,
            buttonLink: b.ctaStrip.buttonLink
              ? forceHttpsUrls(b.ctaStrip.buttonLink)
              : b.ctaStrip.buttonLink,
          }
        : b.ctaStrip,
      seo: b.seo
        ? {
            ...b.seo,
            canonicalUrl: b.seo.canonicalUrl
              ? forceHttpsUrls(b.seo.canonicalUrl)
              : b.seo.canonicalUrl,
            ogImage: b.seo.ogImage
              ? forceHttpsUrls(b.seo.ogImage)
              : b.seo.ogImage,
          }
        : b.seo,
    })),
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
      return normalizeCmsHttps({
        blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
        categories: Array.isArray(parsed.categories)
          ? parsed.categories
          : defaults.categories,
        pages: Array.isArray(parsed.pages) ? parsed.pages : defaults.pages,
        globalSeo: parsed.globalSeo ?? defaults.globalSeo,
      });
    }

    // Check if shr_cms_store already has data (non-destructive)
    try {
      const [shrRows] = await pool.query<RowDataPacket[]>(
        "SELECT payload FROM shr_cms_store WHERE id = 'main' LIMIT 1"
      );
      if (shrRows.length > 0 && shrRows[0].payload) {
        const parsed = JSON.parse(String(shrRows[0].payload)) as Partial<CmsData>;
        const defaults = buildDefaultData();
        const migrated: CmsData = {
          blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
          categories: Array.isArray(parsed.categories)
            ? parsed.categories
            : defaults.categories,
          pages: Array.isArray(parsed.pages) ? parsed.pages : defaults.pages,
          globalSeo: parsed.globalSeo ?? defaults.globalSeo,
        };
        await pool.query(
          "INSERT IGNORE INTO atn_cms_store (id, payload) VALUES ('main', ?)",
          [JSON.stringify(migrated)]
        );
        return migrated;
      }
    } catch {
      // shr_cms_store does not exist; continue to WordPress check
    }

    // First-time non-destructive seed: preserve existing WordPress blogs & categories if present!
    const imported = await importFromWordPressTables();
    const seed = imported ?? readCmsData();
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

export function resolveOgImageUrl(rawImage?: string): string {
  const val = (rawImage || "").trim();
  if (!val) return "https://aitoolsnest.com/ai-nest-logo.png";
  if (/^https?:\/\//i.test(val)) {
    return val
      .replace(/^http:\/\/(www\.)?aitoolsnest\.com/i, "https://aitoolsnest.com")
      .replace(/^https:\/\/www\.aitoolsnest\.com/i, "https://aitoolsnest.com");
  }
  if (val.startsWith("/")) {
    return `https://aitoolsnest.com${val}`;
  }
  return "https://aitoolsnest.com/ai-nest-logo.png";
}

export function buildBlogSchemas(blog: CmsBlog): Record<string, unknown>[] {
  const ogImageUrl = resolveOgImageUrl(blog.seo?.ogImage || blog.image);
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
            item: "https://aitoolsnest.com/",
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
      image: ogImageUrl,
      keywords: blog.seo?.seoKeywords,
      author: { "@type": "Person", name: blog.author },
      datePublished: blog.date,
      dateModified: blog.updatedDate || blog.date,
      articleSection: blog.category,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id":
          blog.seo?.canonicalUrl ||
          `https://aitoolsnest.com/blog/${
            blog.categorySlug || slugify(blog.category) || "ai-tools"
          }/${blog.id}`,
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

export function buildPageSchemas(
  page: PageSeoConfig | undefined
): Record<string, unknown>[] {
  if (!page) return [];
  const list: Record<string, unknown>[] = [];
  const parsedTypes = new Set<string>();

  if (page.customSchema?.trim()) {
    try {
      const parsed = JSON.parse(page.customSchema) as Record<string, unknown>;
      list.push(parsed);
      if (typeof parsed["@type"] === "string") {
        parsedTypes.add(parsed["@type"]);
      }
    } catch {
      // ignore invalid JSON
    }
  }

  const types = page.schemaTypes?.length
    ? page.schemaTypes
    : page.schemaType
      ? [page.schemaType]
      : [];

  for (const t of types) {
    if (!t || parsedTypes.has(t)) continue;
    if (t === "Organization") {
      list.push({
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "AI Tool Nest",
        url: "https://aitoolsnest.com",
        logo: "https://aitoolsnest.com/ai-nest-logo.png",
      });
    } else if (t === "BreadcrumbList") {
      list.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://aitoolsnest.com/",
          },
          ...(page.path !== "/"
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: page.label,
                  item: page.canonicalUrl || `https://aitoolsnest.com${page.path}`,
                },
              ]
            : []),
        ],
      });
    } else {
      list.push({
        "@context": "https://schema.org",
        "@type": t,
        name: page.title,
        description: page.description,
        url: page.canonicalUrl || `https://aitoolsnest.com${page.path}`,
      });
    }
  }

  for (const extra of page.extraSchemas || []) {
    if (!extra.trim()) continue;
    try {
      list.push(JSON.parse(extra) as Record<string, unknown>);
    } catch {
      // ignore invalid JSON
    }
  }

  return list;
}
