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
import {
  ALL_ARTICLES,
  CATEGORIES,
  FEATURED_ARTICLES,
  LATEST_ARTICLES,
  POPULAR_ARTICLES,
  CategoryInfo,
} from "@/data/blogData";
import {
  ArticleCardThumbnail,
  EditorialHeroIllustration,
} from "./ArticleThumbnails";

function CategoryIcon({ icon }: { icon: CategoryInfo["icon"] }) {
  switch (icon) {
    case "tools":
      return <Wrench className="w-5 h-5" />;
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
  }
}

export function BlogPageClient() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  const planBuildScale = ALL_ARTICLES.filter((a) => a.stage).slice(0, 3);
  const agentCards = ALL_ARTICLES.slice(2, 6);
  const tutorialCards = ALL_ARTICLES.slice(0, 4);

  const teamGroups = [
    {
      name: "Founders",
      slug: "ai-tools",
      thumb: "directory" as const,
      articles: [ALL_ARTICLES[1], ALL_ARTICLES[2]],
    },
    {
      name: "Developers",
      slug: "ai-coding",
      thumb: "devops" as const,
      articles: [ALL_ARTICLES[4], ALL_ARTICLES[6]],
    },
    {
      name: "Marketers",
      slug: "workflows",
      thumb: "scraping" as const,
      articles: [ALL_ARTICLES[5], ALL_ARTICLES[0]],
    },
    {
      name: "Builders",
      slug: "ai-agents",
      thumb: "eval-driven" as const,
      articles: [ALL_ARTICLES[7], ALL_ARTICLES[9]],
    },
  ];

  return (
    <main id="main" className="flex-1">
      {/* FOLD 1: Hero Banner */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 pt-6 sm:pt-10 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              The AI Edit
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold text-forest leading-[1.08] tracking-[-0.02em]">
              Smart AI Tool Ideas for Every Workflow
            </h1>
            <p className="text-base text-muted leading-relaxed max-w-xl">
              Discover practical AI tool guides, step-by-step tutorials, and
              honest comparisons to make every part of your work faster, clearer,
              and more effective.
            </p>
            <div className="pt-1">
              <a
                href="#categories"
                className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-ivory px-6 py-3.5 text-sm font-semibold transition-colors"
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

      {/* FOLD 2: Popular Categories */}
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

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group border border-rule bg-white p-5 flex flex-col items-center text-center hover:border-forest transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-sand text-forest flex items-center justify-center group-hover:bg-forest group-hover:text-ivory transition-colors">
                <CategoryIcon icon={cat.icon} />
              </span>
              <span className="mt-3 font-display text-sm font-bold text-charcoal group-hover:text-forest leading-snug">
                {cat.label}
              </span>
            </Link>
          ))}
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
          {FEATURED_ARTICLES.slice(0, 3).map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="h-48 w-full overflow-hidden border-b border-rule block"
              >
                <ArticleCardThumbnail type={article.thumbnailType} />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={`/blog/${article.slug}`}>
                    <h3 className="mt-2 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-rule flex items-center justify-between text-xs text-muted">
                  <span>
                    By {article.author} · {article.date}
                  </span>
                  <Link
                    href={`/blog/${article.slug}`}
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
          {LATEST_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="h-44 w-full overflow-hidden border-b border-rule block"
              >
                <ArticleCardThumbnail type={article.thumbnailType} />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={`/blog/${article.slug}`}>
                    <h3 className="mt-1.5 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-rule text-xs text-muted">
                  {article.date} · {article.readTime}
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
                AI Tool &amp; Workflow Implementation Ideas
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Discover practical AI workflows, budget-friendly tool stacks,
                and step-by-step system architectures that help your team ship
                faster.
              </p>
            </div>
            <Link
              href="/category/workflows"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:underline underline-offset-4 shrink-0"
            >
              More Workflows
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {planBuildScale.map((article) => (
              <article
                key={article.id}
                className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
              >
                <Link
                  href={`/blog/${article.slug}`}
                  className="h-44 w-full overflow-hidden border-b border-rule block"
                >
                  <ArticleCardThumbnail type={article.thumbnailType} />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-bronze">
                      {article.category} · {article.stage}
                    </span>
                    <Link href={`/blog/${article.slug}`}>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between text-xs text-muted">
                    <span>
                      By {article.author} · {article.date}
                    </span>
                    <Link
                      href={`/blog/${article.slug}`}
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

      {/* FOLD 6: AI Agents & Automation */}
      <section className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 scroll-mt-6 py-14 sm:py-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
              AI Agents &amp; Technology
            </p>
            <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
              AI Tool Ideas to Make Your Work Smarter
            </h2>
            <p className="mt-2 text-sm text-muted leading-relaxed">
              Explore autonomous agents, evaluation harnesses, DevOps copilots,
              and reliable automation patterns built for real-world teams.
            </p>
          </div>
          <Link
            href="/category/ai-agents"
            className="inline-flex items-center gap-2 bg-forest hover:bg-forest-dark text-ivory px-5 py-2.5 text-sm font-semibold transition-colors shrink-0 w-fit"
          >
            Explore AI Agents
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {agentCards.map((article) => (
            <article
              key={article.id}
              className="border border-rule bg-white flex flex-col group hover:border-forest transition-colors"
            >
              <Link
                href={`/blog/${article.slug}`}
                className="h-36 w-full overflow-hidden border-b border-rule block"
              >
                <ArticleCardThumbnail type={article.thumbnailType} />
              </Link>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-bronze">
                    {article.category}
                  </span>
                  <Link href={`/blog/${article.slug}`}>
                    <h3 className="mt-1 font-display text-base font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                      {article.title}
                    </h3>
                  </Link>
                  <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-rule flex items-center justify-between text-[11px] text-muted">
                  <span>{article.date}</span>
                  <Link
                    href={`/blog/${article.slug}`}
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

      {/* FOLD 7: Tutorials & Prompt Guides (Sand Band) */}
      <section className="border-y border-rule bg-sand py-14 sm:py-16">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-bronze">
                Tutorials &amp; Prompt Engineering
              </p>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-forest">
                Practical AI Tutorials for Every Builder
              </h2>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Explore step-by-step tutorials, tested prompt libraries, and
                hands-on benchmarks with clear takeaways.
              </p>
            </div>
            <Link
              href="/category/prompt-engineering"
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
                  href={`/blog/${article.slug}`}
                  className="h-36 w-full overflow-hidden border-b border-rule block"
                >
                  <ArticleCardThumbnail type={article.thumbnailType} />
                </Link>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10.5px] font-semibold uppercase tracking-wider text-bronze">
                      {article.category}
                    </span>
                    <Link href={`/blog/${article.slug}`}>
                      <h3 className="mt-1 font-display text-base font-bold text-charcoal group-hover:text-forest leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                    </Link>
                    <p className="mt-1.5 text-xs text-muted leading-relaxed line-clamp-2">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-rule">
                    <Link
                      href={`/blog/${article.slug}`}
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
              key={group.name}
              className="border border-rule bg-white flex flex-col"
            >
              <div className="h-36 overflow-hidden border-b border-rule">
                <ArticleCardThumbnail type={group.thumb} />
              </div>
              <Link
                href={`/category/${group.slug}`}
                className="bg-forest text-ivory px-4 py-3 flex items-center justify-between hover:bg-forest-dark transition-colors"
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
                    href={`/blog/${art.slug}`}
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
              AI Adoption Made Clear and Attainable
            </h2>
            <p className="text-sm text-muted leading-relaxed">
              Whether you&apos;re exploring your first AI assistant or scaling
              production agent pipelines, we publish helpful, hands-on research
              to make every decision straightforward.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                "Clear information presented at an everyday level",
                "Practical AI workflow advice for real-world teams",
                "Comparisons that are independent and based on hands-on testing",
                "Creative ideas for any budget and technical skill level",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm text-charcoal font-medium"
                >
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-forest text-ivory flex items-center justify-center shrink-0">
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
              {POPULAR_ARTICLES.map((article, idx) => (
                <Link
                  key={article.id}
                  href={`/blog/${article.slug}`}
                  className="py-4 flex items-start gap-4 group hover:bg-sand/50 px-2 -mx-2 transition-colors"
                >
                  <span className="font-display text-2xl font-bold text-bronze/75 leading-none w-9 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                      {article.category} · {article.views} reads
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
      <section className="bg-forest py-12 text-ivory sm:py-14">
        <div className="mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d5b392]">
              The AI Edit
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-ivory">
              Fresh Ideas, Delivered.
            </h2>
            <p className="text-sm text-ivory/80 max-w-xl leading-relaxed">
              Get a weekly dose of AI tool reviews, tested prompt workflows,
              and practical tutorials to make your work smarter.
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
                className="flex-1 h-11 px-4 bg-white text-charcoal text-sm placeholder:text-muted focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 px-6 bg-bronze hover:bg-[#734f32] text-ivory text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-xs text-ivory/65">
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
