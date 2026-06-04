"use client";

import { useState } from "react";
import { Plus, Search, Trash2, TrendingUp } from "lucide-react";
import { DEFAULT_KEYWORDS, KEYWORD_COLORS, TREND_DATA } from "@/lib/data";

const PRESET_COLORS = ["#3B82F6", "#14B8A6", "#F59E0B", "#8B5CF6", "#EC4899", "#EF4444", "#10B981", "#F97316"];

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

  const getColor = (kw: string, i: number) =>
    KEYWORD_COLORS[kw] || PRESET_COLORS[i % PRESET_COLORS.length];

  const getLatestValue = (kw: string) => {
    const latest = TREND_DATA[TREND_DATA.length - 1];
    return (latest[kw] as number) ?? null;
  };

  const getChange = (kw: string) => {
    const latest = TREND_DATA[TREND_DATA.length - 1];
    const prev = TREND_DATA[TREND_DATA.length - 8];
    const now = (latest[kw] as number) ?? null;
    const was = (prev[kw] as number) ?? null;
    if (now === null || was === null) return null;
    return now - was;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">キーワード管理</h1>
        <p className="text-slate-400">追跡するキーワードを追加・削除できます。</p>
      </div>

      <div className="glass rounded-2xl p-6 mb-8">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addKeyword()}
              placeholder="新しいキーワードを入力..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-navy-light border border-white/10 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-electric/50 focus:ring-1 focus:ring-electric/30 transition-all"
            />
          </div>
          <button
            onClick={addKeyword}
            disabled={!input.trim()}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-electric to-teal text-white text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Plus size={16} />
            追加
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {keywords.map((kw, i) => {
          const color = getColor(kw, i);
          const value = getLatestValue(kw);
          const change = getChange(kw);
          return (
            <div
              key={kw}
              className="glass glass-hover rounded-xl p-5 flex items-center gap-4 transition-all duration-300 group"
            >
              <div
                className="w-3 h-3 rounded-full shrink-0"
                style={{ background: color }}
              />
              <span className="font-medium text-slate-100 flex-1">{kw}</span>

              {value !== null ? (
                <div className="flex items-center gap-4 text-sm">
                  <div className="text-right">
                    <div className="text-slate-400 text-xs">現在値</div>
                    <div className="font-semibold">{value}</div>
                  </div>
                  {change !== null && (
                    <div className="text-right">
                      <div className="text-slate-400 text-xs">週間変動</div>
                      <div
                        className={`font-semibold flex items-center gap-1 ${
                          change >= 0 ? "text-teal" : "text-red-400"
                        }`}
                      >
                        <TrendingUp
                          size={12}
                          className={change < 0 ? "rotate-180" : ""}
                        />
                        {change >= 0 ? "+" : ""}
                        {change}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <span className="text-xs text-slate-500 px-3 py-1 rounded-full bg-white/5">
                  データ未取得
                </span>
              )}

              <button
                onClick={() => removeKeyword(kw)}
                className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-400/10 opacity-0 group-hover:opacity-100 transition-all"
              >
                <Trash2 size={16} />
              </button>
            </div>
          );
        })}

        {keywords.length === 0 && (
          <div className="text-center py-16 text-slate-500">
            <Search size={48} className="mx-auto mb-4 opacity-30" />
            <p>キーワードがありません。上のフォームから追加してください。</p>
          </div>
        )}
      </div>

      <div className="mt-8 text-xs text-slate-500 text-center">
        {keywords.length} 件のキーワードを追跡中
      </div>
    </div>
  );
}
