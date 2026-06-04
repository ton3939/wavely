import { KEYWORD_COLORS } from "@/lib/data";

interface NewsItem {
  title: string;
  source: string;
  date: string;
  url: string;
  category: string;
}

export function NewsCard({ item }: { item: NewsItem }) {
  const color = KEYWORD_COLORS[item.category] || "#3B82F6";
  return (
    <a
      href={item.url}
      className="glass glass-hover rounded-xl p-5 block transition-all duration-300 group"
    >
      <div className="flex items-start gap-3">
        <div
          className="w-1 h-12 rounded-full shrink-0 mt-1"
          style={{ background: color }}
        />
        <div className="min-w-0">
          <h3 className="font-medium text-sm leading-relaxed text-slate-100 group-hover:text-white transition-colors line-clamp-2">
            {item.title}
          </h3>
          <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
            <span
              className="px-2 py-0.5 rounded-full text-[10px] font-medium"
              style={{
                background: `${color}15`,
                color,
              }}
            >
              {item.category}
            </span>
            <span>{item.source}</span>
            <span>•</span>
            <span>{item.date}</span>
          </div>
        </div>
      </div>
    </a>
  );
}
