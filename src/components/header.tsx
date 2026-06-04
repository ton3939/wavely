"use client";

import { DEFAULT_KEYWORDS } from "@/lib/data";

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 backdrop-blur-xl bg-[#09090B]/80"
      style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-5">
          <span className="text-[15px] font-medium tracking-tight text-[#FAFAFA]">
            〜 Wavely
          </span>
          <div className="hidden sm:flex items-center gap-1.5">
            {DEFAULT_KEYWORDS.map((kw) => (
              <span
                key={kw}
                className="px-2 py-0.5 text-[11px] text-[#71717A] rounded-full"
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                {kw}
              </span>
            ))}
          </div>
        </div>
        <span className="text-[12px] text-[#52525B] tabular-nums">
          2026年6月 第1週
        </span>
      </div>
    </header>
  );
}
