import Link from "next/link";
import { SITE } from "@/lib/site";

const NAV = [
  { href: "/#ranking", label: "ランキング", short: "ランキング" },
  { href: "/area", label: "エリアから探す", short: "エリア" },
  { href: "/news", label: "ニュース", short: "ニュース" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sea text-white">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M2 14c2.5-3.5 5-3.5 7 0s4.5 3.5 7 0 4.5-3.5 6 0" />
          <path d="M2 9c2.5-3.5 5-3.5 7 0s4.5 3.5 7 0 4.5-3.5 6 0" opacity=".5" />
        </svg>
      </span>
      <span className="font-display text-[17px] font-bold tracking-tight text-ink">{SITE.name}</span>
    </span>
  );
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6">
        <Link href="/" aria-label={`${SITE.name} トップ`}>
          <Logo />
        </Link>
        <nav aria-label="メイン" className="flex items-center gap-0.5 sm:gap-1">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[12.5px] font-medium text-ink-2 transition hover:bg-sand hover:text-ink sm:px-3.5 sm:text-[13px]"
            >
              <span className="sm:hidden">{item.short}</span>
              <span className="hidden sm:inline">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
