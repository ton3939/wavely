import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AdDisclosure } from "@/components/ad-disclosure";
import { SITE, OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "運営者情報",
  alternates: { canonical: "/about" },
  description: `${SITE.name}の運営者情報と、掲載しているデータの出典について。`,
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-16">
        <h1 className="mb-8 text-[24px] font-bold text-ink">運営者情報</h1>

        <dl className="mb-12 space-y-4 text-[13px]">
          <div className="flex gap-6 border-b border-line pb-4">
            <dt className="w-28 shrink-0 text-ink-3">サイト名</dt>
            <dd className="text-ink">{SITE.name}</dd>
          </div>
          <div className="flex gap-6 border-b border-line pb-4">
            <dt className="w-28 shrink-0 text-ink-3">運営者</dt>
            <dd className="text-ink">{OPERATOR.name}</dd>
          </div>
          <div className="flex gap-6 border-b border-line pb-4">
            <dt className="w-28 shrink-0 text-ink-3">お問い合わせ</dt>
            <dd className="text-ink">{OPERATOR.contact}</dd>
          </div>
          <div className="flex gap-6 border-b border-line pb-4">
            <dt className="w-28 shrink-0 text-ink-3">開設</dt>
            <dd className="text-ink">{OPERATOR.established}</dd>
          </div>
        </dl>

        <h2 className="mb-3 text-[16px] font-bold text-ink">
          広告について
        </h2>
        <div className="mb-12">
          <AdDisclosure />
        </div>

        <h2 className="mb-3 text-[16px] font-bold text-ink">
          データの出典
        </h2>
        <ul className="mb-12 space-y-3 text-[13px] leading-relaxed text-ink-2">
          <li>
            <span className="text-ink">宿泊施設ランキング</span> —
            楽天ウェブサービス「楽天トラベルランキングAPI」より取得。順位・評価は
            楽天トラベル上の集計値であり、当サイト独自の評価ではありません。
          </li>
          <li>
            <span className="text-ink">エリア別のおすすめ宿</span> —
            楽天ウェブサービス「楽天トラベルキーワード検索API」でエリア名を検索した結果のうち、
            口コミ10件以上の宿を口コミ評価の高い順に並べ替えて掲載しています。
          </li>
          <li>
            <span className="text-ink">急上昇キーワード</span> — Google
            Trends が公開している RSS フィードより取得。
          </li>
          <li>
            <span className="text-ink">ニュース</span> —
            各媒体が公開している RSS
            フィードの見出しとリンクのみを掲載しています。本文は転載していません。記事の著作権は各媒体に帰属します。
          </li>
        </ul>

        <h2 className="mb-3 text-[16px] font-bold text-ink">免責事項</h2>
        <p className="text-[13px] leading-relaxed text-ink-2">
          掲載情報は取得時点のものであり、価格・空室状況・順位は変動します。
          予約前に必ず楽天トラベルの公式ページで最新情報をご確認ください。
          当サイトの情報に起因する損害について、運営者は責任を負いかねます。
        </p>
      </main>
      <Footer />
    </div>
  );
}
