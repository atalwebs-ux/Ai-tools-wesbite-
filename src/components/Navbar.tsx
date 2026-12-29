"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Search, X, ArrowRight } from "lucide-react";
import { ALL_ARTICLES, CATEGORIES } from "@/data/blogData";
import type { CmsBlog, CmsCategory } from "@/lib/cms";
import { getBlogPath } from "@/lib/blogUrl";

export function BrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="AI Tool Nest home"
      className={`inline-flex min-h-11 shrink-0 items-center gap-2.5 ${
        dark ? "text-ivory" : "text-forest"
      }`}
    >
      <span
        className={`grid size-10 place-items-center overflow-hidden sm:size-11 rounded-xl ${
          dark ? "bg-white/95 p-0.5" : "bg-white p-0.5 shadow-sm ring-1 ring-black/5"
        }`}
      >
        <img
          src="/ai-nest-logo.png"
          alt="AI Tool Nest Logo"
          className="h-full w-full object-contain"
        />
      </span>
      <span className="font-display text-[19px] font-bold leading-none tracking-[-0.03em] sm:text-[23px]">
        AI Tool <span className="text-[#F97316]">Nest</span>
        <span className="text-[15px] text-[#F97316]">.</span>
      </span>
    </Link>
  );
}

interface NavbarProps {
  categories?: CmsCategory[];
  blogs?: CmsBlog[];
}

