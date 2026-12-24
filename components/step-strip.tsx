import { Clock, Database, FileText, Globe, LibraryBig, Mic, Quote, ShieldCheck, Sparkles, User, UserCheck } from "lucide-react"
import AutoPhrases from "@/components/auto-phrases"

const ICONS = { mic: Mic, database: Database, library: LibraryBig, sparkles: Sparkles, user: User, shield: ShieldCheck, globe: Globe, quote: Quote, file: FileText, check: UserCheck, clock: Clock }
export type StepIcon = keyof typeof ICONS

// 取り組みの流れを、4 つの印で見せる小さな図。AI がする所は淡い青の面、行き先は青い面にする。
export default function StepStrip({ name, steps, large = false }: { name: string; steps: { icon: StepIcon; label: string }[]; large?: boolean }) {
  return (
    <ol role="list" aria-label={`${name}の流れ`} className={`grid grid-cols-4 ${large ? "max-w-3xl" : ""}`}>
      {steps.map((step, i) => {
        const Icon = ICONS[step.icon]
        const last = i === steps.length - 1
        const tone = step.icon === "sparkles" ? "bg-[#dbe7ff] text-blue-700" : last ? "bg-blue-600 text-white" : "bg-white text-blue-600"
        return (
          <li key={step.label} className="relative flex flex-col items-center px-1 text-center">
            {last ? null : <span aria-hidden="true" className={`absolute left-[calc(50%+32px)] right-[calc(-50%+32px)] border-t-[1.5px] border-blue-400 ${large ? "top-[27px] md:top-[35px] md:left-[calc(50%+42px)] md:right-[calc(-50%+42px)]" : "top-[27px]"}`} />}
            <span className={`flex items-center justify-center rounded-2xl border-[1.5px] border-blue-600 ${tone} ${large ? "h-14 w-14 md:h-[72px] md:w-[72px]" : "h-14 w-14"}`}>
              <Icon aria-hidden="true" strokeWidth={1.7} className={large ? "h-6 w-6 md:h-8 md:w-8" : "h-6 w-6"} />
            </span>
            {/* 言葉の欄は、いちばん狭い時（画面の幅 375px）で 4 字半ほど。「AIが／更新の案」のように、言葉のまとまりで折る。 */}
            <span className={`mt-2.5 japanese-text leading-[1.45] text-slate-800 [word-break:auto-phrase] [text-wrap:balance] ${large ? "text-[12.5px] md:text-[15px]" : "text-[12.5px]"}`}><AutoPhrases text={step.label} max={4.2} /></span>
          </li>
        )
      })}
    </ol>
  )
}
