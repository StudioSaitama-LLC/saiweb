// フィード（/feed.json・/feed.xml）の中身。サイトの中の記事と日々の記録を、新しい順に 30 件。
// 日付はデータに書いてあるものだけを使う（組み立てた時刻は書かない）。
import { ARTICLES, NOTES, type NewsShare } from "./news"
import { FEEDS, NEWS_PATH } from "./seo"
import { COMPANY, SITE_URL } from "./site"

const LIMIT = 30

export const FEED = {
  title: FEEDS.title,
  description: `${COMPANY.name}（${COMPANY.nameEn}）の活動の記事と、日々の短い記録`,
  home: `${SITE_URL}${NEWS_PATH}`,
  rss: `${SITE_URL}${FEEDS.rss}`,
  json: `${SITE_URL}${FEEDS.json}`,
}

export type FeedItem = {
  type: "article" | "note"
  url: string
  title?: string // 日々の記録には題が無い
  summary?: string
  text: string
  tag: string
  published?: string // YYYY-MM-DD。event のある記事の date はできごとの日なので、公開日として書かない
  updated?: string
  image?: string
  x?: NewsShare
}

// 並べる時の日付。過去のできごとを後から書いた記事は、できごとの日ではなく、更新日があればそれで並べる。
const articles = ARTICLES.filter((a) => a.date).map((a) => ({
  order: a.event ? a.updated ?? a.date : a.date,
  item: {
    type: "article",
    url: `${SITE_URL}${NEWS_PATH}${a.slug}/`,
    title: a.title,
    summary: a.sub,
    text: a.lead,
    tag: a.kind,
    published: a.event ? undefined : a.date,
    updated: a.updated,
    image: a.image ? `${SITE_URL}${a.image.src}` : undefined,
    x: a.x,
  } satisfies FeedItem as FeedItem,
}))

const notes = NOTES.map((n) => ({
  order: n.date,
  item: { type: "note", url: `${SITE_URL}${NEWS_PATH}#${n.slug}`, text: n.text, tag: n.kind, published: n.date, x: n.x } satisfies FeedItem as FeedItem,
}))

export const FEED_ITEMS: FeedItem[] = [...articles, ...notes]
  .sort((a, b) => b.order.localeCompare(a.order))
  .slice(0, LIMIT)
  .map(({ item }) => item)
