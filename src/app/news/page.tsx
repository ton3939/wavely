import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { NewsList } from "@/components/news-list";
import { AreaCard, Breadcrumbs, SectionHeading } from "@/components/ui";
import { getNews } from "@/lib/feeds";
import { AREAS } from "@/lib/areas";

export const revalidate = 1800;

export const metadata: Metadata = {
  title: "観光・旅行ニュースまとめ",
  description:
    "トラベルボイス・TRAICY・タビリスの最新の観光・旅行ニュースの見出しを、30分ごとにまとめて掲載しています。",
  alternates: { canonical: "/news" },
};

export default async function NewsPage() {
  const items = await getNews(40);

  return (
    <div className="min-h-screen">
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <Breadcrumbs
          items={[
            { name: "トップ", href: "/" },
            { name: "ニュース", href: "/news" },
          ]}
        />
        <div className="grid gap-12 lg:grid-cols-[1fr_300px]">
          <div className="min-w-0">
            <SectionHeading
              as="h1"
              eyebrow="News"
              title="観光・旅行ニュース"
              description="各媒体のRSSから見出しのみを取得しています。本文は元記事でご覧ください。"
            />
            {items.length > 0 ? (
              <NewsList items={items} />
            ) : (
              <p className="rounded-xl border border-dashed border-line px-4 py-8 text-center text-[13px] text-ink-3">
                ニュースを取得できませんでした。時間をおいて再度お試しください。
              </p>
            )}
          </div>

          {/* ニュースを読みに来た人を宿探しへつなげる導線 */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <p className="mb-3 text-[14px] font-bold text-ink">旅先を探す</p>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
              {AREAS.slice(0, 4).map((a) => (
                <AreaCard key={a.slug} area={a} size="sm" />
              ))}
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
