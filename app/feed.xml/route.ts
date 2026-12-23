import { FEED, FEED_ITEMS, type FeedItem } from "@/lib/feed"

// RSS 2.0。静的に書き出す。
export const dynamic = "force-static"

// XML に書けない文字（制御文字・対になっていないサロゲートなど）。1 つでも混ざると、フィード全体が読めなくなるので除く。
const NOT_XML = /[\x00-\x08\x0b\x0c\x0e-\x1f\p{Cs}\p{Noncharacter_Code_Point}]/gu

const xml = (s: string) => s.replace(NOT_XML, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")

// "2026-12-23" → "Wed, 23 Dec 2026 00:00:00 +0900"
const pubDate = (date: string) => new Date(`${date}T00:00:00Z`).toUTCString().replace("GMT", "+0900")

const itemXml = (item: FeedItem) =>
  [
    "    <item>",
    ...(item.title ? [`      <title>${xml(item.title)}</title>`] : []),
    `      <link>${xml(item.url)}</link>`,
    `      <guid isPermaLink="true">${xml(item.url)}</guid>`,
    // description は HTML として読まれるので、HTML 用に逃がしてから、XML 用にもう一度逃がす。
    `      <description>${xml(xml(item.text))}</description>`,
    `      <category>${xml(item.tag)}</category>`,
    ...(item.published ? [`      <pubDate>${pubDate(item.published)}</pubDate>`] : []),
    "    </item>",
  ].join("\n")

export function GET() {
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${xml(FEED.title)}</title>`,
    `    <link>${FEED.home}</link>`,
    `    <description>${xml(FEED.description)}</description>`,
    "    <language>ja</language>",
    `    <atom:link href="${FEED.rss}" rel="self" type="application/rss+xml"/>`,
    ...FEED_ITEMS.map(itemXml),
    "  </channel>",
    "</rss>",
    "",
  ].join("\n")
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } })
}
