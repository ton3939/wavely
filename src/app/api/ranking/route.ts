import { NextResponse } from "next/server";
import { fetchRankings, isRakutenConfigured } from "@/lib/rakuten";

export const revalidate = 3600;

export async function GET() {
  if (!isRakutenConfigured()) {
    return NextResponse.json(
      { error: "not_configured", message: "楽天APIの認証情報が未設定です" },
      { status: 503 }
    );
  }

  try {
    return NextResponse.json(await fetchRankings());
  } catch (e) {
    console.error("楽天ランキング取得に失敗:", e);
    return NextResponse.json(
      { error: "fetch_failed", message: String(e) },
      { status: 502 }
    );
  }
}
