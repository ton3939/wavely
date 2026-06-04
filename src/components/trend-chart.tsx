"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TREND_DATA, DEFAULT_KEYWORDS, KEYWORD_COLORS } from "@/lib/data";

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) {
  if (!active || !payload) return null;
  return (
    <div
      className="rounded-lg px-3 py-2.5"
      style={{
        background: "#18181B",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <p className="text-[11px] text-[#52525B] mb-1.5">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-[12px] leading-5">
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ background: entry.color }}
          />
          <span className="text-[#A1A1AA]">{entry.name}</span>
          <span className="ml-auto font-medium text-[#FAFAFA] tabular-nums pl-3">
            {entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TrendChart() {
  return (
    <section>
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-[15px] font-medium text-[#FAFAFA]">検索トレンド</h2>
        <div className="flex items-center gap-4 flex-wrap">
          {DEFAULT_KEYWORDS.map((kw) => (
            <div key={kw} className="flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-full"
                style={{ background: KEYWORD_COLORS[kw] }}
              />
              <span className="text-[11px] text-[#71717A]">{kw}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="rounded-xl p-4 sm:p-6"
        style={{
          background: "#111113",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <div className="overflow-x-auto -mx-2">
          <div className="min-w-[560px]">
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={TREND_DATA}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke="rgba(255,255,255,0.04)"
                  vertical={false}
                />
                <XAxis
                  dataKey="date"
                  tick={{ fill: "#52525B", fontSize: 11 }}
                  tickFormatter={(v: string) => {
                    const d = new Date(v);
                    return `${d.getMonth() + 1}/${d.getDate()}`;
                  }}
                  interval={13}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#52525B", fontSize: 11 }}
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  width={28}
                />
                <Tooltip content={<CustomTooltip />} />
                {DEFAULT_KEYWORDS.map((kw) => (
                  <Line
                    key={kw}
                    type="monotone"
                    dataKey={kw}
                    stroke={KEYWORD_COLORS[kw]}
                    strokeWidth={1.5}
                    dot={false}
                    activeDot={{ r: 3, strokeWidth: 0 }}
                  />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </section>
  );
}
