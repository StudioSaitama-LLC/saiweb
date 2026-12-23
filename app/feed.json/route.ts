import { FEED, FEED_ITEMS } from "@/lib/feed"
import { COMPANY, SITE_URL } from "@/lib/site"

// JSON Feed 1.1（https://www.jsonfeed.org/version/1.1/）。静的に書き出す。
export const dynamic = "force-static"

const jst = (date?: string) => (date ? `${date}T00:00:00+09:00` : undefined)

export function GET() {
  // 値が undefined の項目は、JSON に書き出されない。
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: FEED.title,
    description: FEED.description,
    home_page_url: FEED.home,
    feed_url: FEED.json,
    language: "ja",
    icon: `${SITE_URL}/logo.png`,
    authors: [{ name: COMPANY.name, url: `${SITE_URL}/` }],
    items: FEED_ITEMS.map((item) => ({
      id: item.url,
      url: item.url,
      title: item.title,
      summary: item.summary,
      content_text: item.text,
      image: item.image,
      date_published: jst(item.published),
      date_modified: jst(item.updated),
      tags: [item.tag],
      // SNS で紹介する時の短い文（読むのは自社の道具）。
      _sai: { kind: item.type, x: Boolean(item.x), x_title: item.x?.title, x_say: item.x?.say },
    })),
  }
  return new Response(JSON.stringify(feed, null, 2) + "\n", { headers: { "Content-Type": "application/feed+json; charset=utf-8" } })
}
