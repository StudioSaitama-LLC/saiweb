import NewsRow, { dateLabel } from "@/components/news-row"
import { NEWS, NEWS_ARCHIVE, NOTES } from "@/lib/news"
import { NEWS_PATH } from "@/lib/seo"

// 全部は /news/ に並べるので、トップには新しいものだけを出す。
const NEWS_COUNT = 6
const NOTES_COUNT = 3

const linkClass = "text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text"

// トップの NEWS の節。新しいお知らせと、その下に日々の記録を小さく並べる。
export default function NewsSection() {
  const notes = NOTES.slice(0, NOTES_COUNT)
  return (
    <section id="news" aria-labelledby="news-heading" className="w-full max-w-7xl mx-auto px-6 mt-32 scroll-mt-28">
      <h2 id="news-heading">
        <span aria-hidden="true" className="hilowave-text block text-left text-[clamp(40px,16vw,256px)]">NEWS</span>
        <span className="sr-only">お知らせ（NEWS）</span>
      </h2>
      <ul className="mt-14 border-t border-blue-500/25">
        {NEWS.slice(0, NEWS_COUNT).map((item) => (
          <NewsRow key={item.href} item={item} />
        ))}
      </ul>
      {notes.length > 0 ? (
        <ul aria-label="日々の記録" className="mt-8 space-y-3">
          {notes.map((note) => (
            <li key={note.slug} className="grid grid-cols-1 gap-x-6 gap-y-0.5 items-baseline md:grid-cols-[130px_minmax(0,1fr)]">
              <time dateTime={note.date} className="font-bold text-blue-700 text-[13px]">{dateLabel(note.date)}</time>
              <span className="max-w-[60em] [overflow-wrap:anywhere] font-japanese font-normal text-[14px] leading-[1.8] text-slate-800">{note.text}</span>
            </li>
          ))}
        </ul>
      ) : null}
      <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
        <a href={NEWS_PATH} className={linkClass}>
          お知らせと記録をすべて見る
        </a>
        <a href={NEWS_ARCHIVE.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {NEWS_ARCHIVE.label}
        </a>
      </p>
    </section>
  )
}
