import Link from "next/link";
import type { DataSource } from "@/lib/hotels";
import type { Area } from "@/lib/areas";
import { absoluteUrl } from "@/lib/site";

/* -------------------------------------------------------------------------- */
/* 見出し                                                                      */
/* -------------------------------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  description,
  aside,
  as: Tag = "h2",
  id,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  aside?: React.ReactNode;
  as?: "h1" | "h2";
  id?: string;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-1.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-sea">{eyebrow}</p>
        )}
        <Tag id={id} className="text-[21px] font-bold leading-tight tracking-tight text-ink sm:text-[24px]">
          {title}
        </Tag>
        {description && <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-ink-2">{description}</p>}
      </div>
      {aside && <div className="shrink-0 text-[12px] text-ink-3">{aside}</div>}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* データ取得状態の案内                                                         */
/* -------------------------------------------------------------------------- */

export function DataNotice({ source, error }: { source: DataSource; error?: string }) {
  if (source === "live") return null;

  if (source === "sample") {
    return (
      <div className="mb-6 rounded-xl border border-dashed border-sun/40 bg-sun-soft px-4 py-3 text-[12px] leading-relaxed text-ink-2">
        <strong className="mr-1 text-sun">開発用サンプル表示中</strong>
        楽天APIが未設定のため、デザイン確認用の架空データを表示しています。
        本番ビルドでは表示されません（README の手順でAPIキーを設定してください）。
      </div>
    );
  }

  return (
    <div className="mb-6 rounded-xl border border-line bg-surface p-5">
      <p className="text-[14px] font-bold text-ink">
        {source === "unconfigured" ? "ただいま準備中です" : "情報を取得できませんでした"}
      </p>
      <p className="mt-1.5 text-[12.5px] leading-relaxed text-ink-2">
        {source === "unconfigured"
          ? "宿の情報は近日公開予定です。しばらくお待ちください。"
          : "時間をおいて再度アクセスしてください。最新の情報は楽天トラベルでもご確認いただけます。"}
      </p>
      {error && process.env.NODE_ENV !== "production" && (
        <p className="mt-2 break-all text-[11px] text-ink-3">詳細: {error}</p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* エリアカード                                                                 */
/* -------------------------------------------------------------------------- */

export function AreaCard({ area, size = "md" }: { area: Area; size?: "md" | "sm" }) {
  const [from, to] = area.tone;
  return (
    <Link
      href={`/area/${area.slug}`}
      className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl text-white shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift ${
        size === "sm" ? "min-h-[104px] p-3.5" : "min-h-[148px] p-4"
      }`}
      style={{ background: `linear-gradient(150deg, ${from} 0%, ${to} 100%)` }}
    >
      {/* 波の模様 */}
      <svg
        viewBox="0 0 200 60"
        className="absolute -right-6 top-3 w-40 text-white/15 transition duration-500 group-hover:translate-x-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        aria-hidden
      >
        <path d="M0 20c15-14 30-14 45 0s30 14 45 0 30-14 45 0 30 14 45 0" />
        <path d="M0 40c15-14 30-14 45 0s30 14 45 0 30-14 45 0 30 14 45 0" />
      </svg>
      <span className="relative text-[10.5px] font-medium tracking-wider text-white/80">
        {area.prefecture}
        {area.onsen && " ・ 温泉"}
      </span>
      <span className={`relative mt-0.5 font-bold leading-tight ${size === "sm" ? "text-[16px]" : "text-[20px]"}`}>
        {area.title}
      </span>
      <span className="relative mt-1 inline-flex items-center gap-1 text-[11.5px] text-white/85">
        おすすめの宿を見る
        <span className="transition group-hover:translate-x-0.5">→</span>
      </span>
    </Link>
  );
}

/* -------------------------------------------------------------------------- */
/* パンくず + 構造化データ                                                      */
/* -------------------------------------------------------------------------- */

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <>
      <nav aria-label="パンくずリスト" className="mb-5 text-[12px] text-ink-3">
        <ol className="flex flex-wrap items-center gap-1.5">
          {items.map((item, i) => (
            <li key={item.href} className="flex items-center gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              {i < items.length - 1 ? (
                <Link href={item.href} className="hover:text-sea hover:underline">
                  {item.name}
                </Link>
              ) : (
                <span className="text-ink-2" aria-current="page">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: absoluteUrl(item.href),
          })),
        }}
      />
    </>
  );
}

/** 検索結果でリッチリザルト（パンくず・リスト）を出すための構造化データ */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify の出力に </script> が混ざらないよう < をエスケープする
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
