"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ChevronDown, Layers, Menu, Search, X, ArrowRight } from "lucide-react";
import { ALL_ARTICLES, CATEGORIES } from "@/data/blogData";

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
        className={`grid size-9 place-items-center overflow-hidden sm:size-10 rounded-xl ${
          dark
            ? "bg-gradient-to-tr from-[#F97316] via-[#EC4899] to-[#6366F1] text-white"
            : "bg-gradient-to-tr from-[#F97316] via-[#EC4899] to-[#6366F1] text-white"
        }`}
      >
        <Layers className="w-5 h-5" />
      </span>
      <span className="font-display text-[19px] font-bold leading-none tracking-[-0.03em] sm:text-[23px]">
        AI Tool{" "}
        <span className="text-[#F97316]">Nest</span>
        <span className="text-[15px] text-[#F97316]">.</span>
      </span>
    </Link>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_ARTICLES.slice(0, 5);
    return ALL_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <>
      <header className="relative z-30 border-b border-rule bg-ivory">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 flex min-h-[77px] items-center justify-between gap-2 sm:gap-4 xl:gap-7">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden min-[1160px]:flex items-center gap-4 xl:gap-6"
          >
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-[#F97316] hover:underline hover:underline-offset-4"
            >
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
                className="inline-flex min-h-11 items-center gap-1 whitespace-nowrap text-sm font-medium text-charcoal hover:text-forest hover:underline hover:underline-offset-4 cursor-pointer"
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
                  <div className="border border-rule bg-white shadow-lg py-2">
                    {CATEGORIES.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        onClick={() => setCatOpen(false)}
                        className="block px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-sand hover:text-forest transition-colors"
                      >
                        {cat.label}
                      </Link>
                    ))}
                    <div className="my-1 border-t border-rule" />
                    <Link
                      href="/category/all"
                      onClick={() => setCatOpen(false)}
                      className="block px-4 py-2.5 text-sm font-semibold text-forest hover:bg-sand transition-colors"
                    >
                      All Articles
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-charcoal hover:text-forest hover:underline hover:underline-offset-4"
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-charcoal hover:text-forest hover:underline hover:underline-offset-4"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-charcoal hover:text-forest hover:underline hover:underline-offset-4"
            >
              Contact
            </Link>
            <Link
              href="/privacy-policy"
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-charcoal hover:text-forest hover:underline hover:underline-offset-4"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="inline-flex min-h-11 items-center whitespace-nowrap text-sm font-medium text-charcoal hover:text-forest hover:underline hover:underline-offset-4"
            >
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
              className="block py-2.5 font-semibold text-forest"
            >
              Home
            </Link>
            <Link
              href="/category/all"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-medium text-charcoal hover:text-forest"
            >
              Categories (All Articles)
            </Link>
            <div className="pl-3 space-y-1 border-l border-rule ml-1">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="block py-1.5 text-xs text-muted hover:text-forest"
                >
                  {cat.label}
                </Link>
              ))}
            </div>
            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-medium text-charcoal hover:text-forest"
            >
              Gallery
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-medium text-charcoal hover:text-forest"
            >
              About
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-medium text-charcoal hover:text-forest"
            >
              Contact
            </Link>
            <Link
              href="/privacy-policy"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-medium text-charcoal hover:text-forest"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 font-medium text-charcoal hover:text-forest"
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
                  placeholder="Search AI tools, prompts, RAG, DevOps guides..."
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
                    href={`/blog/${article.slug}`}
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