export function Navbar({ categories, blogs }: NavbarProps) {
  const pathname = usePathname() || "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const isHome = pathname === "/";
  const isCategories =
    pathname.startsWith("/category") || pathname.startsWith("/blog");
  const isAbout = pathname === "/about";
  const isContact = pathname === "/contact";
  const isPrivacy = pathname === "/privacy-policy";
  const isTerms = pathname === "/terms";

  const navLinkClass = (active: boolean) =>
    `inline-flex min-h-11 items-center whitespace-nowrap text-sm transition-colors hover:underline hover:underline-offset-4 ${
      active
        ? "font-semibold text-[#F97316] underline underline-offset-4"
        : "font-medium text-charcoal hover:text-forest"
    }`;
  const [liveCategories, setLiveCategories] = useState<
    { label: string; slug: string }[]
  >(
    categories?.map((c) => ({ label: c.label, slug: c.slug })) ||
      CATEGORIES.map((c) => ({ label: c.label, slug: c.slug }))
  );
  const [liveBlogs, setLiveBlogs] = useState<
    { id: string; title: string; intro: string; category: string }[]
  >(
    blogs?.map((b) => ({
      id: b.id,
      title: b.title,
      intro: b.intro,
      category: b.category,
    })) ||
      ALL_ARTICLES.map((a) => ({
        id: a.slug,
        title: a.title,
        intro: a.excerpt,
        category: a.category,
      }))
  );

  useEffect(() => {
    if (categories) {
      setLiveCategories(
        categories.map((c) => ({ label: c.label, slug: c.slug }))
      );
    }
    if (blogs) {
      setLiveBlogs(
        blogs.map((b) => ({
          id: b.id,
          title: b.title,
          intro: b.intro,
          category: b.category,
        }))
      );
    }
  }, [categories, blogs]);

  useEffect(() => {
    if (categories && blogs) return;
    let active = true;
    fetch("/api/admin/cms", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((cms) => {
        if (!active || !cms) return;
        if (Array.isArray(cms.categories) && cms.categories.length > 0) {
          setLiveCategories(cms.categories);
        }
        if (Array.isArray(cms.blogs) && cms.blogs.length > 0) {
          setLiveBlogs(cms.blogs);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [categories, blogs]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return liveBlogs.slice(0, 6);
    return liveBlogs
      .filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.intro.toLowerCase().includes(q) ||
          a.category.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, liveBlogs]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-rule bg-ivory/95 backdrop-blur-md">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 flex min-h-[77px] items-center justify-between gap-2 sm:gap-4 xl:gap-7">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden min-[1160px]:flex items-center gap-4 xl:gap-6"
          >
            <Link href="/" className={navLinkClass(isHome)}>
              Home
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCatOpen(true)}
              onMouseLeave={() => setCatOpen(false)}
            >
              <button
                type="button"
                aria-expanded={catOpen}
                aria-haspopup="true"
                onClick={() => setCatOpen((prev) => !prev)}
                className={`${navLinkClass(isCategories)} gap-1 cursor-pointer`}
              >
                Categories
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    catOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {catOpen && (
                <div className="absolute left-0 top-full pt-1 w-60 z-50">
                  <div className="border border-rule bg-white shadow-lg py-2 max-h-80 overflow-y-auto">
                    {liveCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        onClick={() => setCatOpen(false)}
                        className={`block px-4 py-2.5 text-sm transition-colors ${
                          pathname === `/category/${cat.slug}`
                            ? "bg-sand font-semibold text-[#F97316]"
                            : "font-medium text-charcoal hover:bg-sand hover:text-forest"
                        }`}
                      >
                        {cat.label}
                      </Link>
                    ))}
                    <div className="my-1 border-t border-rule" />
                    <Link
                      href="/category/all"
                      onClick={() => setCatOpen(false)}
                      className={`block px-4 py-2.5 text-sm transition-colors ${
                        pathname === "/category/all"
                          ? "bg-sand font-semibold text-[#F97316]"
                          : "font-semibold text-forest hover:bg-sand"
                      }`}
                    >
                      All Articles
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className={navLinkClass(isAbout)}>
              About
            </Link>
            <Link href="/contact" className={navLinkClass(isContact)}>
              Contact
            </Link>
            <Link href="/privacy-policy" className={navLinkClass(isPrivacy)}>
              Privacy Policy
            </Link>
            <Link href="/terms" className={navLinkClass(isTerms)}>
              Terms &amp; Conditions
            </Link>
          </nav>

          {/* Right Controls: Search + Mobile Menu */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search articles"
              className="flex min-h-11 min-w-11 items-center justify-center gap-2 text-sm font-semibold text-forest hover:bg-white min-[1160px]:pl-3 min-[1160px]:border-l min-[1160px]:border-rule cursor-pointer"
            >
              <Search className="w-5 h-5 shrink-0" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="grid size-11 place-items-center text-forest hover:bg-white min-[1160px]:hidden cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="min-[1160px]:hidden border-t border-rule bg-ivory px-5 py-4 space-y-1 text-sm">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 ${
                isHome ? "font-semibold text-[#F97316]" : "font-medium text-charcoal hover:text-forest"
              }`}
            >
              Home
            </Link>
            <Link
              href="/category/all"
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 ${
                isCategories ? "font-semibold text-[#F97316]" : "font-medium text-charcoal hover:text-forest"
              }`}
            >
              Categories (All Articles)
            </Link>
            <div className="pl-3 space-y-1 border-l border-rule ml-1">
              {liveCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className={`block py-1.5 text-xs ${
                    pathname === `/category/${cat.slug}`
                      ? "font-semibold text-[#F97316]"
                      : "text-muted hover:text-forest"
                  }`}
                >
                  {cat.label}
                </Link>
              ))}
            </div>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 ${
                isAbout ? "font-semibold text-[#F97316]" : "font-medium text-charcoal hover:text-forest"
              }`}
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 ${
                isContact ? "font-semibold text-[#F97316]" : "font-medium text-charcoal hover:text-forest"
              }`}
            >
              Contact
            </Link>
            <Link
              href="/privacy-policy"
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 ${
                isPrivacy ? "font-semibold text-[#F97316]" : "font-medium text-charcoal hover:text-forest"
              }`}
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              onClick={() => setMobileOpen(false)}
              className={`block py-2.5 ${
                isTerms ? "font-semibold text-[#F97316]" : "font-medium text-charcoal hover:text-forest"
              }`}
            >
              Terms &amp; Conditions
            </Link>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-ivory border border-rule shadow-2xl p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-rule pb-3 mb-4">
              <div className="flex items-center gap-2.5 flex-1">
                <Search className="w-4.5 h-4.5 text-forest shrink-0" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search AI tools, prompts, guides..."
                  className="w-full bg-transparent text-sm text-charcoal placeholder:text-muted focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="p-1.5 text-muted hover:text-charcoal cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto">
              {searchResults.length === 0 ? (
                <p className="text-sm text-muted py-6 text-center">
                  No articles matched &ldquo;{query}&rdquo;.
                </p>
              ) : (
                searchResults.map((article) => (
                  <Link
                    key={article.id}
                    href={getBlogPath(article)}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between gap-3 p-3 bg-white border border-rule hover:border-forest transition-colors group"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                        {article.category}
                      </span>
                      <h4 className="font-display text-sm font-bold text-charcoal group-hover:text-forest">
                        {article.title}
                      </h4>
                    </div>
                    <ArrowRight className="w-4 h-4 text-forest shrink-0" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
