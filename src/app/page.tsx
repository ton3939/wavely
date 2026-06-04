import { Hero } from "@/components/hero";
import { TrendChart } from "@/components/trend-chart";
import { NewsCard } from "@/components/news-card";
import { KeywordBadge } from "@/components/keyword-badge";
import {
  NEWS_DATA,
  WEEKLY_SUMMARY,
  DEFAULT_KEYWORDS,
  TREND_DATA,
} from "@/lib/data";
import { TrendingUp, Newspaper, BarChart3, Sparkles } from "lucide-react";

function StatCard({
  label,
  value,
  change,
  icon: Icon,
}: {
  label: string;
  value: string;
  change: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}) {
  const isPositive = change.startsWith("+");
  return (
    <div className="glass rounded-xl p-5">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-slate-400 uppercase tracking-wider">
          {label}
        </span>
        <Icon size={16} className="text-slate-500" />
      </div>
      <p className="text-2xl font-bold">{value}</p>
      <p
        className={`text-xs mt-1 ${isPositive ? "text-teal" : "text-red-400"}`}
      >
        {change} vs 先週
      </p>
    </div>
  );
}

export default function Dashboard() {
  const latest = TREND_DATA[TREND_DATA.length - 1];
  const weekAgo = TREND_DATA[TREND_DATA.length - 8];

  const avgNow =
    DEFAULT_KEYWORDS.reduce(
      (s, k) => s + (latest[k] as number),
      0
    ) / DEFAULT_KEYWORDS.length;
  const avgPrev =
    DEFAULT_KEYWORDS.reduce(
      (s, k) => s + (weekAgo[k] as number),
      0
    ) / DEFAULT_KEYWORDS.length;
  const avgChange = avgNow - avgPrev;

  return (
    <div>
      <Hero />

      <div className="max-w-6xl mx-auto px-4 pb-16 space-y-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="平均トレンド"
            value={Math.round(avgNow).toString()}
            change={`${avgChange >= 0 ? "+" : ""}${Math.round(avgChange)}`}
            icon={TrendingUp}
          />
          <StatCard
            label="追跡キーワード"
            value={DEFAULT_KEYWORDS.length.toString()}
            change="+0"
            icon={BarChart3}
          />
          <StatCard
            label="最新ニュース"
            value={NEWS_DATA.length.toString()}
            change="+3"
            icon={Newspaper}
          />
          <StatCard
            label="最注目"
            value="インバウンド"
            change="+15%"
            icon={Sparkles}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {DEFAULT_KEYWORDS.map((kw) => (
            <KeywordBadge key={kw} keyword={kw} />
          ))}
        </div>

        <TrendChart />

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Newspaper size={20} className="text-electric" />
              急上昇ニュース
            </h2>
            <div className="grid gap-3">
              {NEWS_DATA.map((item, i) => (
                <NewsCard key={i} item={item} />
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold flex items-center gap-2 mb-3">
              <Sparkles size={20} className="text-teal" />
              今週のサマリー
            </h2>
            <div className="glass rounded-xl p-5">
              <div className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                {WEEKLY_SUMMARY}
              </div>
              <p className="text-[10px] text-slate-500 mt-4">
                ※ サンプルデータに基づく自動生成サマリーです
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
