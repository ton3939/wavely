/**
 * ページから使うデータ取得の窓口。
 *
 * 楽天APIが未設定のとき:
 *   - 本番 (NODE_ENV=production) … 何も出さず、設定を促す案内だけを表示する
 *   - 開発 (npm run dev)          … デザイン確認用のサンプルを「サンプル」と明示して表示する
 *
 * サンプルは架空の宿で、本番ビルドでは絶対に表示されない。
 * 実在しない数値を本番に出すと景品表示法上の問題になりうるため、この分岐は崩さないこと。
 */

import type { Genre, Hotel, Ranking } from "./rakuten";
import { fetchRankings, hasAffiliateId, isRakutenConfigured, searchHotelsByKeyword } from "./rakuten";
import type { Area } from "./areas";

export type DataSource = "live" | "sample" | "unconfigured" | "error";

export interface Loaded<T> {
  data: T;
  source: DataSource;
  error?: string;
}

const isDev = process.env.NODE_ENV !== "production";

if (isRakutenConfigured() && !hasAffiliateId()) {
  // 訪問者に見せる話ではないので、画面ではなくサーバーログで知らせる
  console.warn(
    "[wavely] RAKUTEN_AFFILIATE_ID が未設定です。リンクは通常URLのままで、予約が発生しても報酬は入りません。"
  );
}

export async function loadRankings(): Promise<Loaded<Ranking[]>> {
  if (isRakutenConfigured()) {
    try {
      return { data: await fetchRankings(), source: "live" };
    } catch (e) {
      console.error("楽天ランキング取得に失敗:", e);
      return { data: [], source: "error", error: String(e) };
    }
  }
  if (isDev) return { data: sampleRankings(), source: "sample" };
  return { data: [], source: "unconfigured" };
}

export async function loadAreaHotels(area: Area): Promise<Loaded<Hotel[]>> {
  if (isRakutenConfigured()) {
    try {
      return { data: await searchHotelsByKeyword(area.keyword), source: "live" };
    } catch (e) {
      console.error(`エリア「${area.name}」の取得に失敗:`, e);
      return { data: [], source: "error", error: String(e) };
    }
  }
  if (isDev) return { data: sampleHotels(area.name, 12, true), source: "sample" };
  return { data: [], source: "unconfigured" };
}

/* ---------------- 開発用サンプル（本番では使われない） ---------------- */

const SAMPLE_NAMES = [
  "湯けむりの宿 しずく",
  "海辺のホテル あおなぎ",
  "森の離れ こもれび",
  "旅籠 つきあかり",
  "リゾート ひだまり",
  "料理旅館 はなぶさ",
  "ホテル ミナトテラス",
  "山あいの宿 せせらぎ",
  "温泉旅館 ゆずりは",
  "ザ・ベイサイド ステイ",
  "宿 かざはな",
  "ホテル ルリカケ",
];

const SAMPLE_AREAS = ["箱根", "熱海", "草津", "京都", "別府", "由布院", "金沢", "伊豆"];

const SAMPLE_REVIEWS = [
  "（サンプル）部屋からの眺めがよく、夕食も一品ずつ温かい状態で出てきて満足でした。",
  "（サンプル）スタッフの対応が丁寧で、子ども連れでも安心して過ごせました。",
  "（サンプル）露天風呂が広く、夜は星がきれいに見えました。また来たいです。",
  "（サンプル）駅から近くて便利。朝食のバイキングの品数が多かったです。",
];

function sampleHotels(areaName: string | null, count: number, withCharge: boolean): Hotel[] {
  return Array.from({ length: count }, (_, i) => ({
    rank: i + 1,
    hotelNo: 900000 + i,
    hotelName: `${SAMPLE_NAMES[i % SAMPLE_NAMES.length]}`,
    middleClassName: areaName ?? SAMPLE_AREAS[i % SAMPLE_AREAS.length],
    userReview: SAMPLE_REVIEWS[i % SAMPLE_REVIEWS.length],
    reviewCount: 1840 - i * 117,
    reviewAverage: Math.round((4.82 - i * 0.04) * 100) / 100,
    hotelInformationUrl: "https://travel.rakuten.co.jp/",
    planListUrl: "https://travel.rakuten.co.jp/",
    checkAvailableUrl: "https://travel.rakuten.co.jp/",
    reviewUrl: "https://travel.rakuten.co.jp/",
    hotelImageUrl: "",
    hotelThumbnailUrl: "",
    minCharge: withCharge ? 9800 + ((i * 3700) % 28000) : 0,
    address: areaName ? `（サンプル住所）${areaName}` : "",
    access: withCharge ? "（サンプル）最寄り駅から徒歩約8分／送迎あり" : "",
  }));
}

function sampleRankings(): Ranking[] {
  const genres: Genre[] = ["all", "onsen", "premium"];
  return genres.map((genre) => ({
    genre,
    title: genre,
    lastBuildDate: "サンプル",
    hotels: sampleHotels(null, 20, false),
  }));
}
