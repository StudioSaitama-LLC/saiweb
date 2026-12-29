import ExternalLink from "@/components/external-link"
import { KANGAE_ACTS, KANGAE_KIND_LABEL, kangaeActAnchor, kangaeAnchor, kangaeDateLabel, kangaeNo, kangaeTheme, type KangaeEntry } from "@/lib/kangae"

const LINK_CLASS = "text-blue-700 underline underline-offset-4 hover:text-blue-800"
const SMALL_TEXT = "font-japanese font-normal text-[14px] leading-[1.75] text-slate-600"

// 「考えの記録」の発言 1 件。左に日付・出どころの種類・番号、右に発言と、場面や出どころ、注、関わる主題と取り組み。
// 発言そのもの（blockquote）と、編集で足した文（場面・注）は、別の要素に分ける。
// 出どころは、公開した文なら元のページへのリンク、会話の記録とチャットや資料なら場面（どこで話したか、どこに書いたか）。
// 番号（No.044）は、その発言へのリンク。錨（#k044）で開いた時は、白い地と細い枠を付けて、どの発言かが分かるようにする。
// 「関連」に並べるのは、ほかに関わる主題と、関わる取り組み（このページの中の、その主題の節と、取り組みごとの一覧へ移る）。
export default function KangaeEntryItem({ entry }: { entry: KangaeEntry }) {
  const anchor = kangaeAnchor(entry.id)
  const no = kangaeNo(entry.id)
  // 出どころのリンクと同じページを指す取り組みは、「関連」に重ねて出さない（同じ名前のリンクが 2 つ並ぶため）。
  const sourceHref = entry.kind === "published" ? entry.source.href : undefined
  const acts = KANGAE_ACTS.filter((act) => entry.acts?.includes(act.id) && act.href !== sourceHref)
  const also = entry.alsoThemes ?? []
  return (
    <li className="border-b border-blue-500/25">
      <article id={anchor} aria-labelledby={`${anchor}-head`} className="-mx-3 grid grid-cols-1 gap-x-8 gap-y-2 rounded-2xl px-3 py-6 target:bg-white target:ring-1 target:ring-blue-500/40 md:grid-cols-[10.5rem_1fr] md:py-7">
        <h3 id={`${anchor}-head`} className="flex flex-wrap items-baseline gap-x-3 font-japanese text-[14px] font-normal leading-[1.8] text-blue-700 md:block">
          <time dateTime={entry.date} className="japanese-text md:block">{kangaeDateLabel(entry.date)}</time>
          <span className="md:block">{KANGAE_KIND_LABEL[entry.kind]}</span>
          {/* 見た目と行の高さは変えずに、押せる高さだけを上下に広げる（透明な面）。 */}
          <a href={`#${anchor}`} aria-label={`${no}（この発言へのリンク）`} className="relative text-[13px] text-slate-600 hover:text-blue-700 hover:underline after:absolute after:-inset-x-2 after:-inset-y-3 after:content-[''] md:inline-block">{no}</a>
        </h3>
        <div className="max-w-[40em]">
          <blockquote cite={entry.kind === "published" ? entry.source.href : undefined} className="space-y-3 font-japanese font-normal text-[17px] leading-[1.85] text-slate-900 [line-break:strict] md:text-[18px]">
            {entry.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </blockquote>
          <p className={`mt-3 ${SMALL_TEXT}`}>
            {entry.kind !== "published" ? (
              entry.scene
            ) : entry.source.href.startsWith("http") ? (
              <ExternalLink href={entry.source.href} className={LINK_CLASS}>{entry.source.label}</ExternalLink>
            ) : (
              <a href={entry.source.href} className={LINK_CLASS}>{entry.source.label}</a>
            )}
          </p>
          {entry.note ? <p className={`mt-1 ${SMALL_TEXT}`}>{entry.note}</p> : null}
          {also.length > 0 || acts.length > 0 ? (
            <div className="mt-3 flex items-baseline gap-x-4 font-japanese text-[14px] font-normal leading-[1.75] text-slate-600">
              <span className="shrink-0">関連</span>
              <ul role="list" className="flex min-w-0 flex-wrap gap-x-4 gap-y-1">
              {also.map((id) => (
                <li key={id}>
                  <span className="sr-only">ほかに関わる主題: </span>
                  <a href={`#${id}`} className={LINK_CLASS}>{kangaeTheme(id).name}</a>
                </li>
              ))}
              {acts.map((act) => (
                <li key={act.id}>
                  <span className="sr-only">関わる取り組み: </span>
                  <a href={`#${kangaeActAnchor(act.id)}`} className={LINK_CLASS}>{act.name}</a>
                </li>
              ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>
    </li>
  )
}
