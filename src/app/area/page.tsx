import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AreaCard, Breadcrumbs, SectionHeading } from "@/components/ui";
import { AREAS, areasByRegion } from "@/lib/areas";

export const metadata: Metadata = {
  title: "エリアから宿を探す｜人気の温泉地・観光地のおすすめ宿",
  description: `箱根・熱海・京都・草津・別府など人気${AREAS.length}エリアの宿を、楽天トラベルの口コミ評価順にまとめています。行き先が決まったら、エリアごとに比べて選べます。`,
  alternates: { canonical: "/area" },
};

export default function AreaIndexPage() {
  const groups = areasByRegion();
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-12">
        <Breadcrumbs
          items={[
            { name: "トップ", href: "/" },
            { name: "エリアから探す", href: "/area" },
          ]}
        />
        <SectionHeading
          as="h1"
          eyebrow="By destination"
          title="エリアから宿を探す"
          description="人気の温泉地・観光地ごとに、楽天トラベルで口コミ評価の高い宿を並べています。エリアの特徴と宿選びのヒントもあわせてどうぞ。"
        />

        <div className="mt-10 space-y-12">
          {groups.map((g) => (
            <section key={g.region} aria-labelledby={`r-${g.region}`}>
              <h2 id={`r-${g.region}`} className="mb-4 flex items-center gap-3 text-[15px] font-bold text-ink">
                {g.region}
                <span className="h-px flex-1 bg-line" />
              </h2>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
                {g.areas.map((a) => (
                  <AreaCard key={a.slug} area={a} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
