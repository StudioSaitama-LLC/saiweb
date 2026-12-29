import { KANGAE_ACTS, KANGAE_NAME, KANGAE_PATH, kangaeActAnchor, kangaeByAct, kangaeDateLabel, kangaeExcerpt, kangaeHref, type KangaeActId } from "@/lib/kangae"
import { REPRESENTATIVE } from "@/lib/people"

// 一覧に出す件数。これより多い時は、残りを「考えの記録」のページへ送る。
const MAX = 5

// 取り組みのページから、その取り組みに関わる発言へ戻るリンク（代表の「考えの記録」。正本は lib/kangae.ts）。
// 発言の抜き書きを並べて、押すと、その発言の全文へ移る。関わる発言が無い取り組みでは、何も出さない。
// 置くのは、自分たちから始めた取り組みのページだけ（取引先の案件のページには置かない）。
export default function RelatedKangae({ actId, className = "mt-16 md:mt-20" }: { actId: KangaeActId; className?: string }) {
  const act = KANGAE_ACTS.find((item) => item.id === actId)
  const entries = kangaeByAct(actId)
  if (!act || entries.length === 0) return null
  const shown = entries.slice(0, MAX)
  const listHref = `${KANGAE_PATH}#${kangaeActAnchor(actId)}`
  return (
    <section aria-labelledby="kangae-heading" className={`max-w-7xl mx-auto px-6 ${className}`}>
      <h2 id="kangae-heading" className="japanese-text text-[21px] md:text-[26px] leading-[1.5] text-blue-600">{KANGAE_NAME}から</h2>
      <p className="mt-4 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
        代表の{REPRESENTATIVE.name}が、この取り組みについて書いたこと、話したことです。
      </p>
      <ul role="list" className="mt-5 max-w-3xl border-t border-blue-500/25 font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">
        {shown.map((entry) => (
          <li key={entry.id} className="grid grid-cols-1 gap-x-6 border-b border-blue-500/25 py-3 md:grid-cols-[8.5rem_1fr] md:items-baseline">
            <span className="text-[14px] text-blue-700">{kangaeDateLabel(entry.date)}</span>
            <a href={kangaeHref(entry.id)} className="text-blue-700 underline underline-offset-4 hover:text-blue-800">{kangaeExcerpt(entry, 44)}</a>
          </li>
        ))}
      </ul>
      <p className="mt-4">
        <a href={listHref} className="inline-flex min-h-[44px] items-center text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
          {entries.length > shown.length ? `${entries.length}件すべてを、${KANGAE_NAME}で読む` : `${KANGAE_NAME}で読む`}
        </a>
      </p>
    </section>
  )
}
