import React from "react";
import { BlogArticle } from "@/data/blogData";

const VALID_THUMB_TYPES = new Set<string>([
  "featured-gemini",
  "directory",
  "multi-agent",
  "surveillance",
  "devops",
  "scraping",
  "rag-fail",
  "prompt-context-harness",
  "rag-alternatives",
  "eval-driven",
]);

export function CmsBlogThumbnail({
  image,
  alt,
}: {
  image: string;
  alt: string;
}) {
  if (
    image &&
    (image.startsWith("http") ||
      image.startsWith("/") ||
      image.startsWith("data:"))
  ) {
    return (
      <img
        src={image}
        alt={alt}
        width={1200}
        height={630}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    );
  }
  const type = VALID_THUMB_TYPES.has(image)
    ? (image as BlogArticle["thumbnailType"])
    : "directory";
  return <ArticleCardThumbnail type={type} />;
}

export function EditorialHeroIllustration() {
  return (
    <div className="relative w-full h-[320px] sm:h-[400px] lg:h-[440px] rounded-2xl bg-gradient-to-br from-[#FFF1E6] via-[#FFE8D6] to-[#F5F3FF] overflow-hidden border border-orange-200/70">
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, #fed7aa 1px, transparent 1px), linear-gradient(to bottom, #fed7aa 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Ambient glows */}
      <div className="absolute -top-12 -right-12 w-72 h-72 rounded-full bg-orange-300/35 blur-3xl" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-indigo-300/25 blur-2xl" />

      {/* Center Editorial Workspace Card */}
      <div className="relative z-10 h-full flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-[420px] rounded-xl bg-white/95 border border-orange-100 shadow-xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#F97316]">
              AI Tool Nest · Workspace
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              2026 Edition
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-lg border border-orange-100 bg-[#FFF8F2] p-3">
              <p className="text-[10px] uppercase tracking-wider text-gray-500">
                Tools
              </p>
              <p className="mt-1 font-display text-xl font-bold text-gray-900">
                120+
              </p>
            </div>
            <div className="rounded-lg border border-orange-100 bg-[#FFF8F2] p-3">
              <p className="text-[10px] uppercase tracking-wider text-gray-500">
                Guides
              </p>
              <p className="mt-1 font-display text-xl font-bold text-gray-900">
                45+
              </p>
            </div>
            <div className="rounded-lg border border-orange-100 bg-[#FFF8F2] p-3">
              <p className="text-[10px] uppercase tracking-wider text-gray-500">
                Prompts
              </p>
              <p className="mt-1 font-display text-xl font-bold text-[#F97316]">
                200+
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs text-gray-800 font-medium">
              <span>Multi-Agent Workflow Benchmark</span>
              <span className="text-[#F97316] font-bold">98%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-orange-100 overflow-hidden">
              <div className="h-full w-[92%] rounded-full bg-[#F97316]" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom-left Badge */}
      <div className="absolute bottom-4 left-4 z-20 inline-flex items-center gap-2 rounded-full bg-[#0F172A] text-white px-3.5 py-2 text-xs font-medium shadow-md">
        <span className="w-1.5 h-1.5 rounded-full bg-[#F97316]" />
        The AI Workflow Edit
      </div>
    </div>
  );
}

export function FeaturedThumbnail() {
  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#1A103C] via-[#2B1754] to-[#120B2B] overflow-hidden select-none flex items-center justify-between px-5 py-4 gap-4">
      <div className="flex flex-col items-start max-w-[55%]">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[11px] font-bold text-indigo-700">
            G
          </span>
          <span className="text-white/95 font-semibold text-xs">
            Google Gemini
          </span>
        </div>
        <h3 className="text-white font-extrabold text-lg leading-tight tracking-tight">
          7 Prompts to{" "}
          <span className="text-[#FACC15]">Restore Old Photos</span>
        </h3>
        <p className="mt-1.5 text-[10px] font-medium text-amber-200/90">
          Real Examples, Tested Results
        </p>
      </div>

      <div className="flex items-center gap-2">
        <div className="w-14 h-20 rounded bg-[#5C544D] border border-white/30 flex items-end p-1">
          <span className="text-[8px] text-white/80">Before</span>
        </div>
        <span className="text-amber-300 font-bold text-xs">→</span>
        <div className="w-14 h-20 rounded bg-slate-500 border border-amber-300/80 flex items-end p-1">
          <span className="text-[8px] text-amber-200">Restored</span>
        </div>
      </div>
    </div>
  );
}

