import { Header } from "@/components/header";
import { TrendChart } from "@/components/trend-chart";
import { NewsList } from "@/components/news-list";
import {
  DEFAULT_KEYWORDS,
  WEEKLY_CHANGES,
  KEYWORD_DESCRIPTIONS,
} from "@/lib/data";

function topMover() {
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

export default function Dashboard() {
  const top = topMover();

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            background:
              "linear-gradient(135deg, #6366F1 0%, #0EA5E9 50%, #14B8A6 100%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-20 md:pt-32 md:pb-28">
          <p className="text-xs text-[#52525B] tracking-widest uppercase mb-6">
            〜 Wavely
          </p>
          <h1 className="text-4xl md:text-7xl font-light tracking-tight text-[#FAFAFA] leading-[1.1]">
            ホスピタリティのトレンドを、
            <br />
            まるごと見る
          </h1>
          <div className="flex flex-wrap gap-3 mt-10">
            <span
              className="px-4 py-2 text-sm rounded-full text-[#FAFAFA]"
              style={{ border: "1px solid rgba(255,255,255,0.15)" }}
            >
              キーワードで追う
            </span>
            <span className="px-4 py-2 text-sm text-[#A1A1AA]">
              使ってみる →
            </span>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div
        className="max-w-5xl mx-auto px-6"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2 py-4 text-xs text-[#52525B]">
          <span>
            追跡中{" "}
            <span className="text-[#A1A1AA]">{DEFAULT_KEYWORDS.length} キーワード</span>
          </span>
          <span
            className="hidden md:inline-block w-px h-3"
            style={{ background: "rgba(255,255,255,0.08)" }}
          />
          <span>
            今週の急上昇{" "}
            <span className="text-[#A1A1AA]">
              {top.keyword}{" "}
              <span className="text-emerald-400">+{top.change}%</span>
            </span>
          </span>
          <span
            className="hidden md:inline-block w-px h-3"
            style={{ background: "rgba(255,255,255,0.08)" }}
          />
          <span>
            データ更新{" "}
            <span className="text-[#A1A1AA]">毎日 9:00</span>
          </span>
        </div>
      </div>

      {/* Trend chart */}
      <section className="max-w-5xl mx-auto px-6 pt-16 pb-12">
        <TrendChart />
      </section>

      {/* Rising keywords */}
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <h2 className="text-sm font-medium text-[#FAFAFA] mb-4">
          今週の急上昇
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-6 px-6 snap-x">
          {DEFAULT_KEYWORDS.map((kw) => {
            const change = WEEKLY_CHANGES[kw];
            const isUp = change >= 0;
            return (
              <div
                key={kw}
                className="shrink-0 snap-start rounded-xl p-4 min-w-[200px]"
                style={{
                  background: "#111113",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-medium text-[#FAFAFA]">
                    {kw}
                  </span>
                  <span
                    className={`text-xs font-medium tabular-nums ${
                      isUp ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {isUp ? "+" : ""}
                    {change}%
                  </span>
                </div>
                <p className="text-[11px] text-[#52525B] leading-relaxed">
                  {KEYWORD_DESCRIPTIONS[kw]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* News */}
      <section className="max-w-5xl mx-auto px-6 pb-24">
        <NewsList />
      </section>

      {/* Footer */}
      <footer
        className="py-8"
        style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <p className="text-xs text-[#3F3F46]">© 2026 Wavely</p>
        </div>
      </footer>
    </div>
  );
}
