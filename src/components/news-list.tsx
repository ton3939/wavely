import type { NewsItem } from "@/lib/feeds";

const SOURCE_TONE: Record<string, string> = {
  トラベルボイス: "bg-sea-soft text-sea-deep",
  TRAICY: "bg-sun-soft text-sun",
  タビリス: "bg-sand text-ink-2",
};

function dayKey(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "日付不明";
  return d.toLocaleDateString("ja-JP", { month: "long", day: "numeric", weekday: "short", timeZone: "Asia/Tokyo" });
}

function timeOf(date: string) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleTimeString("ja-JP", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Tokyo" });
}

/** 日付ごとにまとめて表示する。見出し＋出典＋元記事へのリンクのみ（本文は転載しない） */
export function NewsList({ items }: { items: NewsItem[] }) {
  const groups = new Map<string, NewsItem[]>();
  for (const item of items) {
    const k = dayKey(item.date);
    groups.set(k, [...(groups.get(k) ?? []), item]);
  }

  return (
    <div className="space-y-10">
      {[...groups.entries()].map(([day, list]) => (
        <section key={day}>
          <h2 className="mb-3 flex items-center gap-3 text-[13px] font-bold text-ink-2">
            {day}
            <span className="h-px flex-1 bg-line" />
          </h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface">
            {list.map((item) => (
              <li key={item.link}>
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 px-4 py-4 transition hover:bg-paper sm:px-5"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium leading-relaxed text-ink group-hover:text-sea-deep">
                      {item.title}
                    </span>
                    <span className="mt-1.5 flex items-center gap-2 text-[11.5px] text-ink-3">
                      <span className={`rounded px-1.5 py-0.5 text-[10.5px] font-bold ${SOURCE_TONE[item.source] ?? "bg-sand text-ink-2"}`}>
                        {item.source}
                      </span>
                      <span className="tabular-nums">{timeOf(item.date)}</span>
                    </span>
                  </span>
                  <svg viewBox="0 0 16 16" className="mt-1.5 h-3.5 w-3.5 shrink-0 text-ink-3 group-hover:text-sea" fill="none" stroke="currentColor" strokeWidth="2" aria-label="外部サイト">
                    <path d="M6 3h7v7M13 3L5 11" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