export function ArticleCardThumbnail({
  type,
}: {
  type: BlogArticle["thumbnailType"];
}) {
  switch (type) {
    case "featured-gemini":
      return <FeaturedThumbnail />;

    case "directory":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F0F7FF] via-[#E6F0FF] to-[#FFF4EB] p-4 flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1 max-w-[46%]">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wide">
              The Best AI Tool
            </span>
            <span className="text-sm font-extrabold text-slate-900 leading-tight">
              Directory to Submit Your AI Tool in 2026
            </span>
          </div>
          <div className="w-[46%] h-24 bg-white rounded border border-blue-100 shadow-sm p-2 grid grid-cols-2 gap-1.5">
            <div className="rounded bg-blue-50 border border-blue-100" />
            <div className="rounded bg-orange-50 border border-orange-100" />
            <div className="rounded bg-purple-50 border border-purple-100" />
            <div className="rounded bg-emerald-50 border border-emerald-100" />
          </div>
        </div>
      );

    case "multi-agent":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#EEF2FF] via-[#E0E7FF] to-[#F5F3FF] p-4 flex flex-col justify-between">
          <div className="text-center">
            <p className="text-xs font-extrabold text-slate-900">
              How <span className="text-indigo-600">Multi-Agent AI Systems</span>
            </p>
            <p className="text-[10px] font-semibold text-slate-600">
              Solve Complex Business Problems
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 my-auto">
            <div className="px-2 py-1 rounded bg-white border border-indigo-100 text-[9px] font-bold text-indigo-700">
              Planner
            </div>
            <div className="w-3 h-0.5 bg-indigo-300" />
            <div className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xs">
              AI
            </div>
            <div className="w-3 h-0.5 bg-indigo-300" />
            <div className="px-2 py-1 rounded bg-white border border-indigo-100 text-[9px] font-bold text-emerald-700">
              Executor
            </div>
          </div>
        </div>
      );

    case "surveillance":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] p-4 flex items-center justify-between">
          <div className="max-w-[58%]">
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded">
              2026 Guide
            </span>
            <h4 className="mt-2 text-sm font-extrabold text-slate-900 leading-tight">
              Best AI Video Surveillance Systems
            </h4>
          </div>
          <div className="w-20 h-20 rounded bg-slate-800 border border-slate-700 flex flex-col items-center justify-center text-sky-400">
            <div className="w-8 h-8 rounded-full border-2 border-sky-400/60 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-sky-400" />
            </div>
            <span className="mt-1 text-[8px] font-mono text-slate-300">
              LIVE AI
            </span>
          </div>
        </div>
      );

    case "devops":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#312E81] p-4 flex items-center justify-between text-white">
          <div className="max-w-[58%]">
            <span className="text-[10px] font-bold text-sky-400">
              AI Tool Nest
            </span>
            <h4 className="mt-1 text-sm font-extrabold leading-tight">
              5 AI DevOps Tools for{" "}
              <span className="text-sky-400">2027</span>
            </h4>
          </div>
          <div className="w-20 h-20 rounded bg-slate-900/90 border border-sky-500/30 p-2 flex flex-col justify-between">
            <div className="space-y-1">
              <div className="h-1.5 w-full rounded bg-sky-500/60" />
              <div className="h-1.5 w-3/4 rounded bg-indigo-400/60" />
              <div className="h-1.5 w-5/6 rounded bg-emerald-400/60" />
            </div>
            <span className="text-[8px] font-mono text-sky-300">CI/CD OK</span>
          </div>
        </div>
      );

    case "scraping":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] via-[#EFF6FF] to-[#EEF2FF] p-4 flex items-center justify-between">
          <div className="max-w-[56%]">
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
              I Tested <span className="text-blue-600">6 Web Scraping APIs</span>
            </h4>
            <p className="mt-1 text-[10px] text-slate-500 font-medium">
              Speed, Bypass &amp; Pricing
            </p>
          </div>
          <div className="w-20 h-20 rounded bg-white border border-blue-200 p-2 flex items-end gap-1.5">
            <div className="w-3 bg-blue-500 rounded-t h-12" />
            <div className="w-3 bg-indigo-400 rounded-t h-9" />
            <div className="w-3 bg-sky-400 rounded-t h-7" />
            <div className="w-3 bg-emerald-400 rounded-t h-10" />
          </div>
        </div>
      );

    case "rag-fail":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF5F5] via-[#FAF5FF] to-[#EFF6FF] p-4 flex items-center justify-between">
          <div className="max-w-[60%]">
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
              Why <span className="text-purple-700">RAG Pipelines</span> Fail
            </h4>
          </div>
          <div className="flex flex-col items-center gap-1">
            <div className="px-2 py-0.5 rounded bg-rose-100 text-[9px] font-bold text-rose-700">
              PDF
            </div>
            <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center font-extrabold text-xs">
              ?
            </div>
          </div>
        </div>
      );

    case "prompt-context-harness":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] p-4 flex flex-col justify-between">
          <p className="text-center text-xs font-extrabold text-slate-900 leading-snug">
            Prompt vs. Context vs. Harness Engineering
          </p>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded bg-blue-50 border border-blue-200 p-2 text-center text-[9px] font-bold text-slate-800">
              Prompt
            </div>
            <div className="rounded bg-purple-50 border border-purple-200 p-2 text-center text-[9px] font-bold text-slate-800">
              Context
            </div>
            <div className="rounded bg-emerald-50 border border-emerald-200 p-2 text-center text-[9px] font-bold text-slate-800">
              Harness
            </div>
          </div>
        </div>
      );

    case "rag-alternatives":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F5F3FF] via-[#EDE9FE] to-[#E0E7FF] p-4 flex flex-col justify-between">
          <div>
            <span className="text-[9px] font-bold uppercase tracking-wider text-purple-700">
              Alternatives to
            </span>
            <h4 className="text-xl font-black text-indigo-950 leading-none">
              RAG
            </h4>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="rounded bg-white/90 px-1.5 py-1 text-[8px] font-bold text-purple-800 text-center">
              Long Context
            </span>
            <span className="rounded bg-white/90 px-1.5 py-1 text-[8px] font-bold text-indigo-800 text-center">
              Fine-Tuning
            </span>
            <span className="rounded bg-white/90 px-1.5 py-1 text-[8px] font-bold text-blue-800 text-center">
              Agent Search
            </span>
          </div>
        </div>
      );

    case "eval-driven":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F0FDF4] via-[#ECFDF5] to-[#EFF6FF] p-4 flex items-center justify-between">
          <div className="max-w-[56%]">
            <span className="text-[10px] font-bold text-emerald-700">
              What Is
            </span>
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
              Eval-Driven Development?
            </h4>
          </div>
          <div className="w-20 h-20 rounded bg-white border border-emerald-200 p-2 flex flex-col justify-center gap-1 text-[9px] font-bold">
            <div className="text-emerald-700">✓ Dataset</div>
            <div className="text-blue-700">✓ Metrics</div>
            <div className="text-purple-700">✓ Iterate</div>
          </div>
        </div>
      );
  }
}
