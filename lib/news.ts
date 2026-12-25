// お知らせ（NEWS）の正本。トップの NEWS の節と、お知らせのページ /news/<slug>/ がここから読む。新しい順に並べる。
// PR TIMES で配信したプレスリリースは、題名を配信した時のまま（変えない）リンクで載せる。
// サイトの中にページを持つお知らせと、日々の記録（1〜2 文）は、lib/posts/ に 1 件 1 ファイルで足す。slug は URL になる（一度公開したら変えない）。

import type { GalleryPhoto, GalleryShape } from "@/components/photo-gallery"
import { POST_ARTICLES, POST_NOTES } from "./posts"

export type NewsBlock =
  | { type: "photos"; photos: GalleryPhoto[]; columns?: 2 | 3; shape?: GalleryShape }
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "dl"; caption: string; rows: [string, string][] }
  | { type: "links"; links: NewsLink[] } // 文のすぐ下に置く、続きのページ

export type NewsLink = { label: string; href: string }

// SNS で紹介する時の短い題と文。画面には出さず、フィード（/feed.json）に入れる（日々の記録の題は、リンクの読み上げの名前にも使う）。
export type NewsShare = { title: string; say: string }

export type NewsArticle = {
  slug: string
  date: string // YYYY-MM-DD。公開日が決まるまでは空
  dateLabel?: string // date が空の間に画面へ出す札
  updated?: string // YYYY-MM-DD。公開した後に直した日
  event?: string // 過去のできごとを、あとから書いたページ。date はできごとの日、ここは日付に添える一言（構造化データに公開日として出さない）
  kind: string
  title: string
  sub: string
  lead: string
  sections: { head: string; blocks: NewsBlock[] }[]
  signer?: string[]
  notes?: string[] // 但し書き（決まった文をそのまま載せる）
  company?: [string, string][]
  contactHead?: string
  contact?: string[]
  links?: NewsLink[] // 文の終わりに並べる、関係するページ
  image?: { src: string; alt: string; width: number; height: number } // お知らせの一覧に小さく添える写真
  share?: boolean // image（横長の写真）を、リンクを共有した時の画像にも使う。無ければ会社の画像
  x?: NewsShare
}

// 日々の記録。自分のページは持たず、お知らせの一覧（/news/#<slug>）に置く。
export type NewsNote = {
  slug: string
  date: string // YYYY-MM-DD
  kind: string
  text: string
  href?: string // くわしく書いてあるページ
  x?: NewsShare
}

// 日々の記録の題。画面には出さず、リンクの読み上げの名前に使う。題が無い記録は、文の 1 文目で代える。
export const noteTitle = (note: NewsNote) => note.x?.title ?? note.text.split("。")[0]

export type NewsItem = {
  date: string // YYYY-MM-DD（公開日が決まるまでは空）
  dateLabel?: string
  kind: string
  title: string
  sub?: string
  href: string // 外のページ（PR TIMES）か、サイトの中の /news/<slug>/
  image?: NewsArticle["image"]
}

