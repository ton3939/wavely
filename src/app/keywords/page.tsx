"use client";

import { useState } from "react";
import { KeywordBadge } from "@/components/keyword-badge";
import { DEFAULT_KEYWORDS, KEYWORD_COLORS, TREND_DATA } from "@/lib/data";
import { Plus, TrendingUp, TrendingDown } from "lucide-react";

const AVAILABLE_COLORS = [
  "#3B82F6",
  "#14B8A6",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#EF4444",
  "#10B981",
  "#F97316",
];

export default function KeywordsPage() {
  const [keywords, setKeywords] = useState(DEFAULT_KEYWORDS);
  const [newKeyword, setNewKeyword] = useState("");

  const addKeyword = () => {
    const kw = newKeyword.trim();
    if (kw && !keywords.includes(kw)) {
      if (!KEYWORD_COLORS[kw]) {
        KEYWORD_COLORS[kw] =
          AVAILABLE_COLORS[keywords.length % AVAILABLE_COLORS.length];
      }
      setKeywords([...keywords, kw]);
      setNewKeyword("");
    }
  };

  const removeKeyword = (kw: string) => {
    setKeywords(keywords.filter((k) => k !== kw));
  };

  const latest = TREND_DATA[TREND_DATA.length - 1];
  const prev = TREND_DATA[TREND_DATA.length - 8];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">キーワード管理</h1>
        <p className="text-slate-400">
          トレンドを追跡するキーワードを追加・削除できます
        </p>
      </div>

      {/* Add keyword */}
      <div className="glass rounded-xl p-6 mb-8">
        <h2 className="font-semibold mb-4">キーワードを追加</h2>
        <div className="flex gap-3">
          <input
            value={newKeyword}
            onChange={(e) => setNewKeyword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addKeyword()}
            placeholder="例: リゾート、グランピング..."
            className="flex-1 bg-navy-lighter/50 border border-white/10 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-electric/50 transition-colors placeholder:text-slate-500"
          />
          <button
            onClick={addKeyword}
            className="px-5 py-2.5 bg-gradient-to-r from-electric to-teal rounded-xl text-sm font-medium hover:opacity-90 transition-opacity flex items-center gap-2"
          >
            <Plus size={16} />
            追加
          </button>
        </div>
      </div>

      {/* Active keywords */}
      <div className="glass rounded-xl p-6 mb-8">
        <h2 className="font-semibold mb-4">
          追跡中のキーワード（{keywords.length}）
        </h2>
        <div className="flex flex-wrap gap-2">
          {keywords.map((kw) => (
            <KeywordBadge
              key={kw}
              keyword={kw}
              interactive
              onRemove={() => removeKeyword(kw)}
            />
          ))}
        </div>
      </div>

      {/* Keyword stats table */}
      <div className="glass rounded-xl overflow-hidden">
        <div className="p-6 border-b border-white/5">
          <h2 className="font-semibold">キーワード詳細</h2>
        </div>
        <div className="divide-y divide-white/5">
          {keywords.map((kw) => {
            const current = (latest[kw] as number) ?? 0;
            const previous = (prev[kw] as number) ?? 0;
            const diff = current - previous;
            const color = KEYWORD_COLORS[kw] || "#3B82F6";

            return (
              <div
                key={kw}
                className="flex items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ background: color }}
                  />
                  <span className="font-medium">{kw}</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-semibold">{current}</p>
                    <p className="text-[10px] text-slate-500">現在スコア</p>
                  </div>
                  <div
                    className={`flex items-center gap-1 text-sm ${
                      diff >= 0 ? "text-teal" : "text-red-400"
                    }`}
                  >
                    {diff >= 0 ? (
                      <TrendingUp size={14} />
                    ) : (
                      <TrendingDown size={14} />
                    )}
                    <span>
                      {diff >= 0 ? "+" : ""}
                      {diff}
                    </span>
                  </div>
                  <div className="w-32 h-2 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${current}%`,
                        background: color,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
