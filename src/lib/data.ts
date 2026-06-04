export const DEFAULT_KEYWORDS = ["ホテル", "旅行", "温泉", "インバウンド", "民泊"];

function generateTrendData() {
  const data = [];
  const base: Record<string, number> = {
    ホテル: 65,
    旅行: 58,
    温泉: 45,
    インバウンド: 38,
    民泊: 30,
  };
  const now = new Date("2026-06-04");
  for (let i = 89; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().slice(0, 10);
    const entry: Record<string, string | number> = { date: dateStr };
    for (const kw of DEFAULT_KEYWORDS) {
      const b = base[kw];
      const seasonal = Math.sin((i / 90) * Math.PI * 2) * 10;
      const noise = (Math.random() - 0.5) * 12;
      const trend = ((90 - i) / 90) * 8;
      entry[kw] = Math.max(0, Math.min(100, Math.round(b + seasonal + noise + trend)));
    }
    data.push(entry);
  }
  return data;
}

export const TREND_DATA = generateTrendData();

export const NEWS_DATA = [
  {
    title: "インバウンド消費が過去最高を更新、2026年上半期で3.5兆円突破",
    source: "Travel Voice",
    date: "2026-06-03",
    url: "#",
    category: "インバウンド",
  },
  {
    title: "温泉地のサステナブル観光、環境省が新ガイドライン発表",
    source: "観光庁",
    date: "2026-06-02",
    url: "#",
    category: "温泉",
  },
  {
    title: "大手ホテルチェーン、AI活用でチェックイン時間を50%短縮",
    source: "TRAICY",
    date: "2026-06-02",
    url: "#",
    category: "ホテル",
  },
  {
    title: "民泊新法改正案、規制緩和で年間営業日数を拡大へ",
    source: "日経新聞",
    date: "2026-06-01",
    url: "#",
    category: "民泊",
  },
  {
    title: "夏の国内旅行予約が前年比120%、沖縄・北海道が人気",
    source: "Travel Voice",
    date: "2026-05-31",
    url: "#",
    category: "旅行",
  },
  {
    title: "訪日客向けデジタルパス、全国100施設で導入開始",
    source: "TRAICY",
    date: "2026-05-30",
    url: "#",
    category: "インバウンド",
  },
  {
    title: "地方温泉旅館、ワーケーション需要で稼働率回復",
    source: "観光経済新聞",
    date: "2026-05-29",
    url: "#",
    category: "温泉",
  },
  {
    title: "ホテル業界の人手不足、ロボット導入が加速",
    source: "Travel Voice",
    date: "2026-05-28",
    url: "#",
    category: "ホテル",
  },
];

export const WEEKLY_SUMMARY = `今週のホスピタリティ業界は、インバウンド消費の記録更新が最大のトピックです。2026年上半期の訪日外国人消費額は3.5兆円を突破し、特にアジア圏からの旅行者が増加しています。

温泉・旅行セグメントでは、サステナブル観光への関心が高まり、環境配慮型の宿泊施設への予約が前年比30%増。一方、ホテル業界ではAI・ロボット活用による業務効率化が本格化しています。

民泊市場は規制緩和の動きを受け、投資家の注目度が上昇中。キーワード「民泊」の検索ボリュームは先週比15%増加しました。`;

export const KEYWORD_COLORS: Record<string, string> = {
  ホテル: "#3B82F6",
  旅行: "#14B8A6",
  温泉: "#F59E0B",
  インバウンド: "#8B5CF6",
  民泊: "#EC4899",
};
