import Parser from "rss-parser";

/**
 * Google Trends の「公式」RSSフィード。
 * 非公式スクレイパー(google-trends-api)は利用規約上グレーなため使わない。
 * ただしこのフィードから取れるのは日本全体の急上昇ワードのみで、
 * キーワード別の時系列データは取得できない。
 */
const TRENDS_RSS = "https://trends.google.co.jp/trending/rss?geo=JP";

/** 旅行・宿泊の意図がありそうなワードだけを拾うためのフィルタ */
const TRAVEL_PATTERN =
  /旅行|旅館|宿|ホテル|温泉|観光|空港|新幹線|航空|ツアー|花火|祭|海水浴|キャンプ|紅葉|水族館|動物園|遊園地|テーマパーク|道の駅|ディズニー|ユニバ|USJ|世界遺産|登山|絶景|グランピング|インバウンド/;

/**
 * 観光・旅行系のニュースRSS。
 * 著作権上、本文は保持せず「見出し + 出典 + 元記事へのリンク」のみを扱う。
 * 本文やリード文を転載すると引用の範囲を超えるため行わない。
 */
const NEWS_FEEDS = [
  { url: "https://www.travelvoice.jp/feed", name: "トラベルボイス" },
  { url: "https://traicy.com/feed/", name: "TRAICY" },
  { url: "https://tabiris.com/feed.xml", name: "タビリス" },
];

export interface TrendingTopic {
  keyword: string;
  traffic: string;
  articleTitle: string;
  articleUrl: string;
  articleSource: string;
}

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  date: string;
}

interface TrendItem {
  title?: string;
  traffic?: string;
  newsTitle?: string;
  newsUrl?: string;
  newsSource?: string;
}

export async function getTrendingTopics(): Promise<TrendingTopic[]> {
  const parser: Parser<unknown, TrendItem> = new Parser({
    timeout: 8000,
    customFields: {
      item: [
        ["ht:approx_traffic", "traffic"],
        ["ht:news_item_title", "newsTitle"],
        ["ht:news_item_url", "newsUrl"],
        ["ht:news_item_source", "newsSource"],
      ],
    },
  });

  try {
    const feed = await parser.parseURL(TRENDS_RSS);
    return feed.items
      .filter((item) => TRAVEL_PATTERN.test(item.title ?? ""))
      .map((item) => ({
        keyword: item.title ?? "",
        traffic: item.traffic ?? "",
        articleTitle: item.newsTitle ?? "",
        articleUrl: item.newsUrl ?? "",
        articleSource: item.newsSource ?? "",
      }))
      .slice(0, 8);
  } catch (e) {
    console.error("Google Trends RSS の取得に失敗:", e);
    // 落ちるより空配列。UI側で「該当なし」を出す。
    return [];
  }
}

export async function getNews(limit = 15): Promise<NewsItem[]> {
  const parser = new Parser({ timeout: 8000 });

  const results = await Promise.allSettled(
    NEWS_FEEDS.map(async (feed) => {
      const parsed = await parser.parseURL(feed.url);
      return parsed.items.slice(0, 6).map<NewsItem>((item) => ({
        title: item.title ?? "",
        link: item.link ?? "",
        source: feed.name,
        date: item.pubDate ?? item.isoDate ?? "",
      }));
    })
  );

  return results
    .filter(
      (r): r is PromiseFulfilledResult<NewsItem[]> => r.status === "fulfilled"
    )
    .flatMap((r) => r.value)
    .filter((item) => item.title && item.link)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}
