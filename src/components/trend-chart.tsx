"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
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
    <div className="glass rounded-xl px-4 py-3 shadow-2xl">
      <p className="text-xs text-slate-400 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 text-sm">
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: entry.color }}
          />
          <span className="text-slate-300">{entry.name}</span>
          <span className="ml-auto font-semibold text-white">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

export function TrendChart() {
  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold">Google トレンド</h2>
          <p className="text-sm text-slate-400 mt-1">過去90日間の検索ボリューム推移</p>
        </div>
        <div className="flex gap-2">
          {["7D", "30D", "90D"].map((label) => (
            <button
              key={label}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                label === "90D"
                  ? "bg-electric/20 text-electric-light"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={360}>
        <LineChart data={TREND_DATA}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
          <XAxis
            dataKey="date"
            tick={{ fill: "#94A3B8", fontSize: 11 }}
            tickFormatter={(v: string) => {
              const d = new Date(v);
              return `${d.getMonth() + 1}/${d.getDate()}`;
            }}
            interval={13}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: "#94A3B8", fontSize: 11 }}
            domain={[0, 100]}
            axisLine={false}
            tickLine={false}
            width={30}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: 16 }}
            formatter={(value: string) => (
              <span className="text-sm text-slate-300">{value}</span>
            )}
          />
          {DEFAULT_KEYWORDS.map((kw) => (
            <Line
              key={kw}
              type="monotone"
              dataKey={kw}
              stroke={KEYWORD_COLORS[kw]}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0 }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
