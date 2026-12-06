import type { Hotel } from "@/lib/rakuten";

/* -------------------------------------------------------------------------- */
/* 小さな部品                                                                  */
/* -------------------------------------------------------------------------- */

export function Stars({ score, size = "sm" }: { score: number; size?: "sm" | "md" }) {
  if (!score) return null;
  const pct = Math.max(0, Math.min(100, (score / 5) * 100));
  const text = size === "md" ? "text-[15px]" : "text-[12px]";
  return (
    <span className="inline-flex items-center gap-1.5" aria-label={`評価 ${score.toFixed(2)} / 5`}>
      <span className={`relative inline-block leading-none tracking-[0.05em] ${text}`} aria-hidden>
        <span className="text-line">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden text-gold" style={{ width: `${pct}%` }}>
          ★★★★★
        </span>
      </span>
      <span className={`font-display font-semibold tabular-nums text-ink ${size === "md" ? "text-[15px]" : "text-[13px]"}`}>
        {score.toFixed(2)}
      </span>
    </span>
  );
}

const MEDAL: Record<number, string> = {
  1: "bg-gold text-white",
  2: "bg-silver text-white",
  3: "bg-bronze text-white",
};

export function RankBadge({ rank, size = "md" }: { rank: number; size?: "md" | "lg" }) {
  const cls = MEDAL[rank] ?? "bg-ink text-white";
  const dim = size === "lg" ? "h-10 w-10 text-[17px]" : "h-7 w-7 text-[13px]";
  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full font-display font-bold tabular-nums shadow-sm ring-2 ring-white ${dim} ${cls}`}
    >
      {rank}
    </span>
  );
}

function yen(n: number) {
  return `¥${n.toLocaleString("ja-JP")}`;
}

function Thumb({
  hotel,
  className,
  large = false,
}: {
  hotel: Hotel;
  className: string;
  large?: boolean;
}) {
  const src = large ? hotel.hotelImageUrl || hotel.hotelThumbnailUrl : hotel.hotelThumbnailUrl || hotel.hotelImageUrl;
  if (!src) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-gradient-to-br from-sea-soft to-sand`}
        aria-hidden
      >
        <svg viewBox="0 0 48 24" className="w-1/3 max-w-16 text-sea/30" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <path d="M2 14c4-6 8-6 11 0s7 6 11 0 8-6 11 0 7 6 11 0" />
        </svg>
      </div>
    );
  }
  return (
    // 楽天配信の画像をそのまま参照する（再配布・保存はしない）
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt="" loading="lazy" decoding="async" className={`${className} bg-sand object-cover`} />
  );
}

function bookingUrl(h: Hotel) {
  return h.planListUrl || h.hotelInformationUrl;
}

/* -------------------------------------------------------------------------- */
/* 1〜3位：写真大きめのカード                                                  */
/* -------------------------------------------------------------------------- */

export function FeaturedHotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <li className="@container group relative overflow-hidden rounded-2xl border border-line bg-surface shadow-card transition duration-300 hover:-translate-y-0.5 hover:shadow-lift">
     {/* 幅に余裕があるとき（1列表示）は写真を左に置いた横長カードになる */}
     <div className="flex h-full flex-col @lg:flex-row">
      <div className="relative overflow-hidden @lg:w-[42%] @lg:shrink-0">
        <Thumb hotel={hotel} large className="aspect-[16/10] w-full transition duration-500 group-hover:scale-[1.02] @lg:aspect-auto @lg:h-full @lg:min-h-52" />
        <div className="absolute left-3 top-3">
          <RankBadge rank={hotel.rank} size="lg" />
        </div>
        {hotel.middleClassName && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-ink-2 backdrop-blur">
            {hotel.middleClassName}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-[16px] font-bold leading-snug text-ink">
          <a
            href={bookingUrl(hotel)}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-sea-deep"
          >
            {hotel.hotelName}
          </a>
        </h3>

        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Stars score={hotel.reviewAverage} size="md" />
          {hotel.reviewCount > 0 && (
            <span className="text-[12px] tabular-nums text-ink-3">
              口コミ {hotel.reviewCount.toLocaleString("ja-JP")}件
            </span>
          )}
        </div>

        {hotel.userReview && (
          <blockquote className="mt-3 line-clamp-3 border-l-2 border-sea/30 pl-3 text-[12.5px] leading-relaxed text-ink-2">
            {hotel.userReview}
          </blockquote>
        )}

        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          {hotel.minCharge > 0 ? (
            <p className="whitespace-nowrap text-[11px] text-ink-3">
              最安
              <span className="ml-1 font-display text-[18px] font-bold tabular-nums text-ink">
                {yen(hotel.minCharge)}
              </span>
              〜
            </p>
          ) : (
            <span />
          )}
          <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-sea px-4 py-2 text-[12.5px] font-bold text-white transition group-hover:bg-sea-deep">
            空室・料金を見る
            <Arrow />
          </span>
        </div>
      </div>
     </div>
    </li>
  );
}

/* -------------------------------------------------------------------------- */
/* 4位以降：横長のコンパクトな行                                                */
/* -------------------------------------------------------------------------- */

export function HotelRow({ hotel }: { hotel: Hotel }) {
  return (
    <li className="group relative flex items-center gap-3 rounded-xl border border-line bg-surface p-3 transition hover:border-sea/40 hover:shadow-card sm:gap-4">
      <span className="w-6 shrink-0 text-center font-display text-[15px] font-bold tabular-nums text-ink-3 group-hover:text-sea">
        {hotel.rank}
      </span>
      <Thumb hotel={hotel} className="h-16 w-16 shrink-0 rounded-lg sm:h-[72px] sm:w-[72px]" />
      <div className="min-w-0 flex-1">
        <h3 className="line-clamp-2 text-[13.5px] font-bold leading-snug text-ink">
          <a
            href={bookingUrl(hotel)}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="after:absolute after:inset-0 after:content-[''] group-hover:text-sea-deep"
          >
            {hotel.hotelName}
          </a>
        </h3>
        <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11.5px] text-ink-3">
          <Stars score={hotel.reviewAverage} />
          {hotel.reviewCount > 0 && (
            <span className="tabular-nums">口コミ{hotel.reviewCount.toLocaleString("ja-JP")}件</span>
          )}
          {hotel.middleClassName && <span>{hotel.middleClassName}</span>}
          {hotel.minCharge > 0 && (
            <span className="font-medium tabular-nums text-ink-2">最安 {yen(hotel.minCharge)}〜</span>
          )}
        </div>
      </div>
      <span className="hidden shrink-0 text-ink-3 transition group-hover:translate-x-0.5 group-hover:text-sea sm:block">
        <Arrow />
      </span>
    </li>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
