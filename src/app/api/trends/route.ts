import { NextResponse } from "next/server";
import { getTrendingTopics } from "@/lib/feeds";

export const revalidate = 3600;

export async function GET() {
  return NextResponse.json(await getTrendingTopics());
}
