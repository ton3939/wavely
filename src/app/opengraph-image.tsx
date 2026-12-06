import { ImageResponse } from "next/og";
import { SITE } from "@/lib/site";

/**
 * SNSでシェアされたときのカード画像（1200×630）。
 * X や LINE で URL が貼られたときに画像付きで表示されるとクリック率が大きく上がる。
 */
export const alt = `${SITE.name}｜${SITE.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "いま選ばれている宿が、ひと目でわかる。";
const SUB = "口コミ評価で選ぶ 宿・温泉宿・高級旅館ランキング";

/** 標準フォントには日本語が無いので、使う文字だけを Google Fonts から取得する */
async function loadJapaneseFont(text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&text=${encodeURIComponent(text)}`
      )
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!url) return null;
    return await (await fetch(url)).arrayBuffer();
  } catch {
    return null;
  }
}

export default async function Image() {
  const font = await loadJapaneseFont(HEADLINE + SUB + SITE.name);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(150deg, #f7f5f0 0%, #e2eff2 100%)",
          fontFamily: font ? "Noto Sans JP" : "sans-serif",
          color: "#1b1a17",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#0a6c88",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round">
              <path d="M2 14c2.5-3.5 5-3.5 7 0s4.5 3.5 7 0 4.5-3.5 6 0" />
            </svg>
          </div>
          <div style={{ fontSize: 44, fontWeight: 700 }}>{SITE.name}</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: font ? 72 : 56, fontWeight: 700, lineHeight: 1.25, color: "#074b5f" }}>
            {font ? (
              <>
                <span>いま選ばれている宿が、</span>
                <span>ひと目でわかる。</span>
              </>
            ) : (
              "Top-rated hotels in Japan"
            )}
          </div>
          <div style={{ fontSize: 32, color: "#4a4740" }}>{font ? SUB : "Ranked by guest reviews"}</div>
        </div>

        <svg width="1040" height="60" viewBox="0 0 1040 60" fill="none" stroke="#0a6c88" strokeOpacity="0.35" strokeWidth="4" strokeLinecap="round">
          <path d="M0 30c43-26 87-26 130 0s87 26 130 0 87-26 130 0 87 26 130 0 87-26 130 0 87 26 130 0 87-26 130 0 87 26 130 0" />
        </svg>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Noto Sans JP", data: font, weight: 700, style: "normal" }] : [],
    }
  );
}
