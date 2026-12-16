// お知らせ（NEWS）の正本。トップの NEWS の節と、お知らせのページ /news/<slug>/ がここから読む。新しい順に並べる。
// PR TIMES で配信したプレスリリースは、題名を配信した時のまま（変えない）リンクで載せる。
// サイトの中にページを持つお知らせは ARTICLES に書く。slug は URL になる（一度公開したら変えない）。

export type NewsBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "dl"; caption: string; rows: [string, string][] }

export type NewsArticle = {
  slug: string
  date: string // YYYY-MM-DD。公開日が決まるまでは空
  dateLabel?: string // date が空の間に画面へ出す札
  kind: string
  title: string
  sub: string
  lead: string
  sections: { head: string; blocks: NewsBlock[] }[]
  signer: string[]
  notes?: string[] // 但し書き（決まった文をそのまま載せる）
  company: [string, string][]
  contactHead: string
  contact: string[]
}

export type NewsItem = {
  date: string // YYYY-MM-DD（公開日が決まるまでは空）
  dateLabel?: string
  kind: string
  title: string
  sub?: string
  href: string // 外のページ（PR TIMES）か、サイトの中の /news/<slug>/
}

export const ARTICLES: NewsArticle[] = []

export function articleBySlug(slug: string) {
  return ARTICLES.find((a) => a.slug === slug)
}

export const NEWS: NewsItem[] = [
  ...ARTICLES.map((a) => ({ date: a.date, dateLabel: a.dateLabel, kind: a.kind, title: a.title, sub: a.sub, href: `/news/${a.slug}/` })),
  {
    date: "2025-04-14",
    kind: "PRESS RELEASE",
    title: "大宮に埼玉を象徴する巨大サイ登場。OMIYA ART WALL始動。",
    href: "https://prtimes.jp/main/html/rd/p/000000013.000056466.html",
  },
  {
    date: "2025-02-17",
    kind: "PRESS RELEASE",
    title: "世界唯一の“渓流ルアー和竿”が登場！WAZAO-IPPON、革新的な竹製ロッド「Inheritor \"受け継ぐ者\"」を受注生産開始",
    href: "https://prtimes.jp/main/html/rd/p/000000012.000056466.html",
  },
  {
    date: "2024-08-10",
    kind: "PRESS RELEASE",
    title: "WAZAO-IPPON 2024 SUMMER COLLECTION第一弾を発表。「レジスタンス」をテーマにのべ竿（継竿）をリリース",
    href: "https://prtimes.jp/main/html/rd/p/000000011.000056466.html",
  },
]

export const NEWS_ARCHIVE = { label: "プレスリリースの一覧（PR TIMES）", href: "https://prtimes.jp/main/html/searchrlp/company_id/56466" }
