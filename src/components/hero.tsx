"use client";

import { DEFAULT_KEYWORDS, KEYWORD_COLORS } from "@/lib/data";

function WaveDot({ keyword, index }: { keyword: string; index: number }) {
  const color = KEYWORD_COLORS[keyword] || "#3B82F6";
  const size = 60 + Math.random() * 40;
  return (
    <div
      className="absolute rounded-full animate-float opacity-80"
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle, ${color}40, ${color}10)`,
        border: `1px solid ${color}30`,
        left: `${15 + index * 17}%`,
        top: `${20 + (index % 3) * 25}%`,
        animationDelay: `${index * 0.8}s`,
        animationDuration: `${5 + index * 0.5}s`,
      }}
    >
      <span
        className="absolute inset-0 flex items-center justify-center text-xs font-medium"
        style={{ color }}
      >
        {keyword}
      </span>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-electric/5 blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-teal/5 blur-3xl animate-pulse-glow"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          ホスピタリティのトレンドを、
          <br />
          <span className="gradient-text">まるごと見る。</span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12">
          SNS・ニュース・検索のノイズをそぎ落とし、
          <br className="hidden md:block" />
          業界に関わる人が本当に必要なシグナルだけを届けます。
        </p>

        <div className="relative h-40 md:h-52 max-w-3xl mx-auto">
          {DEFAULT_KEYWORDS.map((kw, i) => (
            <WaveDot key={kw} keyword={kw} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
