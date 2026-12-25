import type { ReactNode } from "react"
import Phrases from "@/components/phrases"

export const BODY_TEXT = "max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800 [line-break:strict]"

// 読み物の節。広い画面では見出しを左に置き、読み進めても横に残す（AI のページと、取り組みの個別のページで使う）。
// 番号は見出しの左に置き、見出しの 1 行目と右の文の 1 行目を同じ高さにそろえる（xl:items-baseline）。
// 右の先頭が一覧（上に線と余白を持つ dl・ol・ul）のときは、広い画面でその線と余白を外して、同じ高さから始める。
// 見出しが文字だけの時は、言葉の切れ目が分からないブラウザーで、読点の後ろで折る（見出しの欄は、広い画面で 11 字ほど）。
export default function StorySection({ id, no, head, as: Heading = "h2", gap = "mt-16 md:mt-20", bodyClass = "space-y-[1.6em]", children }: { id: string; no: string; head: ReactNode; as?: "h2" | "h3"; gap?: string; bodyClass?: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className={`max-w-7xl mx-auto px-6 ${gap}`}>
      <div className="border-t border-blue-500/25 pt-8 xl:grid xl:grid-cols-[19rem_1fr] xl:items-baseline xl:gap-10">
        <Heading id={id} className="flex scroll-mt-28 items-baseline gap-3 text-[21px] md:text-[26px] xl:text-[24px] leading-[1.5] text-blue-600 font-bold japanese-text [word-break:auto-phrase] xl:sticky xl:top-32">
          <span aria-hidden="true" className="shrink-0 text-blue-400 xl:text-[18px]">{no}</span>
          <span className="min-w-0 [text-wrap:balance]">{typeof head === "string" ? <Phrases text={head} fallback max={11} /> : head}</span>
        </Heading>
        <div className={`story-body mt-6 min-w-0 max-w-4xl xl:mt-0 ${bodyClass}`}>{children}</div>
      </div>
    </section>
  )
}
