import type { Metadata } from "next";
import { MapPin, Clock } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ContactFormClient } from "@/components/ContactFormClient";
import { buildPageSchemas, readCmsDataAsync } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/contact");
  return {
    title: seo?.title || "Contact Us | AI Tool Nest",
    description:
      seo?.description ||
      "Reach out to AI Tool Nest for tool submissions, editorial inquiries, or workflow suggestions.",
    keywords: seo?.keywords,
    robots: seo?.noIndex ? { index: false, follow: false } : undefined,
    alternates: { canonical: seo?.canonicalUrl || "/contact" },
  };
}

export default async function ContactPage() {
  const cms = await readCmsDataAsync();
  const seo = cms.pages.find((p) => p.path === "/contact");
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
              Contact Us
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-forest">
              We&apos;d Love to Hear From You
            </h1>
            <p className="mt-2 text-sm text-muted max-w-2xl">
              Have a question, want to submit an AI tool for review, or pitch a
              practical guest guide? Reach out below.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-6">
            <div className="border border-rule bg-white p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-forest">
                Editorial &amp; Support
              </h2>
              <div className="space-y-3 text-sm text-charcoal">
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-bronze shrink-0" />
                  <span>Mon–Fri: 9:00am – 6:00pm EST</span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-bronze shrink-0 mt-0.5" />
                  <span>Editorial Remote Team · United States</span>
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 border border-rule bg-white p-6 sm:p-8">
            <ContactFormClient />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
