import type { ReactNode } from "react"

export const BODY_TEXT = "max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800 [line-break:strict]"

// 読み物の節。広い画面では見出しを左に置き、読み進めても横に残す（取り組みの個別のページと同じ形）。
export default function StorySection({ id, no, head, children }: { id: string; no: string; head: ReactNode; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
      <div className="border-t border-blue-500/25 pt-8 xl:grid xl:grid-cols-[18rem_1fr] xl:gap-12">
        <h2 id={id} className="scroll-mt-28 text-[21px] md:text-[26px] leading-[1.5] text-blue-600 font-bold japanese-text [word-break:auto-phrase] xl:sticky xl:top-32 xl:self-start">
          <span aria-hidden="true" className="mr-3 text-blue-400 xl:mb-2 xl:block xl:text-[18px]">{no}</span>
          {head}
        </h2>
        <div className="mt-6 max-w-4xl space-y-[1.6em] xl:mt-0">{children}</div>
      </div>
    </section>
  )
}
