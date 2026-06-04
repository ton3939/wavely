import googleTrends from "google-trends-api";
import { NextResponse } from "next/server";
import { DEFAULT_KEYWORDS } from "@/lib/data";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const result = await googleTrends.interestOverTime({
      keyword: DEFAULT_KEYWORDS,
      startTime: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000),
      geo: "JP",
      hl: "ja",
    });
    const parsed = JSON.parse(result);
    const timeline: Array<{
      formattedTime: string;
      value: number[];
      formattedAxisTime: string;
    }> = parsed.default?.timelineData ?? [];

    const data = timeline.map((point) => {
      const entry: Record<string, string | number> = {
        date: point.formattedTime,
      };
      DEFAULT_KEYWORDS.forEach((kw, idx) => {
        entry[kw] = point.value[idx] ?? 0;
      });
      return entry;
    });

    return NextResponse.json(data);
  } catch (e) {
    console.error("Google Trends fetch failed:", e);
    return NextResponse.json({ error: "fetch failed" }, { status: 500 });
  }
}
