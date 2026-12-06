import { NextResponse } from "next/server";
import { getNews } from "@/lib/feeds";

export const revalidate = 1800;

export async function GET() {
  return NextResponse.json(await getNews());
}
