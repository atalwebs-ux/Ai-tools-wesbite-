"use client";

import React, { useEffect, useRef, useState } from "react";

export function CuteRobotWatcher() {
  const robotRef = useRef<HTMLDivElement>(null);
  const [gaze, setGaze] = useState({ x: 0, y: 0, rx: 0, ry: 0, rz: 0 });
  const [blinking, setBlinking] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = robotRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;

        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;

        const maxOffset = 6.5;
        const normX = Math.max(-1, Math.min(1, dx / 260));
        const normY = Math.max(-1, Math.min(1, dy / 260));

        const pupilX = (dx / dist) * Math.min(maxOffset, dist / 20);
        const pupilY = (dy / dist) * Math.min(maxOffset * 0.75, dist / 24);

        setGaze({
          x: pupilX,
          y: pupilY,
          rx: -normY * 22,
          ry: normX * 30,
          rz: normX * 8,
        });
      });
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  // Periodic cute blink
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(true);
      setTimeout(() => setBlinking(false), 160);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={robotRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label="Cute AI Robot Assistant"
      className="fixed top-[86px] right-3 sm:right-6 z-30 select-none flex flex-col items-end"
    >
      {/* Cute Speech Bubble on Hover */}
      <div
        className={`mb-1.5 px-3 py-1 rounded-full bg-[#0F172A] text-white text-[11px] font-semibold shadow-lg border border-orange-400/40 transition-all duration-200 pointer-events-none ${
          hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        Beep! Need AI tools? 🤖
      </div>

      {/* Outer Float Wrapper (separate from 3D head rotation so CSS animation never overrides rotate) */}
      <div
        className="relative w-[82px] h-[92px] sm:w-[94px] sm:h-[104px] cursor-pointer"
        style={{ animation: "robotFloat 3.4s ease-in-out infinite" }}
      >
        {/* Ground / Ambient 3D Shadow */}
        <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-12 h-2.5 rounded-full bg-black/15 blur-xs" />

        {/* Stationary Neck Joint */}
        <div className="absolute bottom-[20px] left-1/2 -translate-x-1/2 w-4 h-3 bg-gradient-to-b from-slate-500 to-slate-700 rounded-sm shadow-inner z-0" />

        {/* Stationary 3D Torso / Collar */}
        <div
          className="absolute bottom-2 left-1/2 -translate-x-1/2 w-11 sm:w-12 h-4.5 rounded-b-2xl rounded-t-md border border-white/70 shadow-md flex items-center justify-center z-10"
          style={{
            background: "linear-gradient(180deg, #f8fafc 0%, #cbd5e1 100%)",
          }}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#F97316] shadow-[0_0_6px_rgba(249,115,22,0.75)]" />
        </div>

        {/* 3D Rotating Head ("Mundi") pivoting on neck */}
        <div
          className="absolute top-0 left-0 right-0 h-[74px] sm:h-[80px] transition-transform duration-100 ease-out z-20"
          style={{
            transformOrigin: "50% 85%",
            transform: `perspective(420px) rotateX(${gaze.rx}deg) rotateY(${gaze.ry}deg) rotateZ(${gaze.rz}deg)`,
            transformStyle: "preserve-3d",
          }}
        >
          {/* Antenna */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-10">
            <div className="w-3 h-3 rounded-full bg-gradient-to-br from-amber-300 via-[#F97316] to-orange-600 shadow-[0_0_10px_rgba(249,115,22,0.85)] animate-pulse" />
            <div className="w-1 h-2.5 bg-gradient-to-b from-slate-300 to-slate-500 rounded-full" />
          </div>

          {/* Left & Right 3D Ear Pods */}
          <div className="absolute top-[30px] -left-0.5 w-3.5 h-8 rounded-l-full bg-gradient-to-b from-[#F97316] to-[#C2410C] shadow-md border border-orange-300/60" />
          <div className="absolute top-[30px] -right-0.5 w-3.5 h-8 rounded-r-full bg-gradient-to-b from-[#F97316] to-[#C2410C] shadow-md border border-orange-300/60" />

          {/* 3D Glossy Head Shell */}
          <div
            className="absolute top-3.5 left-1.5 right-1.5 h-[56px] sm:h-[62px] rounded-[22px] border border-white/80 shadow-[0_10px_22px_rgba(15,23,42,0.24),inset_0_-6px_12px_rgba(148,163,184,0.35),inset_0_4px_8px_rgba(255,255,255,0.95)] flex items-center justify-center p-2"
            style={{
              background:
                "radial-gradient(circle at 30% 20%, #ffffff 0%, #f1f5f9 55%, #cbd5e1 100%)",
            }}
          >
            {/* Specular Top-Left Gloss Highlight */}
            <div className="absolute top-1.5 left-3.5 w-8 h-2.5 rounded-full bg-white/85 blur-[0.5px] -rotate-12 pointer-events-none" />

            {/* Dark 3D Visor Screen */}
            <div className="relative w-full h-full rounded-[15px] bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#020617] border border-slate-700/80 shadow-[inset_0_3px_8px_rgba(0,0,0,0.85)] flex flex-col items-center justify-center overflow-hidden">
              {/* Visor Glass Reflection */}
              <div className="absolute -top-2 -left-2 w-12 h-6 rounded-full bg-white/10 rotate-12 pointer-events-none" />

              {/* Eyes Row */}
              <div className="flex items-center justify-center gap-3.5 sm:gap-4 mt-0.5">
                {/* Left Eye */}
                <div
                  className={`relative w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-slate-900/90 border border-cyan-400/30 flex items-center justify-center transition-transform duration-100 ${
                    blinking ? "scale-y-10" : "scale-y-100"
                  }`}
                >
                  <div
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-500 shadow-[0_0_8px_rgba(56,189,248,0.95)] relative transition-transform duration-75"
                    style={{
                      transform: `translate(${gaze.x}px, ${gaze.y}px)`,
                    }}
                  >
                    <span className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white" />
                  </div>
                </div>

                {/* Right Eye */}
                <div
                  className={`relative w-4 h-4 sm:w-[18px] sm:h-[18px] rounded-full bg-slate-900/90 border border-cyan-400/30 flex items-center justify-center transition-transform duration-100 ${
                    blinking ? "scale-y-10" : "scale-y-100"
                  }`}
                >
                  <div
                    className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-cyan-300 via-sky-400 to-blue-500 shadow-[0_0_8px_rgba(56,189,248,0.95)] relative transition-transform duration-75"
                    style={{
                      transform: `translate(${gaze.x}px, ${gaze.y}px)`,
                    }}
                  >
                    <span className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white" />
                  </div>
                </div>
              </div>

              {/* Cute Blush Cheeks & Smile */}
              <div className="flex items-center justify-center gap-4 mt-1">
                <span className="w-2 h-1 rounded-full bg-rose-400/65 blur-[0.5px]" />
                <div className="w-3 h-1.5 border-b-2 border-cyan-300/90 rounded-b-full" />
                <span className="w-2 h-1 rounded-full bg-rose-400/65 blur-[0.5px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
