import ExternalLink from "@/components/external-link"
import NewsRow from "@/components/news-row"
import NoteRow from "@/components/note-row"
import SectionHeading from "@/components/section-heading"
import { NEWS, NEWS_ARCHIVE, NOTES } from "@/lib/news"
import { NEWS_PATH } from "@/lib/seo"

// 全部は /news/ に並べるので、トップには新しいものだけを出す。
const NEWS_COUNT = 6
const NOTES_COUNT = 3

// トップの NEWS の節。新しいお知らせと、その下に日々の記録を小さく並べる。
export default function NewsSection() {
  const notes = NOTES.slice(0, NOTES_COUNT)
  return (
    <section id="news" aria-labelledby="news-heading" className="w-full max-w-7xl mx-auto px-6 mt-32 scroll-mt-28">
      <SectionHeading id="news-heading" en="NEWS" ja="お知らせ（NEWS）" label="お知らせ" />
      <ul className="mt-10 border-t border-blue-500/25">
        {NEWS.slice(0, NEWS_COUNT).map((item) => (
          <NewsRow key={item.href} item={item} />
        ))}
      </ul>
      {notes.length > 0 ? (
        // 上のお知らせとは別に新しい順で並ぶので、見出しを付けて、日付が戻って見えないようにする。
        <>
          <h3 id="news-notes-heading" className="mt-10 japanese-text text-[16px] text-blue-700">日々の記録</h3>
          <ul aria-labelledby="news-notes-heading" className="mt-2">
            {notes.map((note) => (
              <NoteRow key={note.slug} note={note} compact />
            ))}
          </ul>
        </>
      ) : null}
      {/* 奥のページへの入口は枠のボタン、補足（PR TIMES）は下線の文字。 */}
      <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <a href={NEWS_PATH} className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 px-7 py-2.5 text-[16px] md:text-[17px] japanese-text text-blue-700 transition-colors hover:bg-blue-600 hover:text-white">
          お知らせの一覧へ
        </a>
        <ExternalLink href={NEWS_ARCHIVE.href} className="inline-block py-2.5 text-base japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700">{NEWS_ARCHIVE.label}</ExternalLink>
      </p>
    </section>
  )
}
