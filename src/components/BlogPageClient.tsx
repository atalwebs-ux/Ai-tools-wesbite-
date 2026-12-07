"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  Eye,
  Mail,
  Sparkles,
} from "lucide-react";
import {
  ARTICLES,
  CATEGORIES,
  FEATURED_ARTICLE,
  RECENT_POSTS,
  BlogArticle,
} from "@/data/blogData";
import {
  ArticleCardThumbnail,
  FeaturedThumbnail,
  RecentPostThumb,
} from "./ArticleThumbnails";

export function BlogPageClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Topics");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredArticles = useMemo(() => {
    let list: BlogArticle[] = ARTICLES;
    if (showSavedOnly) {
      list = list.filter((a) => savedIds.includes(a.id));
    } else if (selectedCategory !== "All Topics") {
      list = list.filter((a) => a.category === selectedCategory);
    }
    return list;
  }, [selectedCategory, showSavedOnly, savedIds]);

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF5EC] via-[#FFF9F4] to-white pt-10 pb-12 sm:pt-12 sm:pb-14 border-b border-orange-100/50">
        {/* Subtle decorative background radial glow */}
        <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[340px] rounded-full bg-orange-200/25 blur-3xl" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 text-center">
          {/* Top Breadcrumb / Stats Pill */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-orange-100 shadow-xs text-[11.5px] text-gray-600 mb-6">
            <a
              href="#top"
              className="inline-flex items-center gap-1 font-semibold text-gray-800 hover:text-[#F97316]"
            >
              <ArrowLeft className="w-3 h-3" />
              Blog Home
            </a>
            <span className="text-gray-300">|</span>
            <span className="font-semibold text-orange-600">215 Articles</span>
            <span className="text-gray-300">|</span>
            <span>Updated Dec 5, 2026</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.14]">
            <span className="text-[#F97316]">AI Tools Blog:</span> Reviews,
            <br />
            Comparisons, Guides &amp; Insights
          </h1>

          {/* Subtitle */}
          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-[15.5px] text-gray-600 leading-relaxed">
            Read practical articles on how AI tools, new releases, comparisons,
            workflows and real use cases. Find the content you need before trying
            a tool or changing the way you work.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
            {CATEGORIES.map((cat) => {
              const isActive = !showSavedOnly && selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setShowSavedOnly(false);
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                    isActive
                      ? "bg-orange-500 text-white border-orange-500 shadow-xs"
                      : "bg-white text-gray-700 border-gray-200 hover:border-orange-300 hover:text-orange-600"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setShowSavedOnly((prev) => !prev)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                showSavedOnly
                  ? "bg-orange-500 text-white border-orange-500 shadow-xs"
                  : "bg-white text-gray-700 border-gray-200 hover:border-orange-300 hover:text-orange-600"
              }`}
            >
              <Bookmark className="w-3 h-3" />
              Saved Tools ({savedIds.length})
            </button>
          </div>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contribute"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-white border border-gray-200 text-gray-800 text-xs sm:text-[13px] font-semibold shadow-xs hover:border-gray-300 hover:bg-gray-50 transition-colors"
            >
              Submit a Tool
              <ChevronDown className="w-3.5 h-3.5 text-gray-500" />
            </a>
            <a
              href="#contribute"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-[13px] font-semibold shadow-sm transition-colors"
            >
              Submit an Article
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Browse Articles Anchor */}
          <div className="mt-5">
            <a
              href="#articles"
              className="inline-flex items-center gap-1 text-xs font-medium text-gray-500 hover:text-[#F97316] transition-colors"
            >
              Browse articles
              <ArrowDown className="w-3 h-3" />
            </a>
          </div>
        </div>
      </section>

      {/* Editor's Pick & Latest Reads */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 tracking-tight">
            Editor&apos;s pick &amp; latest reads
          </h2>
          <p className="text-xs sm:text-[13px] text-gray-500">
            Curated deep dives, plus the newest posts in the feed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Card (Left) */}
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden shadow-md border border-indigo-950/20 group flex flex-col">
            <FeaturedThumbnail />

            {/* Bottom Overlay */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D0821] via-[#0D0821]/92 to-transparent px-6 sm:px-8 pt-12 pb-6 text-white">
              <h3 className="text-base sm:text-lg font-bold leading-snug">
                7 Gemini Prompts to Restore Old Photos (with Before and After
                Samples)
              </h3>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-gray-300">
                  <div>
                    <span className="text-gray-400 block text-[10px]">
                      Written by:
                    </span>
                    <span className="font-semibold text-white">
                      AI Tool Nest
                    </span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">
                      Published:
                    </span>
                    <span className="font-semibold text-white">Dec 5, 2026</span>
                  </div>
                  <div>
                    <span className="text-gray-400 block text-[10px]">
                      Read Time:
                    </span>
                    <span className="font-semibold text-white">7 min read</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-white text-gray-900 text-xs font-semibold shadow-xs inline-flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500" />
                    7 min read
                  </span>
                  <Link
                    href={`/blog/${FEATURED_ARTICLE.slug}`}
                    className="px-4 py-1.5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white text-xs font-semibold shadow-sm inline-flex items-center gap-1 transition-colors"
                  >
                    Read Article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* More from the blog (Right) */}
          <div className="lg:col-span-5 rounded-2xl border border-gray-200/90 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-100">
              <h3 className="text-sm font-bold text-gray-900">
                More from the blog
              </h3>
              <span className="text-[11px] font-medium text-gray-400">
                Most recent
              </span>
            </div>

            <div className="space-y-3.5 flex-1 flex flex-col justify-between">
              {RECENT_POSTS.map((post) => (
                <Link
                  key={post.id}
                  href={`/blog/${post.slug}`}
                  className="flex items-center gap-3.5 group rounded-xl p-1.5 -mx-1.5 hover:bg-orange-50/50 transition-colors"
                >
                  <RecentPostThumb variant={post.thumbVariant} />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-[13px] font-bold text-gray-800 group-hover:text-[#F97316] leading-snug line-clamp-2 transition-colors">
                      {post.title}
                    </h4>
                    <p className="mt-1 text-[11px] text-gray-400">
                      {post.date} • {post.readTime}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More Practical AI Articles Grid */}
      <section
        id="articles"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14"
      >
        <div className="text-center mb-10">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#F97316]">
            Explore All Articles
          </p>
          <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-gray-900 tracking-tight">
            More practical AI articles
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-gray-500">
            Explore all our guides, tutorials, and tool comparisons in one
            place.
          </p>
        </div>

        {filteredArticles.length === 0 ? (
          <div className="text-center py-14 rounded-2xl border border-dashed border-gray-200 bg-gray-50/60">
            <p className="text-sm font-medium text-gray-600">
              No saved articles yet. Click the bookmark icon on any article to
              save it.
            </p>
            <button
              type="button"
              onClick={() => {
                setShowSavedOnly(false);
                setSelectedCategory("All Topics");
              }}
              className="mt-3 px-4 py-2 rounded-lg bg-[#F97316] text-white text-xs font-semibold cursor-pointer"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article) => {
              const isSaved = savedIds.includes(article.id);
              return (
                <article
                  key={article.id}
                  className="rounded-2xl border border-gray-200/90 bg-white overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group"
                >
                  {/* Thumbnail */}
                  <Link
                    href={`/blog/${article.slug}`}
                    className="relative h-48 w-full overflow-hidden border-b border-gray-100 block"
                  >
                    <ArticleCardThumbnail type={article.thumbnailType} />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[10px] font-semibold text-gray-700 shadow-xs border border-gray-100">
                      {article.readTime}
                    </span>
                  </Link>

                  {/* Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <Link href={`/blog/${article.slug}`}>
                        <h3 className="text-[15.5px] font-bold text-gray-900 leading-snug group-hover:text-[#F97316] transition-colors line-clamp-2">
                          {article.title}
                        </h3>
                      </Link>
                      <p className="mt-2 text-[12.5px] text-gray-500 leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-[11px] text-gray-500 pb-3 border-b border-gray-100">
                        <div>
                          <span className="block text-[10px] text-gray-400">
                            Written by
                          </span>
                          <span className="font-semibold text-gray-700">
                            {article.author}
                          </span>
                        </div>
                        <span className="text-gray-400 font-medium">
                          {article.date}
                        </span>
                      </div>

                      <div className="pt-3 flex items-center justify-between">
                        <div className="flex items-center gap-2.5 text-[11px] text-gray-400">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            {article.views} views
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleSave(article.id)}
                            aria-label="Save article"
                            className={`p-1 rounded-md border transition-colors cursor-pointer ${
                              isSaved
                                ? "border-orange-300 bg-orange-50 text-orange-600"
                                : "border-gray-200 text-gray-400 hover:text-orange-500 hover:border-orange-200"
                            }`}
                          >
                            <Bookmark
                              className="w-3 h-3"
                              fill={isSaved ? "currentColor" : "none"}
                            />
                          </button>
                        </div>

                        <Link
                          href={`/blog/${article.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] hover:text-[#EA580C]"
                        >
                          Read more
                          <ArrowRight className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* More Articles + Pagination */}
        <div className="mt-10 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => (p < 24 ? p + 1 : 1))}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-[13px] font-semibold shadow-sm transition-colors cursor-pointer"
          >
            More articles
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <p className="mt-2 text-[11px] text-gray-400">
            Showing {filteredArticles.length} of 215 articles
          </p>

          {/* Pagination */}
          <div className="mt-5 flex items-center gap-1.5 text-xs">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:bg-gray-50 inline-flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3 h-3" />
              Previous
            </button>
            {[1, 2].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 rounded-lg font-semibold transition-colors cursor-pointer ${
                  currentPage === page
                    ? "bg-[#F97316] text-white shadow-xs"
                    : "border border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            ))}
            <span className="px-2 text-gray-400">...</span>
            <button
              type="button"
              onClick={() => setCurrentPage(24)}
              className={`w-8 h-8 rounded-lg font-semibold transition-colors cursor-pointer ${
                currentPage === 24
                  ? "bg-[#F97316] text-white shadow-xs"
                  : "border border-gray-200 text-gray-700 hover:bg-gray-50"
              }`}
            >
              24
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(24, p + 1))}
              className="px-3 py-1.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 inline-flex items-center gap-1 cursor-pointer"
            >
              Next
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
          <p className="mt-2 text-[11px] text-gray-400">
            Page {currentPage} of 24
          </p>
        </div>
      </section>

      {/* Contribute CTA Banner */}
      <section id="contribute" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="rounded-2xl border border-orange-100 bg-gradient-to-r from-[#FFF9F4] via-[#FFFBF7] to-[#FFF6EE] px-6 sm:px-10 py-7 sm:py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[10.5px] font-bold uppercase tracking-widest text-[#F97316]">
              Contribute to the Blog
            </p>
            <h3 className="mt-1 text-lg sm:text-xl font-extrabold text-gray-900">
              Have a useful AI topic you want to write about?
            </h3>
            <p className="mt-1.5 text-xs sm:text-[13px] text-gray-600 leading-relaxed">
              Share your practical insights, tool reviews, or tutorials with our
              growing community of AI builders, founders, and everyday users.
            </p>
          </div>

          <div className="flex flex-col items-start md:items-center shrink-0">
            <a
              href="mailto:info@aitoolnest.com?subject=Article%20Submission"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white text-xs sm:text-[13px] font-semibold shadow-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              Read the Guidelines
            </a>
            <span className="mt-1.5 text-[10.5px] text-gray-400">
              Takes less than 2 minutes to submit
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}
