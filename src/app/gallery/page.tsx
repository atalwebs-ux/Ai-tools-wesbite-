import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArticleCardThumbnail } from "@/components/ArticleThumbnails";
import { ALL_ARTICLES } from "@/data/blogData";

export const metadata: Metadata = {
  title: "Gallery | AI Tool Nest",
  description:
    "Visual showcase of AI workflows, prompt engineering diagrams, and tool benchmarks.",
};

export default function GalleryPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <Navbar />

      <main className="flex-1">
        <section className="border-b border-rule bg-sand py-12">
          <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Visual Inspiration
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-forest">
              AI Workflow &amp; Tool Gallery
            </h1>
            <p className="mt-2 text-sm text-muted max-w-2xl">
              Explore visual breakdowns of our top AI tool guides, multi-agent
              architectures, and prompt restoration examples.
            </p>
          </div>
        </section>

        <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_ARTICLES.map((item) => (
              <Link
                key={item.id}
                href={`/blog/${item.slug}`}
                className="border border-rule bg-white group hover:border-forest transition-colors flex flex-col"
              >
                <div className="h-52 overflow-hidden border-b border-rule">
                  <ArticleCardThumbnail type={item.thumbnailType} />
                </div>
                <div className="p-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-bronze">
                      {item.category}
                    </span>
                    <h2 className="font-display text-base font-bold text-charcoal group-hover:text-forest line-clamp-1">
                      {item.title}
                    </h2>
                  </div>
                  <ArrowRight className="w-4 h-4 text-forest shrink-0" />
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
