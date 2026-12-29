import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { buildPageSchemas, readCmsDataAsync } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/terms");
  return {
    title: seo?.title || "Terms & Conditions | AI Tool Nest",
    description:
      seo?.description ||
      "Terms and Conditions for using AI Tool Nest (aitoolsnest.com).",
    keywords: seo?.keywords,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical: seo?.canonicalUrl || "/terms" },
  };
}

export default async function TermsPage() {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/terms");
  const schemas = buildPageSchemas(seo);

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

      <main className="flex-1">
        <section className="border-b border-rule bg-sand py-12">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Legal
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-forest">
              Terms &amp; Conditions
            </h1>
            <p className="mt-2 text-xs text-muted">
              Last updated: December 2026
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[900px] px-5 sm:px-8 py-12 space-y-6 text-[15px] text-charcoal/90 leading-7">
          <p>
            By accessing <strong>AI Tool Nest</strong> (aitoolsnest.com), you
            agree to comply with these Terms and Conditions.
          </p>
          <h2 className="font-display text-2xl font-bold text-forest pt-2">
            1. Editorial Content
          </h2>
          <p>
            All articles, benchmarks, and tutorials on AI Tool Nest are provided
            for informational and educational purposes. AI tools, pricing, and
            model capabilities evolve rapidly; always verify critical
            specifications with the respective vendor.
          </p>
          <h2 className="font-display text-2xl font-bold text-forest pt-2">
            2. Intellectual Property
          </h2>
          <p>
            Original text, diagrams, and branding published on AI Tool Nest
            belong to aitoolsnest.com and may not be republished in bulk without
            prior written permission.
          </p>
          <h2 className="font-display text-2xl font-bold text-forest pt-2">
            3. External Links
          </h2>
          <p>
            Our guides link to third-party AI tools and documentation. We are
            not responsible for the content or privacy practices of external
            websites.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
