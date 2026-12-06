/**
 * サイト設定。
 *
 * ⚠️ 公開前に OPERATOR の値を必ず自分の情報に書き換えてください。
 * プライバシーポリシー・問い合わせ先の記載が無いサイトは、
 * Google AdSense や一部ASPの審査に通りません。
 */

export const SITE = {
  name: "Wavely",
  tagline: "いま選ばれている宿が、ひと目でわかる",
  description:
    "楽天トラベルの口コミ評価をもとに、人気の宿・温泉宿・高級ホテルのランキングと、箱根・熱海・京都など人気エリア別のおすすめ宿をまとめています。旅行の急上昇ワードや観光ニュースも毎日更新。",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com").replace(/\/$/, ""),
} as const;

export const OPERATOR = {
  name: "（運営者名を記入してください）",
  contact: "（連絡先メールアドレスを記入してください）",
  established: "2026年",
} as const;

/** ステマ規制（景品表示法）対応の広告表記文言 */
export const AD_DISCLOSURE =
  "当サイトは楽天アフィリエイトを利用しており、リンク経由での予約により運営者が報酬を受け取ることがあります。";

export function absoluteUrl(path = "/"): string {
  return `${SITE.url}${path.startsWith("/") ? path : `/${path}`}`;
}
