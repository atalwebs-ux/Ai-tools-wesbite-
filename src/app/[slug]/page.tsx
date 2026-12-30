import { notFound, permanentRedirect } from "next/navigation";
import { readCmsDataAsync, slugify } from "@/lib/cms";

export const dynamic = "force-dynamic";

interface RootSlugRedirectPageProps {
  params: Promise<{ slug: string }>;
}

export default async function RootSlugRedirectPage({
  params,
}: RootSlugRedirectPageProps) {
  const { slug } = await params;
  const normalizedSlug = slug.trim().toLowerCase();
  const cms = await readCmsDataAsync();

  const article = cms.blogs.find(
    (b) => b.id.toLowerCase() === normalizedSlug
  );
  if (article) {
    const catSlug =
      article.categorySlug || slugify(article.category) || "ai-tools";
    permanentRedirect(`/blog/${catSlug}/${article.id}`);
  }

  const category = cms.categories.find(
    (c) => c.slug.toLowerCase() === normalizedSlug
  );
  if (category) {
    permanentRedirect(`/category/${category.slug}`);
  }

  notFound();
}
