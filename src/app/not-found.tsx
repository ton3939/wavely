import Link from "next/link";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AreaCard } from "@/components/ui";
import { AREAS } from "@/lib/areas";

export default function NotFound() {
  return (
    <div className="min-h-screen">
      <Header />
      <main id="main" className="mx-auto max-w-6xl px-4 pt-16 text-center sm:px-6">
        <p className="font-display text-[13px] font-bold tracking-[0.2em] text-sea">404</p>
        <h1 className="mt-2 text-[24px] font-bold text-ink">ページが見つかりませんでした</h1>
        <p className="mt-3 text-[13.5px] text-ink-2">URLが変わったか、ページが削除された可能性があります。</p>
        <Link href="/" className="mt-6 inline-flex rounded-full bg-sea px-5 py-2.5 text-[13px] font-bold text-white hover:bg-sea-deep">
          トップへ戻る
        </Link>
        <div className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-3 text-left md:grid-cols-4">
          {AREAS.slice(0, 4).map((a) => (
            <AreaCard key={a.slug} area={a} size="sm" />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