export const ARTICLES: NewsArticle[] = [
  ...POST_ARTICLES,
  {
    "slug": "suigetsu-ritz-carlton-tokyo",
    "date": "2024-11-11",
    "event": "2025年1月6日まで展示",
    "kind": "EXHIBITION",
    "title": "サイの彫刻「水月〜シロサイ〜」、ザ・リッツ・カールトン東京で展示",
    "sub": "彫刻家・瀬戸優の作品。六本木のあとは横浜の釣りフェスを経て、大宮門街へ",
    "lead": "スタジオサイタマが所有する、彫刻家・瀬戸優の「水月〜シロサイ〜」が、2024年11月11日から2025年1月6日まで、東京・六本木のザ・リッツ・カールトン東京で展示されました。2021年に迎えたときは公開しておらず、広く見てもらえる、ふさわしい置き場所を探していた作品です。",
    "image": {"src": "/images/suigetsu/ritz-front.webp", "alt": "ホテルの館内で、切り株の台に頭を下げるサイの彫刻", "width": 1000, "height": 1498},
    "sections": [
      {
        "head": "ホテルの明かりの中で、水を飲むサイ",
        "blocks": [
          {
            "type": "photos",
            "photos": [
              {"src": "/images/suigetsu/ritz-lounge.webp", "alt": "夜のホテルの館内。木の柱と明かりの前に、切り株に載ったサイの彫刻が立つ", "caption": "ザ・リッツ・カールトン東京の館内で（2024年11月）", "width": 1600, "height": 1068, "wide": true}
            ]
          },
          {
            "type": "p",
            "text": "サイは、水を飲もうと頭を下げています。「水月」は、水に映る月のこと。切り株の台の上を水面に、ツノを三日月に見立てた作品です。"
          },
          {
            "type": "p",
            "text": "題材は、2018年に最後のオスが死んだキタシロサイ。瀬戸優が、東京藝術大学大学院の修了制作としてつくりました。"
          },
          {
            "type": "photos",
            "shape": "tall",
            "photos": [
              {"src": "/images/suigetsu/ritz-front.webp", "alt": "シャンデリアの下で、切り株の台に口先をつけるサイの彫刻", "caption": "シャンデリアの下で", "width": 1000, "height": 1498},
              {"src": "/images/suigetsu/ritz-face.webp", "alt": "サイの彫刻の顔。土を押した手の跡が、しわになっている", "caption": "手で押した土の跡が、そのまま皮膚のしわになっている", "width": 1000, "height": 1498}
            ]
          }
        ]
      },
      {
        "head": "ウイスキーのラベルにも、サイ",
        "blocks": [
          {
            "type": "p",
            "text": "ホテルのオリジナルウイスキー「Ichiro's Malt & Grain」のラベルも、瀬戸優が手がけました。金色の地に、水を飲むサイが線で描かれています。ウイスキーをつくったのは、埼玉県秩父市の蒸溜所です。"
          },
          {
            "type": "photos",
            "photos": [
              {"src": "/images/suigetsu/ritz-label.webp", "alt": "金色のラベルに、水を飲むサイの線画が描かれたウイスキーのボトル", "caption": "ラベルの真ん中に、サイがいる", "width": 1600, "height": 800, "wide": true}
            ]
          }
        ]
      },
      {
        "head": "六本木から横浜、そして大宮へ",
        "blocks": [
          {
            "type": "p",
            "text": "六本木の次に、彫刻が向かったのは横浜です。2025年1月17日から19日まで、パシフィコ横浜の「釣りフェス2025」で、和竿の自社ブランド「WAZAO-IPPON」のブースに立ちました。「なんなら、釣れなくてもいい。」と書いた札の前で、各地で集めた釣り道具に囲まれていました。"
          },
          {
            "type": "photos",
            "photos": [
              {"src": "/images/suigetsu/fes-booth.webp", "alt": "緑の壁に釣り道具の標本を掛けたブースの真ん中に、サイの彫刻が立つ", "caption": "釣りフェスのブースの真ん中に（2025年1月）", "width": 1600, "height": 1067, "wide": true}
            ]
          },
          {
            "type": "p",
            "text": "そして2025年4月、大宮門街5階の「OMIYA ART WALL」のシンボルになりました。6月からは、作家が設計した砂と岩の台の上で、鏡の水面に顔を映しています。"
          },
          {
            "type": "photos",
            "photos": [
              {"src": "/images/suigetsu/omiya-mirror.webp", "alt": "砂と岩の水辺に頭を下げるサイの彫刻。後ろの壁にOMIYA ART WALLの文字", "caption": "大宮門街5階、OMIYA ART WALLで（2025年6月）", "width": 1600, "height": 1068, "wide": true}
            ]
          }
        ]
      }
    ],
    "links": [
      {"label": "OMIYA ART WALL", "href": "/projects/omiya-art-wall/"},
      {"label": "WAZAO-IPPON", "href": "/projects/wazao-ippon/"}
    ]
  }
]

export function articleBySlug(slug: string) {
  return ARTICLES.find((a) => a.slug === slug)
}

const ITEMS: NewsItem[] = [
  ...ARTICLES.map((a) => ({ date: a.date, dateLabel: a.dateLabel, kind: a.kind, title: a.title, sub: a.sub, href: `/news/${a.slug}/`, image: a.image })),
  {
    date: "2025-06-25",
    kind: "PRESS RELEASE",
    title: "彫刻家 瀬戸 優 × OMIYA ART WALL ｜特別展示を開催",
    href: "https://prtimes.jp/main/html/rd/p/000000015.000056466.html",
  },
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

// 新しい順。日付が決まっていないものは、いちばん上。
export const NEWS = [...ITEMS].sort((a, b) => (b.date || "9999").localeCompare(a.date || "9999"))

// 日々の記録。新しい順。
export const NOTES = POST_NOTES

export const NEWS_ARCHIVE = { label: "プレスリリースの一覧（PR TIMES）", href: "https://prtimes.jp/main/html/searchrlp/company_id/56466" }
