import React from "react";
import { BlogArticle, RecentPost } from "@/data/blogData";

export function FeaturedThumbnail() {
  return (
    <div className="relative w-full h-full min-h-[340px] sm:min-h-[390px] bg-gradient-to-br from-[#1A103C] via-[#2B1754] to-[#120B2B] overflow-hidden select-none">
      {/* Ambient glow */}
      <div className="absolute -top-16 -left-16 w-72 h-72 rounded-full bg-purple-600/25 blur-3xl" />
      <div className="absolute bottom-8 right-12 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl" />

      {/* Content layout */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between h-full px-6 sm:px-9 pt-7 pb-28 gap-6">
        {/* Left text */}
        <div className="flex flex-col items-start max-w-[270px]">
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white text-[13px] font-bold text-indigo-700 shadow">
              G
            </span>
            <span className="text-white/95 font-semibold text-base tracking-tight">
              Google Gemini
            </span>
          </div>
          <h3 className="text-white font-extrabold text-3xl sm:text-[34px] leading-[1.08] tracking-tight">
            7 Prompts to{" "}
            <span className="text-[#FACC15]">
              Restore
              <br />
              Old Photos
            </span>
          </h3>
          <p className="mt-3 text-xs sm:text-sm font-medium text-amber-200/90 tracking-wide">
            Real Examples, Tested Results
          </p>
        </div>

        {/* Right before/after vintage portrait cards */}
        <div className="relative flex items-center gap-3 sm:gap-4">
          {/* Before photo */}
          <div className="relative w-32 sm:w-40 h-40 sm:h-48 rounded-xl bg-gradient-to-b from-[#6B635B] to-[#3E3933] border-2 border-white/30 shadow-xl overflow-hidden -rotate-3">
            <svg viewBox="0 0 120 150" className="w-full h-full opacity-90">
              <rect width="120" height="150" fill="#5C544D" />
              {/* Sepia noise / scratches */}
              <line x1="15" y1="0" x2="22" y2="150" stroke="#9A8F84" strokeWidth="0.7" opacity="0.5" />
              <line x1="88" y1="10" x2="82" y2="145" stroke="#D1C7BC" strokeWidth="0.6" opacity="0.4" />
              <path d="M10 35 Q 40 45 25 90" stroke="#332E29" strokeWidth="1" fill="none" opacity="0.5" />
              {/* Vintage portrait silhouette */}
              <ellipse cx="60" cy="54" rx="21" ry="26" fill="#9E9388" />
              <path d="M36 52 Q36 22 60 22 Q84 22 84 52 Q78 36 60 36 Q42 36 36 52Z" fill="#463F39" />
              <path d="M24 148 Q30 98 60 95 Q90 98 96 148Z" fill="#4B433D" />
              <circle cx="52" cy="52" r="2.2" fill="#3D3732" />
              <circle cx="68" cy="52" r="2.2" fill="#3D3732" />
              <path d="M55 66 Q60 69 65 66" stroke="#3D3732" strokeWidth="1.5" fill="none" />
            </svg>
            <span className="absolute bottom-1.5 left-2 text-[9px] uppercase tracking-wider bg-black/50 text-white/85 px-1.5 py-0.5 rounded">
              Before
            </span>
          </div>

          {/* Arrow & sparkle */}
          <div className="z-20 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-amber-400 text-indigo-950 flex items-center justify-center shadow-lg font-bold text-sm">
              →
            </div>
          </div>

          {/* After photo */}
          <div className="relative w-32 sm:w-40 h-40 sm:h-48 rounded-xl bg-gradient-to-b from-[#CBD5E1] to-[#64748B] border-2 border-amber-300/80 shadow-2xl overflow-hidden rotate-3">
            <svg viewBox="0 0 120 150" className="w-full h-full">
              <defs>
                <linearGradient id="restoredBg" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#475569" />
                </linearGradient>
              </defs>
              <rect width="120" height="150" fill="url(#restoredBg)" />
              <ellipse cx="60" cy="54" rx="21" ry="26" fill="#F3D1B8" />
              <path d="M36 52 Q36 20 60 20 Q84 20 84 52 Q78 34 60 34 Q42 34 36 52Z" fill="#2D1E17" />
              <path d="M22 148 Q28 96 60 93 Q92 96 98 148Z" fill="#1E293B" />
              <path d="M44 96 L60 112 L76 96" fill="#F8FAFC" />
              <circle cx="52" cy="52" r="2.3" fill="#1E293B" />
              <circle cx="68" cy="52" r="2.3" fill="#1E293B" />
              <path d="M54 66 Q60 70 66 66" stroke="#9A3412" strokeWidth="1.6" fill="none" />
            </svg>
            <span className="absolute top-2 right-2 w-6 h-6 rounded-md bg-amber-400 text-indigo-950 flex items-center justify-center text-xs shadow">
              ✨
            </span>
            <span className="absolute bottom-1.5 left-2 text-[9px] uppercase tracking-wider bg-indigo-950/75 text-amber-200 px-1.5 py-0.5 rounded">
              Restored
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function RecentPostThumb({ variant }: { variant: RecentPost["thumbVariant"] }) {
  const styles: Record<RecentPost["thumbVariant"], { bg: string; label: string; accent: string }> = {
    nemo: {
      bg: "from-violet-600 to-indigo-700",
      label: "NeMo",
      accent: "bg-emerald-400",
    },
    canva: {
      bg: "from-pink-500 to-rose-500",
      label: "vs",
      accent: "bg-cyan-300",
    },
    agent: {
      bg: "from-slate-800 to-slate-900",
      label: "AI",
      accent: "bg-sky-400",
    },
    smallbiz: {
      bg: "from-indigo-500 to-blue-600",
      label: "2026",
      accent: "bg-amber-300",
    },
    trends: {
      bg: "from-amber-500 to-orange-600",
      label: "2027",
      accent: "bg-white",
    },
  };

  const s = styles[variant];
  return (
    <div
      className={`w-16 h-12 rounded-lg bg-gradient-to-br ${s.bg} flex items-center justify-center shrink-0 relative overflow-hidden shadow-xs border border-black/5`}
    >
      <div className={`w-2 h-2 rounded-full ${s.accent} absolute top-1.5 right-1.5 opacity-80`} />
      <span className="text-white font-bold text-[11px] tracking-tight">{s.label}</span>
    </div>
  );
}

export function ArticleCardThumbnail({ type }: { type: BlogArticle["thumbnailType"] }) {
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
            <span className="mt-1 inline-block w-fit text-[9px] font-semibold bg-orange-500 text-white px-2 py-0.5 rounded-full">
              Submit Tool →
            </span>
          </div>
          <div className="w-[48%] h-28 bg-white rounded-lg border border-blue-100 shadow-md p-2 flex flex-col justify-between">
            <div className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-7 rounded bg-blue-50 border border-blue-100" />
              <div className="h-7 rounded bg-orange-50 border border-orange-100" />
              <div className="h-7 rounded bg-purple-50 border border-purple-100" />
              <div className="h-7 rounded bg-emerald-50 border border-emerald-100" />
            </div>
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
              Can Solve Complex Business Problems
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 my-auto">
            <div className="px-2 py-1.5 rounded-lg bg-white shadow-xs border border-indigo-100 text-[9px] font-bold text-indigo-700">
              Planner
            </div>
            <div className="w-3 h-0.5 bg-indigo-300" />
            <div className="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center font-extrabold text-xs shadow-md">
              AI
            </div>
            <div className="w-3 h-0.5 bg-indigo-300" />
            <div className="px-2 py-1.5 rounded-lg bg-white shadow-xs border border-indigo-100 text-[9px] font-bold text-emerald-700">
              Executor
            </div>
          </div>
        </div>
      );

    case "surveillance":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F1F5F9] via-[#E2E8F0] to-[#CBD5E1] p-4 flex items-center justify-between">
          <div className="max-w-[58%]">
            <span className="text-[9px] font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-2 py-0.5 rounded-full">
              2026 Guide
            </span>
            <h4 className="mt-2 text-sm font-extrabold text-slate-900 leading-tight">
              Best AI Video Surveillance Systems
            </h4>
            <span className="mt-2 inline-block text-[10px] font-semibold bg-slate-800 text-white px-2 py-0.5 rounded">
              US Market 2026
            </span>
          </div>
          <div className="w-24 h-24 rounded-xl bg-slate-800 border-2 border-slate-700 shadow-lg flex flex-col items-center justify-center text-sky-400">
            <div className="w-10 h-10 rounded-full border-2 border-sky-400/60 flex items-center justify-center">
              <div className="w-4 h-4 rounded-full bg-sky-400 animate-pulse" />
            </div>
            <span className="mt-1.5 text-[8px] font-mono text-slate-300">LIVE AI CAM</span>
          </div>
        </div>
      );

    case "devops":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#312E81] p-4 flex items-center justify-between text-white">
          <div className="max-w-[56%]">
            <span className="text-[10px] font-bold text-sky-400">AI Tool Nest</span>
            <h4 className="mt-1 text-sm font-extrabold leading-tight">
              5 AI DevOps Tools I Would Actually Use in{" "}
              <span className="text-sky-400">2027</span>
            </h4>
          </div>
          <div className="w-24 h-24 rounded-xl bg-slate-900/90 border border-sky-500/30 p-2 flex flex-col justify-between shadow-lg">
            <div className="flex gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="w-8 h-2 rounded bg-slate-700" />
            </div>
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
          <div className="max-w-[55%]">
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
              I Tested <span className="text-blue-600">6 Web Scraping APIs</span> in 2026.
            </h4>
            <p className="mt-1 text-[10px] text-slate-500 font-medium">
              Speed, Bypass & Pricing
            </p>
          </div>
          <div className="w-24 h-24 rounded-xl bg-white border border-blue-200 shadow-md p-2 flex flex-col justify-between">
            <div className="flex items-center justify-between text-[8px] font-bold text-blue-600">
              <span>API BENCH</span>
              <span>🔍</span>
            </div>
            <div className="flex items-end gap-1.5 h-12 pt-2">
              <div className="w-3 bg-blue-500 rounded-t h-10" />
              <div className="w-3 bg-indigo-400 rounded-t h-8" />
              <div className="w-3 bg-sky-400 rounded-t h-6" />
              <div className="w-3 bg-emerald-400 rounded-t h-9" />
            </div>
          </div>
        </div>
      );

    case "rag-fail":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#FFF5F5] via-[#FAF5FF] to-[#EFF6FF] p-4 flex items-center justify-between">
          <div className="max-w-[58%]">
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
              Why <span className="text-purple-700">RAG Pipelines</span> Fail Even When the Answer Is in the Document
            </h4>
          </div>
          <div className="flex flex-col items-center gap-1.5">
            <div className="px-2.5 py-1 rounded bg-rose-100 border border-rose-200 text-[9px] font-bold text-rose-700">
              PDF
            </div>
            <span className="text-xs text-slate-400">↓</span>
            <div className="w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center font-extrabold text-sm shadow">
              ?
            </div>
          </div>
        </div>
      );

    case "prompt-context-harness":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F8FAFC] to-[#EEF2FF] p-4 flex flex-col justify-between">
          <p className="text-center text-xs font-extrabold text-slate-900 leading-snug">
            Prompt Engineering <span className="text-slate-400">vs.</span> Context Engineering{" "}
            <span className="text-slate-400">vs.</span> Harness Engineering
          </p>
          <div className="grid grid-cols-3 gap-2 mt-2">
            <div className="rounded-lg bg-blue-50 border border-blue-200 p-2 text-center">
              <div className="text-xs font-bold text-blue-700">💬</div>
              <div className="text-[9px] font-bold text-slate-800 mt-0.5">Prompt</div>
            </div>
            <div className="rounded-lg bg-purple-50 border border-purple-200 p-2 text-center">
              <div className="text-xs font-bold text-purple-700">📚</div>
              <div className="text-[9px] font-bold text-slate-800 mt-0.5">Context</div>
            </div>
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2 text-center">
              <div className="text-xs font-bold text-emerald-700">⚙️</div>
              <div className="text-[9px] font-bold text-slate-800 mt-0.5">Harness</div>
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
            <h4 className="text-xl font-black text-indigo-950 tracking-tight leading-none">
              RAG
            </h4>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <span className="rounded bg-white/90 border border-purple-200 px-1.5 py-1 text-[8px] font-bold text-purple-800 text-center">
              Long Context
            </span>
            <span className="rounded bg-white/90 border border-purple-200 px-1.5 py-1 text-[8px] font-bold text-indigo-800 text-center">
              Fine-Tuning
            </span>
            <span className="rounded bg-white/90 border border-purple-200 px-1.5 py-1 text-[8px] font-bold text-blue-800 text-center">
              Agent Search
            </span>
          </div>
        </div>
      );

    case "eval-driven":
      return (
        <div className="w-full h-full bg-gradient-to-br from-[#F0FDF4] via-[#ECFDF5] to-[#EFF6FF] p-4 flex items-center justify-between">
          <div className="max-w-[54%]">
            <span className="text-[10px] font-bold text-emerald-700">What Is</span>
            <h4 className="text-sm font-extrabold text-slate-900 leading-tight">
              Eval-Driven Development?
            </h4>
            <p className="mt-1 text-[9px] font-medium text-slate-600">
              Test → Score → Improve
            </p>
          </div>
          <div className="w-24 h-24 rounded-xl bg-white border border-emerald-200 shadow-sm p-2.5 flex flex-col justify-center gap-1.5">
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-emerald-700">
              <span>✓</span> Dataset
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-blue-700">
              <span>✓</span> Metrics
            </div>
            <div className="flex items-center gap-1.5 text-[9px] font-bold text-purple-700">
              <span>✓</span> Iterate
            </div>
          </div>
        </div>
      );
  }
}
