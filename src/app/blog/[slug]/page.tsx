import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogDetailClient } from "@/components/BlogDetailClient";
import { ALL_ARTICLES, ARTICLES, getArticleBySlug } from "@/data/blogData";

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

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />
      <BlogDetailClient article={article} relatedArticles={relatedArticles} />
      <Footer />
    </div>
  );
}
