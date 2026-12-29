"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Check,
  Clock,
  Eye,
  Lightbulb,
  ListChecks,
  Share2,
  User,
} from "lucide-react";
import type { CmsBlog } from "@/lib/cms";
import { getBlogPath } from "@/lib/blogUrl";
import { CmsBlogThumbnail } from "./ArticleThumbnails";

interface BlogDetailClientProps {
  article: CmsBlog;
  relatedArticles: CmsBlog[];
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function BlogDetailClient({
  article,
  relatedArticles,
}: BlogDetailClientProps) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const catSlug = article.categorySlug || slugify(article.category);

  return (
    <main className="flex-1 bg-ivory">
      {/* Editorial Hero Header */}
      <section className="border-b border-rule bg-sand py-10 sm:py-12">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs text-muted mb-4">
              <Link
                href="/"
                className="inline-flex items-center gap-1 font-semibold text-forest hover:underline underline-offset-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to Home
              </Link>
              <span>/</span>
              <Link
                href={`/category/${catSlug}`}
                className="font-semibold uppercase tracking-wider text-bronze hover:underline"
              >
                {article.category}
              </Link>
              <span>·</span>
              <span>{article.time} min read</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.12]">
              {article.title}
            </h1>

            <p className="mt-4 text-base text-muted leading-relaxed max-w-3xl">
              {article.intro}
            </p>

            <div className="mt-6 pt-5 border-t border-rule flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-2 font-semibold text-charcoal">
                  <User className="w-3.5 h-3.5 text-forest" />
                  {article.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-bronze" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-bronze" />
                  {article.time} min read
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-bronze" />
                  {(article.reads || 0).toLocaleString()} reads
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSaved((s) => !s)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 border text-xs font-semibold transition-colors cursor-pointer ${
                    saved
                      ? "bg-[#F97316] border-[#F97316] text-white"
                      : "bg-white border-rule text-charcoal hover:border-[#F97316]"
                  }`}
                >
                  <Bookmark
                    className="w-3.5 h-3.5"
                    fill={saved ? "currentColor" : "none"}
                  />
                  {saved ? "Saved" : "Save"}
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-rule text-charcoal hover:border-forest text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-forest" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      Share
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sidebar */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Article Body */}
          <article className="lg:col-span-8 space-y-8">
            <div className="border border-rule bg-white overflow-hidden aspect-[1200/630] w-full">
              <CmsBlogThumbnail
                image={article.image}
                alt={article.imageAlt || article.title}
              />
            </div>

            {article.imageCaption && (
              <p className="text-xs text-muted -mt-5 italic">
                {article.imageCaption}
              </p>
            )}

            {/* Key Takeaways */}
            {article.tips && article.tips.length > 0 && (
              <div className="border border-rule bg-sand-deep p-6">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-bronze mb-3">
                  <ListChecks className="w-4 h-4" />
                  Key Takeaways
                </div>
                <ul className="space-y-2.5">
                  {article.tips.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-charcoal leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-forest shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Dynamic Rich HTML Body */}
            {article.bodyHtml && (
              <div
                className="space-y-4 text-[15.5px] leading-7 text-charcoal/90 [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-forest [&_h3]:mt-6 [&_h3]:font-display [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-forest [&_h4]:mt-4 [&_h4]:font-bold [&_h4]:text-forest [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2 [&_blockquote]:border-l-4 [&_blockquote]:border-bronze [&_blockquote]:bg-sand [&_blockquote]:p-4 [&_blockquote]:font-medium [&_a]:text-[#F97316] [&_a]:underline [&_img]:my-4 [&_img]:max-w-full [&_img]:border [&_img]:border-rule [&_table]:w-full [&_table]:border-collapse [&_th]:border [&_th]:border-rule [&_th]:bg-sand [&_th]:p-3 [&_th]:text-left [&_td]:border [&_td]:border-rule [&_td]:p-3"
                dangerouslySetInnerHTML={{ __html: article.bodyHtml }}
              />
            )}

            {/* Extra Sections if present without bodyHtml */}
            {!article.bodyHtml &&
              article.sections &&
              article.sections.map((section, idx) => (
                <section key={idx} className="space-y-4">
                  {section.heading && (
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                      {section.heading}
                    </h2>
                  )}
                  {section.paragraphs
                    .split("\n\n")
                    .filter(Boolean)
                    .map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[15.5px] text-charcoal/90 leading-7"
                      >
                        {p}
                      </p>
                    ))}
                  {section.takeaway && (
                    <div className="border-l-4 border-bronze bg-sand p-4 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
                      <p className="text-sm text-charcoal leading-relaxed font-medium">
                        {section.takeaway}
                      </p>
                    </div>
                  )}
                </section>
              ))}

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="pt-6 border-t border-rule flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-muted mr-1">
                  Tags:
                </span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-white border border-rule text-xs font-medium text-charcoal"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Bottom CTA Strip */}
            {article.ctaStrip?.title && (
              <div className="border border-rule bg-[#0F172A] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {article.ctaStrip.title}
                  </h3>
                  {article.ctaStrip.description && (
                    <p className="mt-1 text-sm text-gray-300">
                      {article.ctaStrip.description}
                    </p>
                  )}
                </div>
                <Link
                  href={article.ctaStrip.buttonLink || "/category/all"}
                  className="rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-5 py-2.5 text-sm font-semibold shrink-0 transition-colors"
                >
                  {article.ctaStrip.buttonText || "Explore All Guides"} →
                </Link>
              </div>
            )}
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">
            <div className="border border-rule bg-white p-5">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-rule">
                <h3 className="font-display text-base font-bold text-forest">
                  Related Guides
                </h3>
                <Link
                  href="/category/all"
                  className="text-xs font-semibold text-forest hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="divide-y divide-rule">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={getBlogPath(rel)}
                    className="block py-3 first:pt-0 last:pb-0 group"
                  >
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-bronze">
                      {rel.category}
                    </span>
                    <h4 className="mt-1 font-display text-sm font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {rel.title}
                    </h4>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-muted">
                      <span>
                        {rel.date} · {rel.time} min read
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-forest" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
