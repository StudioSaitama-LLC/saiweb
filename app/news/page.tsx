import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import ExternalLink from "@/components/external-link"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import NewsRow from "@/components/news-row"
import NoteRow from "@/components/note-row"
import SubpageHeader from "@/components/subpage-header"
import { ARTICLES, NEWS, NEWS_ARCHIVE, NOTES, type NewsItem, type NewsNote } from "@/lib/news"
import { NEWS_LIST_ID, NEWS_PATH, breadcrumbNode, newsListNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"
import { COMPANY } from "@/lib/site"

const NAME = "お知らせ"
const TITLE = `${NAME}｜${COMPANY.name}（${COMPANY.nameEn}）`
// 何が載っているか。日々の記録は、1 件も無い間は書かない。
const CONTENTS = `活動の記事${NOTES.length > 0 ? "、配信したプレスリリース、日々の短い記録" : "と、配信したプレスリリース"}`
const DESCRIPTION = `${COMPANY.name}（${COMPANY.nameEn}）のお知らせの一覧です。${CONTENTS}を、新しい順に載せています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: NEWS_PATH })

// 新しい順。日付が決まっていないものは、いちばん上。
const byNewest = (a: { date: string }, b: { date: string }) => (b.date || "9999").localeCompare(a.date || "9999")

type Entry = { date: string; item: NewsItem } | { date: string; note: NewsNote }

// 記事・プレスリリースと日々の記録を 1 つの並びにして、月ごとに分ける。同じ日は、記事を先に置く。
// 日付が決まっていないものは、月の見出しを付けずにいちばん上へ置く。
function monthsOf() {
  const entries: Entry[] = [...NEWS.map((item) => ({ date: item.date, item })), ...NOTES.map((note) => ({ date: note.date, note }))]
  entries.sort(byNewest)
  const months = new Map<string, Entry[]>()
  for (const entry of entries) {
    const month = entry.date.slice(0, 7)
    months.set(month, [...(months.get(month) ?? []), entry])
  }
  return [...months]
}

const monthLabel = (month: string) => `${month.slice(0, 4)}年${Number(month.slice(5))}月`

export default function NewsPage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          { ...webPageNode({ path: NEWS_PATH, name: TITLE, description: DESCRIPTION, type: "CollectionPage" }), mainEntity: { "@id": NEWS_LIST_ID } },
          breadcrumbNode({ path: NEWS_PATH, name: NAME }),
          newsListNode([...ARTICLES].sort(byNewest)),
        ]}
      />
      <Navbar current="news" />
      <main id="main" className="min-h-screen overflow-x-hidden overflow-x-clip">
        <div className="hero-gradient pb-16">
          <SubpageHeader eyebrow="NEWS" title={NAME} current={NAME} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-6 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
              {CONTENTS}を、新しい順に載せています。
            </p>
          </div>
        </div>

        {monthsOf().map(([month, entries]) => (
          <section key={month} aria-labelledby={month ? `month-${month}` : undefined} className="max-w-7xl mx-auto px-6 mt-14 first-of-type:mt-6">
            {month ? <h2 id={`month-${month}`} className="scroll-mt-28 japanese-text text-[20px] md:text-[24px] text-blue-600">{monthLabel(month)}</h2> : null}
            <ul className="mt-5 border-t border-blue-500/25">
              {entries.map((entry) => ("item" in entry ? <NewsRow key={entry.item.href} item={entry.item} /> : <NoteRow key={entry.note.slug} note={entry.note} />))}
            </ul>
          </section>
        ))}

        <p className="max-w-7xl mx-auto px-6 mt-10">
          <ExternalLink href={NEWS_ARCHIVE.href} className="inline-block py-2.5 text-base japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700">{NEWS_ARCHIVE.label}</ExternalLink>
        </p>

        <ContactCta next={{ label: "取り組み・実績の一覧へ", href: "/projects/" }} />
      </main>
      <Footer />
    </>
  )
}
