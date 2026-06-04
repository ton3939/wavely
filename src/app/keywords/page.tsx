"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { Header } from "@/components/header";
import { DEFAULT_KEYWORDS, KEYWORD_COLORS, TREND_DATA, WEEKLY_CHANGES } from "@/lib/data";

export default function KeywordsPage() {
  const [keywords, setKeywords] = useState<string[]>([...DEFAULT_KEYWORDS]);
  const [input, setInput] = useState("");

  const addKeyword = () => {
    const kw = input.trim();
    if (kw && !keywords.includes(kw)) {
      setKeywords([...keywords, kw]);
      setInput("");
    }
  };

  const removeKeyword = (kw: string) => {
    setKeywords(keywords.filter((k) => k !== kw));
  };

  const getLatestValue = (kw: string) => {
    const latest = TREND_DATA[TREND_DATA.length - 1];
    return (latest[kw] as number) ?? null;
  };

  return (
    <div className="min-h-screen">
      <Header />

      <div className="max-w-3xl mx-auto px-6 pt-16 pb-24">
        <h1 className="text-lg font-medium text-[#FAFAFA] mb-1">
          キーワード管理
        </h1>
        <p className="text-sm text-[#52525B] mb-10">
          追跡するキーワードを追加・削除できます
        </p>

        <div
          className="divide-y"
          style={{ borderColor: "rgba(255,255,255,0.06)" }}
        >
          {keywords.map((kw) => {
            const value = getLatestValue(kw);
            const change = WEEKLY_CHANGES[kw] ?? null;
            const color = KEYWORD_COLORS[kw] || "#6366F1";

            return (
              <div
                key={kw}
                className="flex items-center gap-4 py-3 px-2 -mx-2 rounded-md group hover:bg-white/[0.02] transition-colors"
                style={
                  keywords.indexOf(kw) === 0
                    ? undefined
                    : { borderTop: "1px solid rgba(255,255,255,0.06)" }
                }
              >
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: color }}
                />
                <span className="text-[13px] text-[#FAFAFA] flex-1 font-medium">
                  {kw}
                </span>

                {value !== null && (
                  <span className="text-xs text-[#52525B] tabular-nums">
                    {value}
                  </span>
                )}

                {change !== null && (
                  <span
                    className={`text-xs tabular-nums ${
                      change >= 0 ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {change >= 0 ? "+" : ""}
                    {change}
                  </span>
                )}

                <button
                  onClick={() => removeKeyword(kw)}
                  className="p-1.5 rounded-md text-[#3F3F46] hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {keywords.length === 0 && (
          <div className="text-center py-20 text-[#52525B] text-sm">
            キーワードがありません
          </div>
        )}

        <div className="mt-10 flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addKeyword()}
            placeholder="新しいキーワード..."
            className="flex-1 px-3 py-2 rounded-lg text-sm bg-transparent text-[#FAFAFA] placeholder:text-[#3F3F46] focus:outline-none"
            style={{ border: "1px solid rgba(255,255,255,0.1)" }}
          />
          <button
            onClick={addKeyword}
            disabled={!input.trim()}
            className="px-4 py-2 rounded-lg text-sm font-medium text-[#09090B] bg-[#FAFAFA] hover:bg-[#E4E4E7] transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            追加
          </button>
        </div>
      </div>
    </div>
  );
}
