"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Activity, Tags } from "lucide-react";

const NAV = [
  { href: "/", label: "ダッシュボード", icon: Activity },
  { href: "/keywords", label: "キーワード管理", icon: Tags },
];

export function Header() {
  const pathname = usePathname();
  return (
    <header className="glass sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-electric to-teal flex items-center justify-center">
            <span className="text-white text-sm font-bold">W</span>
          </div>
          <span className="text-lg font-bold gradient-text">Wavely</span>
        </Link>
        <nav className="flex gap-1">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-electric/15 text-electric-light"
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
