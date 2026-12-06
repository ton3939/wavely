import Link from "next/link";
import { SITE } from "@/lib/site";
import { areasByRegion } from "@/lib/areas";
import { AdDisclosure } from "./ad-disclosure";
import { Logo } from "./header";

/**
 * フッターに全エリアへのリンクを置く。
 * どのページからでもエリアページへ内部リンクが張られるので、
 * 検索エンジンがエリアページを見つけやすく、評価も伝わりやすくなる。
 */
export function Footer() {
  const groups = areasByRegion();
  return (
    <footer className="mt-24 border-t border-line bg-sand/60">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1fr_2fr]">
          <div>
            <Link href="/" aria-label={`${SITE.name} トップ`}>
              <Logo />
            </Link>
            <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-ink-2">{SITE.tagline}。楽天トラベルの口コミ評価をもとに、宿選びの最初の一歩をお手伝いします。</p>
          </div>

          <nav aria-label="エリア" className="grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4">
            {groups.map((g) => (
              <div key={g.region}>
                <p className="mb-2 text-[11px] font-bold tracking-wider text-ink-3">{g.region}</p>
                <ul className="space-y-1.5">
                  {g.areas.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/area/${a.slug}`} className="text-[12.5px] text-ink-2 hover:text-sea hover:underline">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="mt-10 space-y-4 border-t border-line pt-6">
          <AdDisclosure variant="inline" />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-ink-2">
            <Link href="/about" className="hover:text-ink">運営者情報</Link>
            <Link href="/privacy" className="hover:text-ink">プライバシーポリシー</Link>
            <a href="https://webservice.rakuten.co.jp/" target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              Supported by Rakuten Developers
            </a>
          </div>
          <p className="text-[11px] text-ink-3">© {new Date().getFullYear()} {SITE.name}</p>
        </div>
      </div>
    </footer>
  );
}
