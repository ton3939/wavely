export const DEFAULT_KEYWORDS = ["ホテル", "旅行", "温泉", "インバウンド", "民泊"];

export const KEYWORD_COLORS: Record<string, string> = {
  ホテル: "#6366F1",
  旅行: "#0EA5E9",
  温泉: "#14B8A6",
  インバウンド: "#F59E0B",
  民泊: "#A78BFA",
};

export const KEYWORD_DESCRIPTIONS: Record<string, string> = {
  ホテル: "大手チェーンのAI導入加速、業務効率化がトレンド",
  旅行: "夏の予約が前年比120%、沖縄・北海道が牽引",
  温泉: "サステナブル観光への関心が高まり環境配慮型が人気",
  インバウンド: "上半期の消費額が3.5兆円を突破、過去最高を更新",
  民泊: "規制緩和の動きで投資家の注目度が上昇中",
};

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function generateTrendData() {
  const data = [];
  const base: Record<string, number> = {
    ホテル: 62,
    旅行: 55,
    温泉: 42,
    インバウンド: 35,
    民泊: 28,
  };

  for (let i = 89; i >= 0; i--) {
    const d = new Date("2026-06-04");
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const entry: Record<string, string | number> = { date: dateStr };

    for (const kw of DEFAULT_KEYWORDS) {
      const b = base[kw];
      const seasonal = Math.sin((i / 90) * Math.PI * 2) * 8;
      const noise = (seededRandom(i * 7 + kw.charCodeAt(0)) - 0.5) * 14;
      const trend = ((90 - i) / 90) * (kw === "インバウンド" ? 23 : 6);
      entry[kw] = Math.max(0, Math.min(100, Math.round(b + seasonal + noise + trend)));
    }
    data.push(entry);
  }
  return data;
}

export const TREND_DATA = generateTrendData();

export const WEEKLY_CHANGES: Record<string, number> = (() => {
  const latest = TREND_DATA[TREND_DATA.length - 1];
  const weekAgo = TREND_DATA[TREND_DATA.length - 8];
  const changes: Record<string, number> = {};
  for (const kw of DEFAULT_KEYWORDS) {
    changes[kw] = (latest[kw] as number) - (weekAgo[kw] as number);
  }
  return changes;
})();

export const NEWS_DATA = [
  {
    title: "インバウンド消費が過去最高を更新、2026年上半期で3.5兆円突破",
    source: "Travel Voice",
    date: "2026-06-03",
    category: "インバウンド",
  },
  {
    title: "温泉地のサステナブル観光、環境省が新ガイドライン発表",
    source: "観光庁",
    date: "2026-06-02",
    category: "温泉",
  },
  {
    title: "大手ホテルチェーン、AI活用でチェックイン時間を50%短縮",
    source: "TRAICY",
    date: "2026-06-02",
    category: "ホテル",
  },
  {
    title: "民泊新法改正案、規制緩和で年間営業日数を拡大へ",
    source: "日経新聞",
    date: "2026-06-01",
    category: "民泊",
  },
  {
    title: "夏の国内旅行予約が前年比120%、沖縄・北海道が人気",
    source: "Travel Voice",
    date: "2026-05-31",
    category: "旅行",
  },
  {
    title: "訪日客向けデジタルパス、全国100施設で導入開始",
    source: "TRAICY",
    date: "2026-05-30",
    category: "インバウンド",
  },
  {
    title: "地方温泉旅館、ワーケーション需要で稼働率回復",
    source: "観光経済新聞",
    date: "2026-05-29",
    category: "温泉",
  },
  {
    title: "ホテル業界の人手不足、ロボット導入が加速",
    source: "Travel Voice",
    date: "2026-05-28",
    category: "ホテル",
  },
  {
    title: "観光DX推進、自治体向け補助金の申請受付開始",
    source: "観光庁",
    date: "2026-05-27",
    category: "旅行",
  },
  {
    title: "LCC各社が夏ダイヤ増便、地方空港路線も拡充",
    source: "Aviation Wire",
    date: "2026-05-26",
    category: "旅行",
  },
];
