import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AdDisclosure } from "@/components/ad-disclosure";
import { HotelList } from "@/components/hotel-ranking";
import { AreaCard, Breadcrumbs, DataNotice, JsonLd, SectionHeading } from "@/components/ui";
import { AREAS, getArea } from "@/lib/areas";
import { loadAreaHotels } from "@/lib/hotels";
import { absoluteUrl } from "@/lib/site";

// 宿データ自体は1日キャッシュ（lib/rakuten.ts）。取得に失敗したページが
// 長く残らないよう、ページの再生成は1時間ごとにしておく。
export const revalidate = 3600;

// ビルド時には楽天APIを叩かず、最初のアクセス時に生成してキャッシュする。
// （ビルドで全エリアを一度に取得すると、楽天APIのレート制限にかかるため）
export async function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  const year = new Date().getFullYear();
  const title = `${area.title}のおすすめ宿 口コミ評価ランキング【${year}年】`;
  const description = `${area.title}（${area.prefecture}）で口コミ評価の高い宿を楽天トラベルのデータから厳選。${area.lead.slice(0, 60)}…`;
  return {
    title,
    description,
    alternates: { canonical: `/area/${area.slug}` },
    openGraph: { title, description, url: absoluteUrl(`/area/${area.slug}`) },
    twitter: { title, description },
  };
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const { data: hotels, source, error } = await loadAreaHotels(area);
  const nearby = AREAS.filter((a) => a.slug !== area.slug && (a.region === area.region || a.prefecture === area.prefecture));
  const others = (nearby.length >= 4 ? nearby : [...nearby, ...AREAS.filter((a) => a.slug !== area.slug && !nearby.includes(a))]).slice(0, 4);
  const [from, to] = area.tone;

  return (
    <div className="min-h-screen">
      <Header />

      {/* ------------------------------------------------------------ Hero */}
      <section
        className="relative overflow-hidden text-white"
        style={{ background: `linear-gradient(150deg, ${from} 0%, ${to} 130%)` }}
      >
        <svg
          viewBox="0 0 400 120"
          className="absolute -right-10 top-6 w-[520px] max-w-none text-white/10"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          aria-hidden
        >
          <path d="M0 30c25-22 50-22 75 0s50 22 75 0 50-22 75 0 50 22 75 0 50-22 75 0" />
          <path d="M0 60c25-22 50-22 75 0s50 22 75 0 50-22 75 0 50 22 75 0 50-22 75 0" />
          <path d="M0 90c25-22 50-22 75 0s50 22 75 0 50-22 75 0 50 22 75 0 50-22 75 0" />
        </svg>
        <div className="relative mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10">
          <div className="[&_a]:text-white/80 [&_a:hover]:text-white [&_nav]:text-white/70 [&_span]:text-white/90">
            <Breadcrumbs
              items={[
                { name: "トップ", href: "/" },
                { name: "エリアから探す", href: "/area" },
                { name: area.title, href: `/area/${area.slug}` },
              ]}
            />
          </div>
          <p className="text-[12px] font-medium tracking-wider text-white/80">
            {area.region} ／ {area.prefecture}
            {area.onsen && " ／ 温泉地"}
          </p>
          <h1 className="mt-2 text-[30px] font-bold leading-tight tracking-tight sm:text-[44px]">
            {area.title}のおすすめ宿
          </h1>
          <p className="mt-4 max-w-2xl text-[14px] leading-[1.9] text-white/90 sm:text-[15px]">{area.lead}</p>
        </div>
      </section>

      <main id="main" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <AdDisclosure />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
          {/* ------------------------------------------- 宿一覧 */}
          <section aria-labelledby="h-hotels" className="min-w-0">
            <SectionHeading
              id="h-hotels"
              eyebrow="Top rated"
              title={`${area.title}の口コミ評価ランキング`}
              description={
                <>
                  楽天トラベルで「{area.keyword}」を検索した結果のうち、口コミ10件以上の宿を評価の高い順に並べています。
                  順位は当サイトの独自評価ではありません。
                </>
              }
            />
            <DataNotice source={source} error={error} />
            {hotels.length > 0 ? (
              <HotelList hotels={hotels} idPrefix={area.slug} />
            ) : (
              source === "live" && (
                <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-[13px] text-ink-3">
                  条件に合う宿が見つかりませんでした。
                </p>
              )
            )}
          </section>

          {/* ------------------------------------------- サイド */}
          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-[14.5px] font-bold text-ink">{area.title}の宿選びのヒント</h2>
              <ul className="mt-3 space-y-3">
                {area.tips.map((tip) => (
                  <li key={tip} className="flex gap-2.5 text-[12.5px] leading-relaxed text-ink-2">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sea" aria-hidden />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="text-[14.5px] font-bold text-ink">ジャンル別ランキング</h2>
              <ul className="mt-3 space-y-1">
                {[
                  { href: "/#all", label: "🏨 総合ランキング" },
                  { href: "/#onsen", label: "♨️ 温泉宿ランキング" },
                  { href: "/#premium", label: "✨ 高級ホテル・旅館ランキング" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="block rounded-lg px-2 py-1.5 text-[13px] text-ink-2 hover:bg-sand hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>

        {/* ------------------------------------------- 関連エリア */}
        <section aria-labelledby="h-related" className="mt-16">
          <SectionHeading id="h-related" eyebrow="Explore more" title="ほかのエリアも見る" />
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {others.map((a) => (
              <AreaCard key={a.slug} area={a} size="sm" />
            ))}
          </div>
        </section>

        {hotels.length > 0 && source === "live" && (
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `${area.title}のおすすめ宿`,
              url: absoluteUrl(`/area/${area.slug}`),
              itemListElement: hotels.slice(0, 10).map((h) => ({
                "@type": "ListItem",
                position: h.rank,
                name: h.hotelName,
              })),
            }}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
