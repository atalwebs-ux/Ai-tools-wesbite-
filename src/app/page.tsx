import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { BlogPageClient } from "@/components/BlogPageClient";
import { Footer } from "@/components/Footer";
import { buildPageSchemas, readCmsDataAsync } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/");
  return {
    title:
      seo?.title || "AI Tool Nest | AI Tools, Guides, Comparisons & Workflows",
    description:
      seo?.description ||
      "Discover practical AI tools, step-by-step tutorials, honest comparisons, and smart automation workflows for builders, teams, and creators.",
    keywords: seo?.keywords,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical: seo?.canonicalUrl || "/" },
  };
}

export default async function Home() {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/");
  const schemas = buildPageSchemas(seo);
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <div
        id="home"
        className="min-h-screen flex flex-col bg-ivory text-charcoal"
      >
        <Navbar categories={cms.categories} blogs={cms.blogs} />
        <BlogPageClient blogs={cms.blogs} categories={cms.categories} />
        <Footer />
      </div>
    </>
  );
}
