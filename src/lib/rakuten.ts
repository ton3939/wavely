/**
 * 楽天トラベルランキングAPI クライアント
 * https://webservice.rakuten.co.jp/documentation/hotel-ranking
 *
 * 必要な環境変数:
 *   RAKUTEN_APP_ID       アプリID（必須）
 *   RAKUTEN_ACCESS_KEY   アクセスキー（必須）
 *   RAKUTEN_AFFILIATE_ID アフィリエイトID（任意・これが無いと収益は発生しない）
 */

const ENDPOINT =
  "https://openapi.rakuten.co.jp/engine/api/Travel/HotelRanking/20170426";

const KEYWORD_ENDPOINT =
  "https://openapi.rakuten.co.jp/engine/api/Travel/KeywordHotelSearch/20170426";

export type Genre = "all" | "onsen" | "premium";

export const GENRE_LABELS: Record<Genre, string> = {
  all: "総合",
  onsen: "温泉宿",
  premium: "高級ホテル・旅館",
};

export const GENRE_TAGLINES: Record<Genre, string> = {
  all: "楽天トラベルで今いちばん評価されている宿",
  onsen: "湯めぐりで選ばれている温泉宿",
  premium: "特別な一泊のための高級宿",
};

export interface Hotel {
  rank: number;
  hotelNo: number;
  hotelName: string;
  middleClassName: string;
  userReview: string;
  reviewCount: number;
  reviewAverage: number;
  hotelInformationUrl: string;
  planListUrl: string;
  checkAvailableUrl: string;
  reviewUrl: string;
  hotelImageUrl: string;
  hotelThumbnailUrl: string;
  /** 最安料金（円）。ランキングAPIには含まれないため 0 のことがある */
  minCharge: number;
  /** 所在地（都道府県＋市区町村）。キーワード検索APIのみ */
  address: string;
  /** アクセス情報。キーワード検索APIのみ */
  access: string;
}

export interface Ranking {
  genre: Genre;
  title: string;
  lastBuildDate: string;
  hotels: Hotel[];
}

export function isRakutenConfigured(): boolean {
  return Boolean(process.env.RAKUTEN_APP_ID && process.env.RAKUTEN_ACCESS_KEY);
}

export function hasAffiliateId(): boolean {
  return Boolean(process.env.RAKUTEN_AFFILIATE_ID);
}

function num(v: unknown, fallback = 0): number {
  const n = typeof v === "number" ? v : parseFloat(String(v ?? ""));
  return Number.isFinite(n) ? n : fallback;
}

function str(v: unknown): string {
  return v == null ? "" : String(v);
}

/**
 * 楽天APIは formatVersion によって配列のネストが変わる（1: {hotel:{...}} 包み、2: 素の配列）。
 * どちらで返ってきても壊れないように、包みを剥がしてから読む。
 */
function unwrap(node: unknown, key: string): unknown {
  if (node && typeof node === "object" && key in (node as object)) {
    return (node as Record<string, unknown>)[key];
  }
  return node;
}

function parseHotel(raw: unknown): Hotel | null {
  const h = unwrap(raw, "hotel") as Record<string, unknown> | null;
  if (!h || typeof h !== "object") return null;
  const name = str(h.hotelName);
  if (!name) return null;

  return {
    rank: num(h.rank),
    hotelNo: num(h.hotelNo),
    hotelName: name,
    middleClassName: str(h.middleClassName),
    userReview: str(h.userReview),
    reviewCount: num(h.reviewCount),
    reviewAverage: num(h.reviewAverage),
    hotelInformationUrl: str(h.hotelInformationUrl),
    planListUrl: str(h.planListUrl),
    checkAvailableUrl: str(h.checkAvailableUrl),
    reviewUrl: str(h.reviewUrl),
    hotelImageUrl: str(h.hotelImageUrl),
    hotelThumbnailUrl: str(h.hotelThumbnailUrl),
    minCharge: num(h.hotelMinCharge),
    address: str(h.address1) + str(h.address2),
    access: str(h.access),
  };
}

function parseRankings(payload: unknown): Ranking[] {
  const root = payload as Record<string, unknown> | null;
  const rankingsRaw = root?.Rankings;
  if (!Array.isArray(rankingsRaw)) return [];

  const out: Ranking[] = [];
  for (const entry of rankingsRaw) {
    const r = unwrap(entry, "Ranking") as Record<string, unknown> | null;
    if (!r || typeof r !== "object") continue;

    const hotelsRaw = Array.isArray(r.hotels) ? r.hotels : [];
    const hotels = hotelsRaw
      .map(parseHotel)
      .filter((h): h is Hotel => h !== null)
      .sort((a, b) => a.rank - b.rank);

    if (hotels.length === 0) continue;

    out.push({
      genre: (str(r.genre) || "all") as Genre,
      title: str(r.title),
      lastBuildDate: str(r.lastBuildDate),
      hotels,
    });
  }
  return out;
}

