import { NEWS_DATA, KEYWORD_COLORS } from "@/lib/data";

export function NewsList() {
  return (
    <div>
      <h2 className="text-[15px] font-medium text-[#FAFAFA] mb-4">
        ニュース
      </h2>
      <div>
        {NEWS_DATA.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-3.5 group"
            style={
              i > 0
                ? { borderTop: "1px solid rgba(255,255,255,0.06)" }
                : undefined
            }
          >
            <span
              className="mt-2 w-1.5 h-1.5 rounded-full shrink-0"
              style={{
                background:
                  KEYWORD_COLORS[item.category] || "#6366F1",
              }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-[13px] text-[#E4E4E7] leading-relaxed group-hover:text-[#FAFAFA] transition-colors">
                {item.title}
              </p>
              <div className="flex items-center gap-2 mt-1 text-[11px] text-[#52525B]">
                <span>{item.source}</span>
                <span className="text-[#3F3F46]">·</span>
                <span>{item.date}</span>
                <span className="text-[#3F3F46]">·</span>
                <span style={{ color: KEYWORD_COLORS[item.category] || "#52525B" }}>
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
