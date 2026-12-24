import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleCardThumbnail } from "@/components/ArticleThumbnails";
import {
  CATEGORIES,
  getArticlesByCategory,
  getCategoryBySlug,
} from "@/data/blogData";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return [{ slug: "all" }, ...CATEGORIES.map((c) => ({ slug: c.slug }))];
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  if (slug === "all") {
    return {
      title: "All AI Tool Guides & Articles | AI Tool Nest",
      description:
        "Browse all AI tool reviews, tutorials, comparisons, and workflow guides.",
    };
  }
  const cat = getCategoryBySlug(slug);
  if (!cat) {
    return { title: "Category Not Found | AI Tool Nest" };
  }
  return {
    title: `${cat.label} | AI Tool Nest`,
    description: cat.description,
  };
}

async function CategoryContent({ params }: CategoryPageProps) {
  const { slug } = await params;
  const isAll = slug === "all";
  const category = isAll ? null : getCategoryBySlug(slug);

  if (!isAll && !category) {
    notFound();
  }

  const articles = getArticlesByCategory(slug);

  return (
    <main className="flex-1">
      <section className="border-b border-rule bg-sand py-12">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:underline mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Home
          </Link>
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
            Category Archive
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-forest">
            {isAll ? "All AI Tool Guides & Articles" : category?.label}
          </h1>
          <p className="mt-2 text-sm text-muted max-w-2xl">
            {isAll
              ? "Explore all our practical guides, reviews, prompt tutorials, and AI workflow comparisons in one place."
              : category?.description}
          </p>

          {/* Category filter bar */}
          <div className="mt-6 flex flex-wrap gap-2">
            <Link
              href="/category/all"
              className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                isAll
                  ? "bg-[#F97316] border-[#F97316] text-white"
                  : "bg-white border-rule text-charcoal hover:border-[#F97316]"
              }`}
            >
              All Articles
            </Link>
            {CATEGORIES.map((c) => (
              <Link
                key={c.slug}
                href={`/category/${c.slug}`}
                className={`px-3.5 py-1.5 text-xs font-semibold border transition-colors ${
                  slug === c.slug
                    ? "bg-[#F97316] border-[#F97316] text-white"
                    : "bg-white border-rule text-charcoal hover:border-[#F97316]"
                }`}
              >
                {c.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="aspect-[1200/630] w-full overflow-hidden border-b border-rule block"
              >
                <ArticleCardThumbnail type={article.thumbnailType} />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={`/blog/${article.slug}`}>
                    <h2 className="mt-1.5 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h2>
                  </Link>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between text-xs text-muted">
                  <span>
                    {article.date} · {article.readTime}
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
                    className="font-semibold text-forest inline-flex items-center gap-1 hover:underline"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12">
            <div className="animate-pulse space-y-6">
              <div className="h-10 w-1/2 bg-sand rounded" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="aspect-[1200/630] bg-sand rounded" />
                <div className="aspect-[1200/630] bg-sand rounded" />
                <div className="aspect-[1200/630] bg-sand rounded" />
              </div>
            </div>
          </main>
        }
      >
        <CategoryContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
