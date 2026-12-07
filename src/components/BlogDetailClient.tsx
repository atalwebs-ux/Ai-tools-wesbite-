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
  Mail,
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
    <main className="flex-1 bg-white">
      {/* Warm Peach/Cream Hero Header matching Homepage */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF5EC] via-[#FFF9F4] to-white pt-8 pb-10 sm:pt-10 sm:pb-12 border-b border-orange-100/60">
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-orange-200/20 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Pill */}
          <div className="inline-flex flex-wrap items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/95 border border-orange-100 shadow-xs text-[11.5px] text-gray-600 mb-5">
            <Link
              href="/"
              className="inline-flex items-center gap-1 font-semibold text-gray-800 hover:text-[#F97316] transition-colors"
            >
              <ArrowLeft className="w-3 h-3" />
              Back to Blog
            </Link>
            <span className="text-gray-300">|</span>
            <span className="font-semibold text-[#F97316]">
              {article.category}
            </span>
            <span className="text-gray-300">|</span>
            <span>{article.readTime}</span>
          </div>

          {/* Article Title */}
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-gray-900 leading-[1.18]">
            {article.title}
          </h1>

          {/* Excerpt */}
          <p className="mt-4 text-sm sm:text-base text-gray-600 leading-relaxed max-w-3xl">
            {article.excerpt}
          </p>

          {/* Meta + Action Bar */}
          <div className="mt-6 pt-5 border-t border-orange-100/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-600">
              <div className="inline-flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-[#F97316] to-[#6366F1] text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {article.author.charAt(0)}
                </span>
                <div>
                  <span className="font-semibold text-gray-900 block leading-tight">
                    {article.author}
                  </span>
                  <span className="text-[10.5px] text-gray-400">
                    {article.authorRole}
                  </span>
                </div>
              </div>

              <span className="inline-flex items-center gap-1.5 text-gray-500">
                <Calendar className="w-3.5 h-3.5 text-orange-500" />
                {article.date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-gray-500">
                <Clock className="w-3.5 h-3.5 text-orange-500" />
                {article.readTime}
              </span>
              <span className="inline-flex items-center gap-1.5 text-gray-500">
                <Eye className="w-3.5 h-3.5 text-orange-500" />
                {article.views} views
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSaved((s) => !s)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                  saved
                    ? "bg-orange-50 border-orange-300 text-[#EA580C]"
                    : "bg-white border-gray-200 text-gray-700 hover:border-orange-300 hover:text-[#F97316]"
                }`}
              >
                <Bookmark
                  className="w-3.5 h-3.5"
                  fill={saved ? "currentColor" : "none"}
                />
                {saved ? "Saved" : "Save Article"}
              </button>
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700 hover:border-orange-300 hover:text-[#F97316] text-xs font-semibold transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Copied!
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
      </section>

      {/* Main Content + Sidebar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Main Article Content */}
          <article className="lg:col-span-8 space-y-8">
            {/* Hero Visual Banner */}
            <div className="rounded-2xl overflow-hidden border border-gray-200/90 shadow-sm h-64 sm:h-80">
              <ArticleCardThumbnail type={article.thumbnailType} />
            </div>

            {/* Key Takeaways Callout */}
            <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-[#FFF9F4] to-[#FFFDFB] p-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F97316] mb-3">
                <ListChecks className="w-4 h-4" />
                Key Takeaways
              </div>
              <ul className="space-y-2.5">
                {article.takeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-gray-700 leading-relaxed"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F97316] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Article Sections */}
            <div className="space-y-8">
              {article.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
                    {section.heading}
                  </h2>

                  {section.paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      className="text-[15px] text-gray-700 leading-7"
                    >
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2.5 pt-1">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 px-4 py-3 text-[14px] text-gray-700 leading-relaxed"
                        >
                          <span className="mt-1 w-5 h-5 rounded-full bg-orange-100 text-[#EA580C] flex items-center justify-center text-[11px] font-bold shrink-0">
                            ✓
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.tip && (
                    <div className="rounded-xl border border-amber-200/80 bg-amber-50/70 px-5 py-4 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <p className="text-[13.5px] text-amber-950 leading-relaxed font-medium">
                        {section.tip}
                      </p>
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Tags */}
            <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-gray-500 mr-1">
                Tags:
              </span>
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-orange-50 text-[#EA580C] border border-orange-100 text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Author Box */}
            <div className="rounded-2xl border border-gray-200/90 bg-[#FAF9F7] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#F97316] to-[#6366F1] text-white flex items-center justify-center font-bold text-lg shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    Written by
                  </p>
                  <h3 className="text-base font-bold text-gray-900">
                    {article.author}
                  </h3>
                  <p className="text-xs text-gray-600 mt-0.5">
                    {article.authorRole} at AI Tool Nest — testing AI tools,
                    workflows, and real-world benchmarks.
                  </p>
                </div>
              </div>
              <Link
                href="/"
                className="px-4 py-2 rounded-lg bg-white border border-gray-200 text-xs font-semibold text-gray-800 hover:border-orange-300 hover:text-[#F97316] transition-colors shrink-0"
              >
                All Articles →
              </Link>
            </div>
          </article>

          {/* Right Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            {/* Table of Contents */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
              <h3 className="text-sm font-bold text-gray-900 pb-3 mb-3 border-b border-gray-100">
                In this article
              </h3>
              <ul className="space-y-2.5 text-[13px]">
                {article.sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex items-start gap-2 text-gray-600 hover:text-[#F97316] transition-colors leading-snug"
                    >
                      <span className="text-[11px] font-bold text-orange-500 mt-0.5">
                        0{index + 1}
                      </span>
                      <span>{section.heading}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter / Contribute CTA */}
            <div className="rounded-2xl border border-orange-100 bg-gradient-to-br from-[#FFF8F2] to-[#FFFDFB] p-5">
              <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#F97316]">
                AI Tool Nest Weekly
              </p>
              <h3 className="mt-1 text-base font-extrabold text-gray-900">
                Get practical AI guides in your inbox
              </h3>
              <p className="mt-1.5 text-xs text-gray-600 leading-relaxed">
                Join builders and founders reading our latest tool comparisons
                and workflows every week.
              </p>
              <a
                href="mailto:info@aitoolnest.com?subject=Newsletter%20Signup"
                className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold shadow-xs transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                Subscribe Free
              </a>
            </div>

            {/* Related Articles */}
            <div className="rounded-2xl border border-gray-200/90 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-900">
                  Related reads
                </h3>
                <Link
                  href="/"
                  className="text-[11px] font-semibold text-[#F97316] hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="block group rounded-xl p-2 -mx-2 hover:bg-orange-50/50 transition-colors"
                  >
                    <span className="text-[10px] font-bold text-[#F97316]">
                      {rel.category}
                    </span>
                    <h4 className="mt-0.5 text-[13px] font-bold text-gray-800 group-hover:text-[#F97316] leading-snug line-clamp-2 transition-colors">
                      {rel.title}
                    </h4>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-gray-400">
                      <span>
                        {rel.date} • {rel.readTime}
                      </span>
                      <ArrowRight className="w-3 h-3 text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity" />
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
