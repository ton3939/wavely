import { NEWS_DATA, KEYWORD_COLORS } from "@/lib/data";

export function NewsList() {
  return (
    <div>
      <h2 className="text-[15px] font-medium text-[#09090B] mb-4">
        ニュース
      </h2>
      <div>
        {NEWS_DATA.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-3.5 group"
            style={
              i > 0
                ? { borderTop: "1px solid #E4E4E7" }
                : undefined
            }
          >
            <span
              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                background: KEYWORD_COLORS[item.category] || "#6366F1",
              }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] text-[#27272A] leading-relaxed group-hover:text-[#09090B] transition-colors">
                {item.title}
              </p>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-[#A1A1AA]">
                <span>{item.source}</span>
                <span className="text-[#D4D4D8]">·</span>
                <span>{item.date}</span>
                <span className="text-[#D4D4D8]">·</span>
                <span style={{ color: KEYWORD_COLORS[item.category] || "#A1A1AA" }}>
                  {item.category}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
