import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogDetailClient } from "@/components/BlogDetailClient";
import {
  buildBlogSchemas,
  readCmsDataAsync,
  resolveOgImageUrl,
  slugify,
} from "@/lib/cms";

export const dynamic = "force-dynamic";

interface BlogCategoryPostPageProps {
  params: Promise<{ category: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogCategoryPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cms = await readCmsDataAsync();
  const article = cms.blogs.find((b) => b.id === slug);

  if (!article) {
    return {
      title: "Article Not Found | AI Tool Nest",
    };
  }

  const catSlug = article.categorySlug || slugify(article.category) || "ai-tools";
  const canonical =
    article.seo?.canonicalUrl ||
    `https://aitoolsnest.com/blog/${catSlug}/${article.id}`;
  const ogTitle =
    article.seo?.ogTitle || article.seo?.seoTitle || article.title;
  const ogDescription =
    article.seo?.ogDescription || article.seo?.seoDescription || article.intro;
  const ogImage = resolveOgImageUrl(article.seo?.ogImage || article.image);

  return {
    title: article.seo?.seoTitle || `${article.title} | AI Tool Nest`,
    description: article.seo?.seoDescription || article.intro,
    keywords: article.seo?.seoKeywords,
    alternates: { canonical },
    robots: article.seo?.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: "article",
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: "AI Tool Nest",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: article.imageAlt || article.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
    },
  };
}

export default async function BlogCategoryPostPage({
  params,
}: BlogCategoryPostPageProps) {
  const { category, slug } = await params;
  const cms = await readCmsDataAsync();
  const article = cms.blogs.find((b) => b.id === slug);

  if (!article) {
    notFound();
  }

  const actualCatSlug =
    article.categorySlug || slugify(article.category) || "ai-tools";
  if (category !== actualCatSlug) {
    permanentRedirect(`/blog/${actualCatSlug}/${article.id}`);
  }

  const relatedArticles = cms.blogs
    .filter((a) => a.id !== article.id)
    .slice(0, 3);
  const schemas = buildBlogSchemas(article);

  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Navbar categories={cms.categories} blogs={cms.blogs} />
      <BlogDetailClient article={article} relatedArticles={relatedArticles} />
      <Footer />
    </div>
  );
}
