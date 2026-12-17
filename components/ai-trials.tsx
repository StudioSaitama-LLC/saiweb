import { AI_TRIALS } from "@/lib/ai-trials"

// AIで試したことの年表。まん中の線（幹）から、左右に枝が出る。塗りの丸は続いているもの、白い丸はやめたもの・止まっているもの。
// 狭い画面では、左に幹を置いて、上から順に並べる。
export default function AiTrials() {
  return (
    <ol role="list" className="relative mt-10 md:mt-12">
      <li aria-hidden="true" className="absolute bottom-0 left-[9px] top-2 w-[2px] bg-gradient-to-b from-blue-300 to-blue-600 lg:left-1/2 lg:-translate-x-1/2" />
      {AI_TRIALS.map((trial, i) => {
        const left = i % 2 === 0
        return (
          <li key={trial.name} className={`relative pb-6 pl-10 lg:w-1/2 lg:pb-0 lg:pl-0 ${left ? "lg:pr-14" : "lg:ml-auto lg:pl-14"} ${i > 0 ? "lg:-mt-10" : ""}`}>
            <span aria-hidden="true" className={`absolute left-0 top-[18px] h-5 w-5 rounded-full border-[3px] border-blue-600 ${trial.going ? "bg-blue-600" : "bg-white"} ${left ? "lg:left-auto lg:-right-[10px]" : "lg:-left-[10px]"}`} />
            <span aria-hidden="true" className={`absolute top-[27px] hidden h-[2px] w-9 lg:block ${trial.going ? "bg-blue-600" : "bg-blue-300"} ${left ? "right-[10px]" : "left-[10px]"}`} />
            <a href={trial.href} className={`group block rounded-2xl border bg-white px-5 py-4 transition-colors hover:border-blue-600 ${trial.going ? "border-blue-500/40" : "border-dashed border-blue-500/50"}`}>
              <span className="flex flex-wrap items-baseline justify-between gap-x-4 font-japanese text-[14px] text-slate-700">
                <span>{trial.when}</span>
                <span className={`font-bold ${trial.going ? "text-blue-700" : "text-slate-600"}`}>{trial.state}</span>
              </span>
              <span className="mt-1 block japanese-text text-[16px] md:text-[18px] leading-[1.6] text-blue-600 underline-offset-4 group-hover:underline [word-break:auto-phrase]">{trial.name}</span>
              <span className="mt-1 block font-japanese font-normal text-[14px] md:text-[15px] leading-[1.7] text-slate-800">{trial.text}</span>
            </a>
          </li>
        )
      })}
    </ol>
  )
}
