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
import { BlogArticle } from "@/data/blogData";
import { ArticleCardThumbnail } from "./ArticleThumbnails";

interface BlogDetailClientProps {
  article: BlogArticle;
  relatedArticles: BlogArticle[];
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
                href={`/category/${article.categorySlug}`}
                className="font-semibold uppercase tracking-wider text-bronze hover:underline"
              >
                {article.category}
              </Link>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-forest leading-[1.12]">
              {article.title}
            </h1>

            <p className="mt-4 text-base text-muted leading-relaxed max-w-3xl">
              {article.excerpt}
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
                  {article.readTime}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-bronze" />
                  {article.views} reads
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
              <ArticleCardThumbnail type={article.thumbnailType} />
            </div>

            {/* Key Takeaways */}
            <div className="border border-rule bg-sand-deep p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-bronze mb-3">
                <ListChecks className="w-4 h-4" />
                Key Takeaways
              </div>
              <ul className="space-y-2.5">
                {article.takeaways.map((item) => (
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

            {/* Sections */}
            <div className="space-y-8">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[15.5px] text-charcoal/90 leading-7"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 border border-rule bg-white px-4 py-3 text-sm text-charcoal leading-relaxed"
                        >
                          <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center text-[10px] font-bold shrink-0">
                            ✓
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.tip && (
                    <div className="border-l-4 border-bronze bg-sand p-4 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-bronze shrink-0 mt-0.5" />
                      <p className="text-sm text-charcoal leading-relaxed font-medium">
                        {section.tip}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Tags */}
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
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-8">
            {/* Table of Contents */}
            <div className="border border-rule bg-white p-5">
              <h3 className="font-display text-base font-bold text-forest pb-3 mb-3 border-b border-rule">
                In this article
              </h3>
              <ul className="space-y-2.5 text-sm">
                {article.sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-2.5 text-muted hover:text-forest transition-colors leading-snug"
                    >
                      <span className="font-display font-bold text-bronze">
                        0{idx + 1}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Related Reads */}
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
                    href={`/blog/${rel.slug}`}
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
                        {rel.date} · {rel.readTime}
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