/**
 * ランキングを取得する。
 * affiliateId を渡すと、返ってくる各URLがアフィリエイトURLになる（＝収益が発生する）。
 */
export async function fetchRankings(
  genres: Genre[] = ["all", "onsen", "premium"]
): Promise<Ranking[]> {
  const appId = process.env.RAKUTEN_APP_ID;
  const accessKey = process.env.RAKUTEN_ACCESS_KEY;
  const affiliateId = process.env.RAKUTEN_AFFILIATE_ID;

  if (!appId || !accessKey) {
    throw new Error(
      "RAKUTEN_APP_ID / RAKUTEN_ACCESS_KEY が未設定です。README の手順を参照してください。"
    );
  }

  const params = new URLSearchParams({
    applicationId: appId,
    accessKey,
    format: "json",
    formatVersion: "2",
    carrier: "0",
    genre: genres.join(","),
  });
  if (affiliateId) params.set("affiliateId", affiliateId);

  // 楽天側は短時間の大量リクエストを制限するため、呼び出し側のページ/ルートで
  // `export const revalidate = 3600` を指定してキャッシュする。
  const res = await fetch(`${ENDPOINT}?${params}`, {
    cache: "force-cache",
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`楽天API エラー (${res.status}): ${body.slice(0, 200)}`);
  }

  return parseRankings(await res.json());
}

/* ------------------------------------------------------------------ */
/* キーワード検索（エリア別ページ用）                                   */
/* https://webservice.rakuten.co.jp/documentation/keyword-hotel-search */
/* ------------------------------------------------------------------ */

/**
 * キーワード検索APIの hotels は formatVersion によって形が変わる。
 *   v1: [{ hotel: [{ hotelBasicInfo: {...} }, ...] }, ...]
 *   v2: [[{ hotelBasicInfo: {...} }, ...], ...]
 * どちらでも hotelBasicInfo を取り出せるようにする。
 */
function basicInfoOf(entry: unknown): unknown {
  const parts = unwrap(entry, "hotel");
  const list = Array.isArray(parts) ? parts : [parts];
  for (const p of list) {
    if (p && typeof p === "object" && "hotelBasicInfo" in p) {
      return (p as Record<string, unknown>).hotelBasicInfo;
    }
  }
  return null;
}

export interface AreaSearchOptions {
  /** この件数未満の口コミしかない宿は評価が安定しないので除外する */
  minReviews?: number;
  limit?: number;
}

/**
 * キーワードで宿を検索し、口コミ評価の高い順に並べ替えて返す。
 * 楽天のキーワード検索は「評価順」の並び替えに対応していないため、
 * 上位30件を取得してからこちらで並べ替える（ページ上にもその旨を明記する）。
 */
export async function searchHotelsByKeyword(
  keyword: string,
  { minReviews = 10, limit = 20 }: AreaSearchOptions = {}
): Promise<Hotel[]> {
  const appId = process.env.RAKUTEN_APP_ID;
  const accessKey = process.env.RAKUTEN_ACCESS_KEY;
  const affiliateId = process.env.RAKUTEN_AFFILIATE_ID;

  if (!appId || !accessKey) {
    throw new Error("RAKUTEN_APP_ID / RAKUTEN_ACCESS_KEY が未設定です。");
  }

  const params = new URLSearchParams({
    applicationId: appId,
    accessKey,
    format: "json",
    formatVersion: "2",
    keyword,
    hits: "30",
    sort: "standard",
  });
  if (affiliateId) params.set("affiliateId", affiliateId);

  // エリアの宿の顔ぶれは日単位でしか変わらないので、1日キャッシュする。
  // エリアページが増えても楽天APIへのリクエストは「エリア数 × 1回/日」に収まる。
  const res = await fetch(`${KEYWORD_ENDPOINT}?${params}`, {
    next: { revalidate: 86400 },
    headers: { Accept: "application/json" },
  });

  // 該当なしは 404 で返ってくる
  if (res.status === 404) return [];
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`楽天API エラー (${res.status}): ${body.slice(0, 200)}`);
  }

  const payload = (await res.json()) as Record<string, unknown>;
  const raw = Array.isArray(payload.hotels) ? payload.hotels : [];

  return raw
    .map((entry) => parseHotel(basicInfoOf(entry)))
    .filter((h): h is Hotel => h !== null && h.reviewCount >= minReviews)
    .sort(
      (a, b) => b.reviewAverage - a.reviewAverage || b.reviewCount - a.reviewCount
    )
    .slice(0, limit)
    .map((h, i) => ({ ...h, rank: i + 1 }));
}
