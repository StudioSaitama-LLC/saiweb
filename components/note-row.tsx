import ExternalLink from "@/components/external-link"
import { dateLabel } from "@/components/news-row"
import { noteTitle, type NewsNote } from "@/lib/news"

// 行のどこを押しても移れるように、「くわしく見る」のリンクを行いっぱいに広げる（リンクはこの 1 本だけ）。
const linkClass = "inline-block japanese-text text-blue-600 underline underline-offset-4 after:absolute after:inset-0 group-hover:text-blue-800"

// 日々の記録 1 件の行。お知らせの一覧（/news/）と、トップの NEWS の節で使う。
// compact: トップで、お知らせの下に小さく並べる時の形（分類の札と線を出さない）。
export default function NoteRow({ note, compact = false }: { note: NewsNote; compact?: boolean }) {
  // 「くわしく見る」が並んでも、読み上げでどの記録の続きか分かるように、題を添える。
  const label = (
    <>
      くわしく見る
      <span className="sr-only">（{noteTitle(note)}）</span>
    </>
  )
  return (
    <li
      // 一覧の行には、フィードなどから /news/#<slug> で直接来る。
      id={compact ? undefined : note.slug}
      className={`${note.href ? "group relative " : ""}grid grid-cols-1 gap-x-6 items-baseline ${compact ? "gap-y-0.5 py-2.5 md:grid-cols-[130px_minmax(0,1fr)]" : "scroll-mt-28 gap-y-1 border-b border-blue-500/25 py-4 md:grid-cols-[130px_150px_minmax(0,1fr)]"}`}
    >
      <time dateTime={note.date} className="font-bold text-blue-700 text-[13px]">{dateLabel(note.date)}</time>
      {compact ? null : <span className="text-[11px] font-extrabold tracking-[0.08em] text-blue-600">{note.kind}</span>}
      <p className={`max-w-[60em] [overflow-wrap:anywhere] font-japanese font-normal text-[14px] leading-[1.8] text-slate-800 ${compact ? "" : "md:text-[15px]"}`}>
        {note.text}
        {/* 間は余白でなく空白で取る（リンクが次の行へ折り返した時に、字下げに見えないように）。 */}
        {note.href ? " " : null}
        {note.href ? (
          note.href.startsWith("http") ? (
            <ExternalLink href={note.href} className={linkClass}>{label}</ExternalLink>
          ) : (
            <a href={note.href} className={linkClass}>{label}</a>
          )
        ) : null}
      </p>
    </li>
  )
}
