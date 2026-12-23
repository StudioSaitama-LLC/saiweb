import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import NewsRow, { dateLabel } from "@/components/news-row"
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

function NoteRow({ note }: { note: NewsNote }) {
  const external = note.href?.startsWith("http")
  return (
    <li id={note.slug} className="scroll-mt-28 grid grid-cols-1 gap-x-6 gap-y-1 border-b border-blue-500/25 py-4 items-baseline md:grid-cols-[130px_150px_minmax(0,1fr)]">
      <time dateTime={note.date} className="font-bold text-blue-700 text-[13px]">{dateLabel(note.date)}</time>
      <span className="text-[11px] font-extrabold tracking-[0.08em] text-blue-600">{note.kind}</span>
      <p className="max-w-[60em] [overflow-wrap:anywhere] font-japanese font-normal text-[14px] md:text-[15px] leading-[1.8] text-slate-800">
        {note.text}
        {note.href ? (
          <a href={note.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="ml-3 inline-block japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700">
            くわしく見る
            {external ? <span aria-hidden="true"> ↗</span> : null}
          </a>
        ) : null}
      </p>
    </li>
  )
}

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
      <Navbar />
      <main className="min-h-screen overflow-x-hidden">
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
          <a href={NEWS_ARCHIVE.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
            {NEWS_ARCHIVE.label}
          </a>
        </p>

        <ContactCta />
        <Footer />
      </main>
    </>
  )
}
