"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Cpu,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import type { CmsBlog, CmsCategory } from "@/lib/cms";
import { getBlogPath } from "@/lib/blogUrl";
import {
  CmsBlogThumbnail,
  EditorialHeroIllustration,
} from "./ArticleThumbnails";

function CategoryIcon({ icon }: { icon: string }) {
  switch (icon) {
    case "models":
      return <Cpu className="w-5 h-5" />;
    case "agents":
      return <Bot className="w-5 h-5" />;
    case "workflows":
      return <Workflow className="w-5 h-5" />;
    case "prompts":
      return <Sparkles className="w-5 h-5" />;
    case "coding":
      return <Code2 className="w-5 h-5" />;
    default:
      return <Wrench className="w-5 h-5" />;
  }
}

interface BlogPageClientProps {
  blogs: CmsBlog[];
  categories: CmsCategory[];
}

export function BlogPageClient({ blogs, categories }: BlogPageClientProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const usedIds = new Set<string>();
  const takeUnique = (pool: CmsBlog[], count: number): CmsBlog[] => {
    const picked: CmsBlog[] = [];
    for (const item of pool) {
      if (picked.length >= count) break;
      if (!item?.id || usedIds.has(item.id)) continue;
      usedIds.add(item.id);
      picked.push(item);
    }
    return picked;
  };

  const featuredList = blogs.filter((b) => b.featured);
  const featuredCards = takeUnique([...featuredList, ...blogs], 3);
  const latestCards = takeUnique(blogs, 6);
  const stageCards = takeUnique(blogs, 3);
  const stageLabels = ["Plan", "Build", "Scale"] as const;
  const discoverCards = takeUnique(blogs, 4);
  const tutorialCards = takeUnique(blogs, 4);
  const popularCards = takeUnique(
    [...blogs].sort((a, b) => (b.reads || 0) - (a.reads || 0)),
    5
  );

  const teamGroups = categories
    .map((cat) => {
      const matching = blogs.filter(
        (b) =>
          b.category.toLowerCase() === cat.label.toLowerCase() ||
          b.categorySlug === cat.slug
      );
      let groupArticles = takeUnique(matching, 2);
      if (groupArticles.length === 0) {
        groupArticles = takeUnique(blogs, 1);
      }
      if (groupArticles.length === 0) return null;
      const leadArticle = groupArticles[0];
      return {
        name: cat.label,
        slug: cat.slug,
        image: leadArticle.image || "directory",
        imageAlt: leadArticle.imageAlt || cat.label,
        articles: groupArticles,
      };
    })
    .filter((g): g is NonNullable<typeof g> => g !== null);

  return (
    <main id="main" className="flex-1">
      {/* FOLD 1: Hero Banner */}
      <section className="bg-gradient-to-b from-[#FFF5EC] via-[#FFF9F4] to-white pt-6 sm:pt-10 pb-10 border-b border-orange-100/60">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              The AI Edit
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-gray-900 leading-[1.08] tracking-[-0.02em]">
              <span className="text-[#F97316]">Smart AI Tools</span> for Every
              Workflow
            </h1>
            <p className="text-base text-gray-600 leading-relaxed max-w-xl">
              Discover practical AI tools, step-by-step guides, and honest
              comparisons to make your work faster, simpler, and more effective.
              Explore smarter solutions, including tips for choosing the best AI
              image generator.
            </p>
            <div className="pt-1">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-colors"
              >
                Explore AI Ideas
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EditorialHeroIllustration />
          </div>
        </div>
      </section>

      {/* FOLD 2: Popular Categories (Auto-Sliding Marquee) */}
      <section
        id="categories"
        className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 scroll-mt-6 py-14 sm:py-16"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
            Find your next workflow
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-forest">
            Popular Categories
          </h2>
        </div>

        <div className="relative overflow-hidden py-1">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 z-10 bg-gradient-to-r from-ivory to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 z-10 bg-gradient-to-l from-ivory to-transparent" />

          <div className="flex w-max gap-4 animate-cat-marquee">
            {[...categories, ...categories].map((cat, idx) => (
              <Link
                key={`${cat.slug}-${idx}`}
                href={`/category/${cat.slug}`}
                className="group w-[180px] sm:w-[200px] shrink-0 rounded-xl border border-gray-200 bg-white p-5 flex flex-col items-center text-center hover:border-orange-400 hover:shadow-sm transition-all"
              >
                <span className="w-11 h-11 rounded-full bg-orange-50 text-[#F97316] flex items-center justify-center group-hover:bg-[#F97316] group-hover:text-white transition-colors">
                  <CategoryIcon icon={cat.icon} />
                </span>
                <span className="mt-3 font-display text-sm font-bold text-gray-900 group-hover:text-[#F97316] leading-snug">
                  {cat.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FOLD 3: Featured Articles */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 border-b border-rule pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Featured Articles
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
              Featured AI Tool Ideas
            </h2>
          </div>
          <Link
            href="/category/all"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4"
          >
            Browse All Guides
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredCards.map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={getBlogPath(article)}
                className="aspect-[1200/630] w-full overflow-hidden border-b border-rule block"
              >
                <CmsBlogThumbnail
                  image={article.image}
                  alt={article.imageAlt || article.title}
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={getBlogPath(article)}>
                    <h3 className="mt-2 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                    {article.intro}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between text-xs text-muted">
                  <span>
                    By {article.author} · {article.date}
                  </span>
                  <Link
                    href={getBlogPath(article)}
                    className="font-semibold text-forest inline-flex items-center gap-1 hover:underline"
                  >
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOLD 4: Fresh from the blog (Latest Articles 3x2) */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 scroll-mt-6 pb-14 sm:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8 border-b border-rule pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Fresh from the blog
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
              Latest Articles
            </h2>
          </div>
          <Link
            href="/category/all"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4"
          >
            View All Articles
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestCards.map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={getBlogPath(article)}
                className="aspect-[1200/630] w-full overflow-hidden border-b border-rule block"
              >
                <CmsBlogThumbnail
                  image={article.image}
                  alt={article.imageAlt || article.title}
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={getBlogPath(article)}>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                    {article.intro}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-rule text-xs text-muted">
                  {article.date} · {article.time} min read
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOLD 5: Plan · Build · Scale (Sand Band) */}
      <section className="border-t border-rule bg-sand py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                Plan · Build · Scale
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
                AI Tools for Smarter Workflow Implementation
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Discover the best AI tools, practical workflows, budget-friendly
                tool stacks, and step-by-step system architectures to help your
                team work smarter, build faster, and scale more efficiently.
              </p>
            </div>
            <Link
              href="/category/all"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4 shrink-0"
            >
              Explore AI Ideas
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stageCards.map((article, idx) => (
              <article
                key={article.id}
                className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
              >
                <Link
                  href={getBlogPath(article)}
                  className="aspect-[1200/630] w-full overflow-hidden border-b border-rule block"
                >
                  <CmsBlogThumbnail
                    image={article.image}
                    alt={article.imageAlt || article.title}
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                      {article.category} · {article.stage || stageLabels[idx]}
                    </span>
                    <Link href={getBlogPath(article)}>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                      {article.intro}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between text-xs text-muted">
                    <span>
                      By {article.author} · {article.date}
                    </span>
                    <Link
                      href={getBlogPath(article)}
                      className="font-semibold text-forest inline-flex items-center gap-1 hover:underline"
                    >
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOLD 6: Discover · Create · Innovate */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 scroll-mt-6 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Discover · Create · Innovate
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
              Best AI Image Generator Ideas for Smarter Workflows
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Explore practical free AI tools, creative workflows, automation
              ideas, and step-by-step guides to simplify everyday tasks, boost
              productivity, and make your work more effective.
            </p>
          </div>
          <Link
            href="/category/all"
            className="inline-flex items-center gap-2 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white px-5 py-2.5 text-sm font-semibold shadow-sm transition-colors shrink-0 w-fit"
          >
            Explore AI Ideas
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {discoverCards.map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={getBlogPath(article)}
                className="aspect-[1200/630] w-full overflow-hidden border-b border-rule block"
              >
                <CmsBlogThumbnail
                  image={article.image}
                  alt={article.imageAlt || article.title}
                />
              </Link>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={getBlogPath(article)}>
                    <h3 className="mt-1 font-display text-base font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-2">
                    {article.intro}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between text-[11px] text-muted">
                  <span>{article.date}</span>
                  <Link
                    href={getBlogPath(article)}
                    className="font-semibold text-forest hover:underline"
                  >
                    Read
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* FOLD 7: Learn · Explore · Create (Sand Band) */}
      <section className="border-y border-rule bg-sand py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                Learn · Explore · Create
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
                Best AI Image Generator Tutorials for Every Creator
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Explore practical Best AI tools, step-by-step tutorials, tested
                prompt libraries, and hands-on benchmarks to discover smarter
                ways to create, experiment, and improve your workflow.
              </p>
            </div>
            <Link
              href="/category/all"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4 shrink-0"
            >
              More Tutorials
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {tutorialCards.map((article) => (
              <article
                key={article.id}
                className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
              >
                <Link
                  href={getBlogPath(article)}
                  className="aspect-[1200/630] w-full overflow-hidden border-b border-rule block"
                >
                  <CmsBlogThumbnail
                    image={article.image}
                    alt={article.imageAlt || article.title}
                  />
                </Link>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-bronze">
                      {article.category}
                    </span>
                    <Link href={getBlogPath(article)}>
                      <h3 className="mt-1 font-display text-base font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-2">
                      {article.intro}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-rule">
                    <Link
                      href={getBlogPath(article)}
                      className="text-xs font-semibold text-forest inline-flex items-center gap-1 hover:underline"
                    >
                      Read Guide <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FOLD 8: Use-Case & Team Inspiration */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Use Cases &amp; Teams
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
              AI Guides To Inspire Each Team
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Discover curated toolkits, role-specific workflows, and tested
              guides tailored to how your team actually works.
            </p>
          </div>
          <Link
            href="/category/all"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4 shrink-0"
          >
            More Guides
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {teamGroups.map((group) => (
            <div
              key={group.slug}
              className="border border-rule bg-white flex flex-col"
            >
              <div className="aspect-[1200/630] w-full overflow-hidden border-b border-rule">
                <CmsBlogThumbnail image={group.image} alt={group.imageAlt} />
              </div>
              <Link
                href={`/category/${group.slug}`}
                className="bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between hover:bg-[#F97316] transition-colors"
              >
                <span className="font-display text-base font-bold">
                  {group.name}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="p-4 space-y-3 flex-1">
                {group.articles.map((art) => (
                  <Link
                    key={art.id}
                    href={getBlogPath(art)}
                    className="block text-xs font-medium text-charcoal hover:text-forest hover:underline leading-snug border-b border-rule/60 last:border-b-0 pb-2.5 last:pb-0"
                  >
                    {art.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOLD 9: Why Choose AI Tool Nest + Most Popular Guides */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 pb-14 sm:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Why Choose AI Tool Nest */}
          <div className="lg:col-span-6 bg-sand-deep border border-rule p-6 sm:p-9 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Why Choose AI Tool Nest?
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-forest leading-snug">
              Discover AI Tools That Make Work Easier
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Whether you&apos;re exploring your first AI assistant or building
              advanced workflows, we share practical insights to help you find
              the best AI tools for your needs. From free AI tools and AI
              productivity tools to AI tools for business, our guides make it
              easier to choose the right solutions.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                "Clear and beginner-friendly guides covering the latest AI tools.",
                "Practical workflow ideas using smart AI Writing Tools to improve productivity.",
                "Independent comparisons and hands-on insights to help you find the right solutions.",
                "Creative resources for every budget, including guides to choosing the best AI image generator.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-charcoal font-medium"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-[#F97316] text-white flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Popular Articles 01-05 */}
          <div className="lg:col-span-6 border-t border-rule pt-7 lg:border-t-0 lg:pt-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              Popular Articles
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest mb-6">
              Most Popular AI Guides
            </h2>

            <div className="divide-y divide-rule border-y border-rule">
              {popularCards.map((article, idx) => (
                <Link
                  key={article.id}
                  href={getBlogPath(article)}
                  className="py-4 flex items-start gap-4 group hover:bg-sand/50 px-2 -mx-2 transition-colors"
                >
                  <span className="font-display text-2xl font-bold text-bronze/75 leading-none w-9 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {article.category} · {(article.reads || 0).toLocaleString()} reads
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-charcoal group-hover:text-forest leading-snug">
                      {article.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOLD 10: Newsletter Banner */}
      <section className="bg-[#0F172A] py-12 text-white sm:py-14">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
              The AI Edit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
              Get Updated And Ahead Of The Curve With New AI Discoveries
            </h2>
            <p className="text-sm text-gray-300 max-w-xl leading-relaxed">
              Enjoy weekly updates highlighting helpful AI tool reviews,
              effective prompt workflows, and step-by-step tutorials to help you
              work smarter and inspired.
            </p>
          </div>

          <div className="lg:col-span-5">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="flex-1 h-11 rounded-lg px-4 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 rounded-lg px-6 bg-[#F97316] hover:bg-[#EA580C] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-xs text-gray-400">
              {subscribed
                ? "Preview submitted! No emails are stored or sent."
                : "Preview only. No emails are stored or sent."}
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
