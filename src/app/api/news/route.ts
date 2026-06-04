import Parser from "rss-parser";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const FEEDS = [
  "https://www.travelvoice.jp/feed",
  "https://traicy.com/feed/",
  "https://tabiris.com/feed.xml",
];

export async function GET() {
  const parser = new Parser();
  const items: Array<{
    title: string;
    link: string;
    source: string;
    date: string;
  }> = [];

  for (const url of FEEDS) {
    try {
      const feed = await parser.parseURL(url);
      items.push(
        ...feed.items.slice(0, 5).map((item) => ({
          title: item.title ?? "",
          link: item.link ?? "",
          source: feed.title ?? url,
          date: item.pubDate ?? "",
        }))
      );
    } catch {
      // skip failed feeds
    }
  }

  items.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return NextResponse.json(items.slice(0, 15));
}
