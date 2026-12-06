import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AdDisclosure } from "@/components/ad-disclosure";
import { HotelList } from "@/components/hotel-ranking";
import { AreaCard, DataNotice, JsonLd, SectionHeading } from "@/components/ui";
import { GENRE_LABELS, GENRE_TAGLINES } from "@/lib/rakuten";
import type { Genre } from "@/lib/rakuten";
import { loadRankings } from "@/lib/hotels";
import { getNews, getTrendingTopics } from "@/lib/feeds";
import { AREAS } from "@/lib/areas";
import { SITE, absoluteUrl } from "@/lib/site";

export const revalidate = 3600;

const GENRE_META: Record<Genre, { icon: string; hint: string }> = {
  all: { icon: "🏨", hint: "迷ったらここから" },
  onsen: { icon: "♨️", hint: "湯にこだわる旅に" },
  premium: { icon: "✨", hint: "記念日・ご褒美旅に" },
};

const FEATURED_AREAS = ["hakone", "atami", "kyoto", "kusatsu", "beppu", "karuizawa", "kinosaki", "okinawa"];

function formatBuildDate(s: string) {
  const d = new Date(s.replace(" ", "T"));
  if (Number.isNaN(d.getTime())) return s;
  return d.toLocaleString("ja-JP", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tokyo" });
}

function timeAgo(date: string) {
  const t = new Date(date).getTime();
  if (Number.isNaN(t)) return "";
  const diff = Math.max(0, Date.now() - t);
  const h = Math.floor(diff / 3_600_000);
  if (h < 1) return "1時間以内";
  if (h < 24) return `${h}時間前`;
  return `${Math.floor(h / 24)}日前`;
}

export default async function HomePage() {
  const [{ data: rankings, source, error }, topics, news] = await Promise.all([
    loadRankings(),
    getTrendingTopics(),
    getNews(6),
  ]);

  const featuredAreas = FEATURED_AREAS.map((s) => AREAS.find((a) => a.slug === s)!).filter(Boolean);
  const updatedAt = rankings[0]?.lastBuildDate;

  return (
    <div className="min-h-screen">
      <Header />

      {/* ------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div
          className="absolute inset-0"
          aria-hidden
          style={{
            background:
              "radial-gradient(90% 70% at 85% 0%, rgba(10,108,136,0.14) 0%, rgba(10,108,136,0) 60%), radial-gradient(60% 60% at 0% 100%, rgba(217,83,44,0.08) 0%, rgba(217,83,44,0) 60%)",
          }}
        />
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-16 w-full text-sea/[0.07] sm:h-24"
          aria-hidden
        >
          <path fill="currentColor" d="M0 60c100-40 200-40 300 0s200 40 300 0 200-40 300 0 200 40 300 0v60H0z" />
          <path fill="currentColor" d="M0 85c100-30 200-30 300 0s200 30 300 0 200-30 300 0 200 30 300 0v35H0z" />
        </svg>

        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1 text-[11.5px] font-medium text-ink-2 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sea opacity-50" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sea" />
            </span>
            楽天トラベルの口コミ評価をもとに毎時更新
            {updatedAt && source === "live" && <span className="text-ink-3">・{formatBuildDate(updatedAt)} 時点</span>}
          </p>

          <h1 className="mt-5 text-[32px] font-bold leading-[1.25] tracking-tight text-ink sm:text-[52px]">
            いま選ばれている宿が、
            <br />
            <span className="text-sea">ひと目でわかる。</span>
          </h1>
          <p className="mt-5 max-w-xl text-[14px] leading-[1.9] text-ink-2 sm:text-[15px]">
            実際に泊まった人の口コミ評価で並べた、人気の宿・温泉宿・高級旅館のランキング。
            行き先が決まっているなら、エリア別のおすすめからどうぞ。
          </p>

          {/* ジャンルへのショートカット */}
          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-2 sm:gap-3">
            {(Object.keys(GENRE_LABELS) as Genre[]).map((g) => (
              <a
                key={g}
                href={`#${g}`}
                className="group rounded-2xl border border-line bg-surface/90 p-3 shadow-card backdrop-blur transition hover:-translate-y-0.5 hover:border-sea/40 hover:shadow-lift sm:p-4"
              >
                <span className="text-[20px] sm:text-[22px]" aria-hidden>
                  {GENRE_META[g].icon}
                </span>
                <span className="mt-1 block text-[13px] font-bold leading-snug text-ink group-hover:text-sea-deep sm:text-[14.5px]">
                  {GENRE_LABELS[g]}
                </span>
                <span className="mt-0.5 hidden text-[11.5px] text-ink-3 sm:block">{GENRE_META[g].hint}</span>
              </a>
            ))}
          </div>

          {/* 行き先から探す */}
          <div className="mt-6">
            <p className="mb-2 text-[12px] font-medium text-ink-3">行き先から探す</p>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
              {AREAS.map((a) => (
                <Link
                  key={a.slug}
                  href={`/area/${a.slug}`}
                  className="shrink-0 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12.5px] font-medium text-ink-2 transition hover:border-sea hover:bg-sea hover:text-white"
                >
                  {a.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main id="main" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* ステマ規制対応：ランキング（＝アフィリエイトリンク）より前に表示する */}
        <AdDisclosure />

        {/* ------------------------------------------------- Rankings */}
        <div id="ranking" className="mt-10 scroll-mt-20">
          {/* ジャンル切り替え（ページ内リンク）。スクロールしても上部に残る */}
          {rankings.length > 0 && (
            <nav
              aria-label="ランキングのジャンル"
              className="sticky top-14 z-40 -mx-4 mb-8 border-b border-line bg-paper/90 px-4 backdrop-blur-xl sm:top-16 sm:mx-0 sm:rounded-full sm:border sm:px-1.5"
            >
              <ul className="no-scrollbar flex gap-1 overflow-x-auto py-1.5">
                {rankings.map((r) => (
                  <li key={r.genre}>
                    <a
                      href={`#${r.genre}`}
                      className="block whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium text-ink-2 transition hover:bg-sand hover:text-ink"
                    >
                      {GENRE_META[r.genre]?.icon} {GENRE_LABELS[r.genre] ?? r.title}
                    </a>
                  </li>
                ))}
                <li className="ml-auto hidden sm:block">
                  <Link href="/area" className="block whitespace-nowrap rounded-full px-4 py-1.5 text-[13px] font-medium text-sea hover:bg-sea-soft">
                    エリア別 →
                  </Link>
                </li>
              </ul>
            </nav>
          )}

          <DataNotice source={source} error={error} />

          {rankings.map((ranking) => (
            <section key={ranking.genre} id={ranking.genre} aria-labelledby={`h-${ranking.genre}`} className="mb-16 scroll-mt-32">
              <SectionHeading
                id={`h-${ranking.genre}`}
                eyebrow={`${ranking.genre} ranking`}
                title={`${GENRE_LABELS[ranking.genre] ?? ranking.title}ランキング`}
                description={GENRE_TAGLINES[ranking.genre]}
                aside={ranking.lastBuildDate && source === "live" ? `${formatBuildDate(ranking.lastBuildDate)} 時点` : undefined}
              />
              <HotelList hotels={ranking.hotels} idPrefix={ranking.genre} />
            </section>
          ))}

          {rankings.length > 0 && (
            <JsonLd
              data={{
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: `${GENRE_LABELS[rankings[0].genre]}ランキング`,
                url: absoluteUrl("/"),
                itemListElement: rankings[0].hotels.slice(0, 10).map((h) => ({
                  "@type": "ListItem",
                  position: h.rank,
                  name: h.hotelName,
                })),
              }}
            />
          )}
        </div>

        {/* ------------------------------------------------- Areas */}
        <section aria-labelledby="h-areas" className="mb-20">
          <SectionHeading
            id="h-areas"
            eyebrow="By destination"
            title="人気エリアのおすすめ宿"
            description="行き先が決まっているなら、エリアごとの口コミ評価順で比べるのが近道です。"
            aside={
              <Link href="/area" className="font-medium text-sea hover:underline">
                すべてのエリア（{AREAS.length}）→
              </Link>
            }
          />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {featuredAreas.map((a) => (
              <AreaCard key={a.slug} area={a} />
            ))}
          </div>
        </section>

        {/* ------------------------------------------------- Trends + News */}
        <div className="mb-20 grid gap-10 lg:grid-cols-[2fr_3fr]">
          <section aria-labelledby="h-trends">
            <SectionHeading
              id="h-trends"
              eyebrow="Trending"
              title="旅行の急上昇ワード"
              description="Google Trends（日本）の急上昇ワードから、旅行・宿泊に関係するものを抽出しています。"
            />
            {topics.length > 0 ? (
              <ol className="space-y-2">
                {topics.map((topic, i) => (
                  <li key={topic.keyword}>
                    <a
                      href={topic.articleUrl || undefined}
                      target={topic.articleUrl ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition hover:border-sea/40"
                    >
                      <span className="w-5 font-display text-[13px] font-bold tabular-nums text-sun">{i + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] font-bold text-ink">{topic.keyword}</span>
                        {topic.articleTitle && (
                          <span className="block truncate text-[11.5px] text-ink-3">{topic.articleTitle}</span>
                        )}
                      </span>
                      {topic.traffic && (
                        <span className="shrink-0 rounded-full bg-sun-soft px-2 py-0.5 text-[11px] font-medium tabular-nums text-sun">
                          {topic.traffic}
                        </span>
                      )}
                    </a>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-[12.5px] text-ink-3">
                いまは旅行に関係する急上昇ワードがありません。
              </p>
            )}
          </section>

          <section aria-labelledby="h-news">
            <SectionHeading
              id="h-news"
              eyebrow="News"
              title="観光・旅行ニュース"
              aside={
                <Link href="/news" className="font-medium text-sea hover:underline">
                  もっと見る →
                </Link>
              }
            />
            {news.length > 0 ? (
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
                {news.map((item) => (
                  <li key={item.link}>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block px-4 py-3.5 transition hover:bg-paper"
                    >
                      <span className="line-clamp-2 text-[13.5px] font-medium leading-relaxed text-ink">{item.title}</span>
                      <span className="mt-1 flex items-center gap-2 text-[11.5px] text-ink-3">
                        <span className="font-medium text-sea">{item.source}</span>
                        <span>{timeAgo(item.date)}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-xl border border-dashed border-line px-4 py-6 text-center text-[12.5px] text-ink-3">
                ニュースを取得できませんでした。
              </p>
            )}
          </section>
        </div>

        {/* ------------------------------------------------- About the data */}
        <section aria-labelledby="h-about" className="rounded-3xl border border-line bg-surface p-6 sm:p-10">
          <SectionHeading id="h-about" eyebrow="About" title={`${SITE.name}のランキングについて`} />
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                t: "口コミ評価がベース",
                d: "順位は楽天トラベルに投稿された宿泊者の口コミ評価にもとづく集計で、当サイトが独自に点数を付けたものではありません。",
              },
              {
                t: "毎時、自動で更新",
                d: "ランキングは1時間ごと、エリア別のおすすめは1日ごとに最新の情報へ入れ替わります。",
              },
              {
                t: "予約は楽天トラベルで",
                d: "料金や空室は日々変わります。気になる宿は、リンク先の楽天トラベルで最新のプランをご確認ください。",
              },
            ].map((x) => (
              <div key={x.t}>
                <p className="text-[14px] font-bold text-ink">{x.t}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-2">{x.d}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
