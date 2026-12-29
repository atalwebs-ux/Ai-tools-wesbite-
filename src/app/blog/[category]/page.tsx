import { notFound, permanentRedirect } from "next/navigation";
import { readCmsDataAsync, slugify } from "@/lib/cms";

export const dynamic = "force-dynamic";

interface LegacyBlogPostPageProps {
  params: Promise<{ category: string }>;
}

export default async function LegacyBlogPostPage({
  params,
}: LegacyBlogPostPageProps) {
  const { category: slug } = await params;
  const cms = await readCmsDataAsync();
  const article = cms.blogs.find((b) => b.id === slug);

  if (!article) {
    notFound();
  }

  const catSlug =
    article.categorySlug || slugify(article.category) || "ai-tools";
  permanentRedirect(`/blog/${catSlug}/${article.id}`);
}
