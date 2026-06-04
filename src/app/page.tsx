import { headers } from "next/headers";
import { Header } from "@/components/header";
import { TrendChart } from "@/components/trend-chart";
import { NewsList } from "@/components/news-list";
import type { NewsItem } from "@/components/news-list";
import {
  DEFAULT_KEYWORDS,
  TREND_DATA,
  WEEKLY_CHANGES,
  KEYWORD_DESCRIPTIONS,
  NEWS_DATA as FALLBACK_NEWS,
} from "@/lib/data";

async function fetchTrends(): Promise<Array<Record<string, string | number>>> {
  try {
    const h = await headers();
    const host = h.get("host") ?? "localhost:3000";
    const proto = host.startsWith("localhost") ? "http" : "https";
    const res = await fetch(`${proto}://${host}/api/trends`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error("trends api error");
    return await res.json();
  } catch {
    return TREND_DATA;
  }
}

async function fetchNews(): Promise<NewsItem[]> {
  try {
    const h = await headers();
    const host = h.get("host") ?? "localhost:3000";
    const proto = host.startsWith("localhost") ? "http" : "https";
    const res = await fetch(`${proto}://${host}/api/news`, {
      next: { revalidate: 1800 },
    });
    if (!res.ok) throw new Error("news api error");
    return await res.json();
  } catch {
    return FALLBACK_NEWS.map((n) => ({
      title: n.title,
      source: n.source,
      date: n.date,
      category: n.category,
    }));
  }
}

function computeTopMover(data: Array<Record<string, string | number>>) {
  if (data.length < 8) {
    let best = "";
    let max = -Infinity;
    for (const kw of DEFAULT_KEYWORDS) {
      if (WEEKLY_CHANGES[kw] > max) {
        max = WEEKLY_CHANGES[kw];
        best = kw;
      }
    }
    return { keyword: best, change: max };
  }

  const latest = data[data.length - 1];
  const weekAgo = data[Math.max(0, data.length - 8)];
  let best = "";
  let max = -Infinity;
  for (const kw of DEFAULT_KEYWORDS) {
    const change = ((latest[kw] as number) ?? 0) - ((weekAgo[kw] as number) ?? 0);
    if (change > max) {
      max = change;
      best = kw;
    }
  }
  return { keyword: best, change: max };
}

export default async function Dashboard() {
  const [trendData, newsItems] = await Promise.all([
    fetchTrends(),
    fetchNews(),
  ]);

  const top = computeTopMover(trendData);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(14,165,233,0.06) 50%, rgba(20,184,166,0.05) 100%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-28">
          <p className="text-xs text-[#A1A1AA] tracking-widest uppercase mb-6">
            Trend Watcher
          </p>
          <h1 className="text-4xl md:text-7xl font-light tracking-tight text-[#09090B] leading-[1.1]">
            ホスピタリティのトレンドを、
            <br />
            まるごと見る
          </h1>
          <div className="flex flex-wrap gap-3 mt-10">
            <span className="px-4 py-2 text-sm rounded-full bg-[#18181B] text-white">
              キーワードで追う
            </span>
            <span className="px-4 py-2 text-sm text-[#52525B]">
              使ってみる →
            </span>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div className="max-w-5xl mx-auto px-6 border-b border-[#E4E4E7]">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 py-4 text-xs text-[#A1A1AA]">
          <span>
            追跡中{" "}
            <span className="text-[#52525B]">{DEFAULT_KEYWORDS.length} キーワード</span>
          </span>
          <span className="hidden md:inline-block w-px h-3 bg-[#E4E4E7]" />
          <span>
            今週の急上昇{" "}
            <span className="text-[#52525B]">
              {top.keyword}{" "}
              <span className="text-emerald-600">+{top.change}%</span>
            </span>
          </span>
          <span className="hidden md:inline-block w-px h-3 bg-[#E4E4E7]" />
          <span>
            データ更新{" "}
            <span className="text-[#52525B]">リアルタイム</span>
          </span>
        </div>
      </div>

      {/* Trend chart */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12">
        <TrendChart data={trendData} />
      </section>

      {/* Rising keywords */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-[15px] font-medium text-[#09090B] mb-4">
          今週の急上昇
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 snap-x">
          {DEFAULT_KEYWORDS.map((kw) => {
            const change = WEEKLY_CHANGES[kw];
            const isUp = change >= 0;
            return (
              <div
                key={kw}
                className="shrink-0 snap-start rounded-xl p-4 min-w-[200px] bg-white border border-[#E4E4E7] shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-medium text-[#09090B]">
                    {kw}
                  </span>
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      isUp ? "text-emerald-600" : "text-red-500"
                    }`}
                  >
                    {isUp ? "+" : ""}
                    {change}%
                  </span>
                </div>
                <p className="text-[11px] text-[#A1A1AA] leading-relaxed">
                  {KEYWORD_DESCRIPTIONS[kw]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* News */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <NewsList items={newsItems} />
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-[#E4E4E7]">
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs text-[#D4D4D8]">© 2026 Wavely</p>
        </div>
      </footer>
    </div>
  );
}
