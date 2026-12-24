import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogDetailClient } from "@/components/BlogDetailClient";
import { ALL_ARTICLES, getArticleBySlug } from "@/data/blogData";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALL_ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | AI Tool Nest",
    };
  }

  return {
    title: `${article.title} | AI Tool Nest`,
    description: article.excerpt,
  };
}

async function BlogPostContent({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = ALL_ARTICLES.filter(
    (a) => a.slug !== article.slug
  ).slice(0, 3);

  return (
    <BlogDetailClient article={article} relatedArticles={relatedArticles} />
  );
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />
      <Suspense
        fallback={
          <main className="flex-1 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12">
            <div className="animate-pulse space-y-6">
              <div className="h-8 w-2/3 bg-sand rounded" />
              <div className="aspect-[1200/630] w-full max-w-3xl bg-sand rounded" />
            </div>
          </main>
        }
      >
        <BlogPostContent params={params} />
      </Suspense>
      <Footer />
    </div>
  );
}
