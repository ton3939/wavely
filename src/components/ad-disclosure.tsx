import { AD_DISCLOSURE } from "@/lib/site";

/**
 * ステマ規制（景品表示法 第5条第3号／2023年10月施行）対応。
 * アフィリエイトリンクを含むページでは、広告であることを
 * 一般消費者が明瞭に認識できる形で表示する義務がある。
 * そのため「目立たない場所に小さく」ではなく、ランキングの直前に置く。
 */
export function AdDisclosure({ variant = "banner" }: { variant?: "banner" | "inline" }) {
  if (variant === "inline") {
    return <p className="text-[11.5px] leading-relaxed text-ink-3">{AD_DISCLOSURE}</p>;
  }

  return (
    <p className="flex items-start gap-2.5 rounded-xl border border-line bg-surface px-4 py-3 text-[12px] leading-relaxed text-ink-2">
      <span className="mt-px shrink-0 rounded bg-ink px-1.5 py-0.5 font-display text-[10px] font-bold tracking-wider text-white">
        PR
      </span>
      {AD_DISCLOSURE}
    </p>
  );
}
