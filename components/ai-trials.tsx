import AutoPhrases from "@/components/auto-phrases"
import { AI_TRIALS, trialYear, type AiTrial } from "@/lib/ai-trials"

// 年表の中の、1 件ごとの場所（/ai/trials/#t-saibo など）。lib/ai-trials.ts の id で決める（並びの番号にすると、件を足した時に、前からあるリンクが別の件を指す）。
const trialId = (trial: AiTrial) => `t-${trial.id}`
// 題のまとまりの長さの上限（全角の字数）。題の欄がいちばん狭い時（3 列に並べた、幅 1024px の画面）に 1 行に入る数（15 字）より、1 割ほど小さくする。
const NAME_MAX = 13.5

// 年表の 1 件。くわしい話のページがあるものは、箱全体がそのページへのリンクになる（題に下線）。
// 無いものはリンクにせず、題を本文の色にする（押せないものを、押せそうに見せない）。
// compact は、ほかのページに何件かだけ抜き出して並べる時の形。狭い画面では説明の文を省くので、
// くわしい話のページが無いものは、年表のその件へ移れるようにする（説明は、そこで読める）。
export function TrialCard({ trial, compact = false }: { trial: AiTrial; compact?: boolean }) {
  const href = trial.href ?? (compact ? `/ai/trials/#${trialId(trial)}` : undefined)
  const box = `block h-full rounded-2xl border bg-white px-5 py-4 ${trial.going ? "border-blue-500/40" : "border-dashed border-blue-500/50"}`
  const body = (
    <>
      <span className="flex flex-wrap items-baseline justify-between gap-x-4 font-japanese text-[14px] text-slate-700">
        <span>{trial.when}</span>
        <span className={`font-bold ${trial.going ? "text-blue-700" : "text-slate-600"}`}>{trial.state}</span>
      </span>
      <span className={`mt-1 block japanese-text text-[16px] md:text-[18px] leading-[1.6] [word-break:auto-phrase] [text-wrap:balance] ${href ? "text-blue-600 underline decoration-blue-300 underline-offset-4 group-hover:decoration-blue-600" : "text-slate-800"}`}><AutoPhrases text={trial.name} max={NAME_MAX} /></span>
      <span className={`mt-1 font-japanese font-normal text-[14px] md:text-[15px] leading-[1.7] text-slate-800 ${compact ? "hidden sm:block" : "block"}`}>{trial.text}</span>
    </>
  )
  return href ? (
    <a href={href} className={`group ${box} transition-colors hover:border-blue-600`}>
      {body}
    </a>
  ) : (
    <div className={box}>{body}</div>
  )
}

// AIで試したことの年表。まん中の線（幹）から、左右に枝が出る。塗りの丸は続いているもの、白い丸はやめたもの・止まっているもの・役目を終えたもの。
// 年ごとに区切り、年の見出し（id は y2025 など）へ # で移れる。1 件ごとにも場所（id）があり、# で着いた件は、箱を青い輪で囲んで示す。
// 狭い画面では、左に幹を置いて、上から順に並べる。
export default function AiTrials() {
  const years = [...new Set(AI_TRIALS.map(trialYear))].map((year) => ({ year, trials: AI_TRIALS.filter((trial) => trialYear(trial) === year) }))
  return (
    <div className="relative mt-10 md:mt-12">
      <div aria-hidden="true" className="absolute bottom-0 left-[9px] top-2 w-[2px] bg-gradient-to-b from-blue-300 to-blue-600 lg:left-1/2 lg:-translate-x-1/2" />
      {years.map(({ year, trials }, y) => (
        <section key={year} aria-labelledby={`y${year}`} className={y > 0 ? "pt-4 lg:pt-12" : ""}>
          <h3 id={`y${year}`} className="relative scroll-mt-28 pb-5 lg:pb-8 lg:text-center">
            <span className="inline-flex items-baseline gap-2 rounded-full bg-blue-600 px-4 py-1.5 text-white">
              <span className="text-[18px] font-extrabold leading-none">{year}</span>
              <span className="font-japanese text-[13px] leading-none">{trials.length}件</span>
            </span>
          </h3>
          <ol role="list">
            {trials.map((trial, i) => {
              const left = i % 2 === 0
              return (
                <li key={trial.id} id={trialId(trial)} className={`relative scroll-mt-28 pb-6 pl-10 lg:w-1/2 lg:pb-0 lg:pl-0 [&:target>:last-child]:ring-2 [&:target>:last-child]:ring-blue-500 ${left ? "lg:pr-14" : "lg:ml-auto lg:pl-14"} ${i > 0 ? "lg:-mt-10" : ""}`}>
                  <span aria-hidden="true" className={`absolute left-0 top-[18px] h-5 w-5 rounded-full border-[3px] border-blue-600 ${trial.going ? "bg-blue-600" : "bg-white"} ${left ? "lg:left-auto lg:-right-[10px]" : "lg:-left-[10px]"}`} />
                  <span aria-hidden="true" className={`absolute top-[27px] hidden h-[2px] w-9 lg:block ${trial.going ? "bg-blue-600" : "bg-blue-300"} ${left ? "right-[10px]" : "left-[10px]"}`} />
                  <TrialCard trial={trial} />
                </li>
              )
            })}
          </ol>
        </section>
      ))}
    </div>
  )
}
