import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SITE, OPERATOR } from "@/lib/site";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  alternates: { canonical: "/privacy" },
  description: `${SITE.name}における個人情報・Cookieの取り扱いについて。`,
};

const SECTIONS = [
  {
    heading: "アクセス解析について",
    body: "当サイトでは、サイトの利用状況を把握するためアクセス解析ツールを利用する場合があります。これらのツールはCookieを使用してデータを収集しますが、個人を特定する情報は含まれません。Cookieの利用はブラウザの設定から無効化できます。",
  },
  {
    heading: "アフィリエイトプログラムについて",
    body: "当サイトは楽天グループ株式会社が提供する「楽天アフィリエイト」に参加しています。当サイト経由で商品・サービスの申込があった場合、運営者が報酬を受け取ることがあります。この際、楽天側のCookieを通じて訪問履歴が記録されることがありますが、氏名や住所などの個人情報は当サイトでは取得していません。",
  },
  {
    heading: "第三者へのデータ提供",
    body: "運営者が取得した情報を、本人の同意なく第三者へ販売・提供することはありません。ただし法令に基づく開示請求があった場合はこの限りではありません。",
  },
  {
    heading: "免責事項",
    body: "当サイトから移動した先のサイトで提供される情報・サービスについて、当サイトは一切の責任を負いません。リンク先のプライバシーポリシーは各サイトにてご確認ください。",
  },
  {
    heading: "本ポリシーの変更",
    body: "本ポリシーの内容は、必要に応じて予告なく変更されることがあります。変更後の内容は当ページに掲載した時点で効力を生じるものとします。",
  },
];

export default function PrivacyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main" className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-16">
        <h1 className="mb-2 text-[24px] font-bold text-ink">
          プライバシーポリシー
        </h1>
        <p className="mb-12 text-[12px] text-ink-3">
          {SITE.name}（以下「当サイト」）における個人情報の取り扱いについて、
          以下のとおり定めます。
        </p>

        <div className="space-y-8">
          {SECTIONS.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-2 text-[14px] font-medium text-ink">
                {section.heading}
              </h2>
              <p className="text-[13px] leading-relaxed text-ink-2">
                {section.body}
              </p>
            </section>
          ))}

          <section>
            <h2 className="mb-2 text-[14px] font-medium text-ink">
              お問い合わせ
            </h2>
            <p className="text-[13px] leading-relaxed text-ink-2">
              本ポリシーに関するお問い合わせは {OPERATOR.contact} までご連絡ください。
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
