import type { Hotel } from "@/lib/rakuten";
import { FeaturedHotelCard, HotelRow } from "./hotel-card";

/**
 * 1〜3位は写真つきの大きなカード、4〜10位は一覧、11位以降は折りたたみ。
 * 上位ほど目立たせつつ、長いリストでページが間延びしないようにする。
 */
export function HotelList({ hotels, idPrefix }: { hotels: Hotel[]; idPrefix: string }) {
  const top = hotels.slice(0, 3);
  const mid = hotels.slice(3, 10);
  const rest = hotels.slice(10);

  return (
    // 置かれた場所の幅（トップは全幅、エリアページはサイドバー付き）に合わせて
    // レイアウトを変えるため、画面幅ではなくコンテナ幅で切り替える
    <div className="@container">
      <ol className="grid gap-4 @3xl:grid-cols-3">
        {top.map((h) => (
          <FeaturedHotelCard key={`${idPrefix}-${h.hotelNo}-${h.rank}`} hotel={h} />
        ))}
      </ol>

      {mid.length > 0 && (
        <ol className="mt-4 grid gap-2.5 @2xl:grid-cols-2" start={4}>
          {mid.map((h) => (
            <HotelRow key={`${idPrefix}-${h.hotelNo}-${h.rank}`} hotel={h} />
          ))}
        </ol>
      )}

      {rest.length > 0 && (
        <details className="group/more mt-2.5">
          <summary className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-line py-3 text-[13px] font-medium text-ink-2 transition hover:border-sea/50 hover:text-sea">
            <span className="group-open/more:hidden">11位〜{hotels.length}位を見る</span>
            <span className="hidden group-open/more:inline">閉じる</span>
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition group-open/more:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M3 6l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </summary>
          <ol className="mt-2.5 grid gap-2.5 @2xl:grid-cols-2" start={11}>
            {rest.map((h) => (
              <HotelRow key={`${idPrefix}-${h.hotelNo}-${h.rank}`} hotel={h} />
            ))}
          </ol>
        </details>
      )}
    </div>
  );
}
