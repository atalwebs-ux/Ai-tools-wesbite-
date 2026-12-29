import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { buildPageSchemas, readCmsDataAsync } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/privacy-policy");
  return {
    title: seo?.title || "Privacy Policy | AI Tool Nest",
    description:
      seo?.description || "Privacy Policy for AI Tool Nest (aitoolsnest.com).",
    keywords: seo?.keywords,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical: seo?.canonicalUrl || "/privacy-policy" },
  };
}

export default async function PrivacyPolicyPage() {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/privacy-policy");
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
              Privacy Policy
            </h1>
            <p className="mt-2 text-xs text-muted">
              Last updated: December 2026
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[900px] px-5 sm:px-8 py-12 space-y-6 text-[15px] text-charcoal/90 leading-7">
          <p>
            At <strong>AI Tool Nest</strong> (aitoolsnest.com), we respect your
            privacy and are committed to protecting any personal information you
            choose to share with us.
          </p>
          <h2 className="font-display text-2xl font-bold text-forest pt-2">
            1. Information We Collect
          </h2>
          <p>
            When you browse our articles, we do not require account registration.
            If you voluntarily subscribe to our newsletter or contact us via
            email, we use your email address solely to respond to your inquiry
            or deliver requested updates.
          </p>
          <h2 className="font-display text-2xl font-bold text-forest pt-2">
            2. Cookies &amp; Analytics
          </h2>
          <p>
            We may use privacy-respecting analytics to understand which AI tool
            guides are most helpful to readers. We never sell or rent your
            personal information to third parties.
          </p>
          <h2 className="font-display text-2xl font-bold text-forest pt-2">
            3. Contact
          </h2>
          <p>
            If you have questions about this Privacy Policy, please reach out
            via our{" "}
            <Link href="/contact" className="text-forest font-semibold underline">
              Contact page
            </Link>
            .
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
