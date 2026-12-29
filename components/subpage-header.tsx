import type { ReactNode } from "react"
import Breadcrumb from "@/components/breadcrumb"
import Phrases from "@/components/phrases"
import { COMPANY } from "@/lib/site"

// 題が 1 行に入らない時に、後ろで折ってよい言葉（「スタジオサイタマの／没企画シリーズ」「スタジオサイタマ／合同会社」のように折る）。
const BREAK_AFTER = [`${COMPANY.name}の`, COMPANY.name, "WAZAO-IPPONの"]

// 下のページの頭。現在地（パンくず）・大きな英字・ページの見出し（h1）を並べる。
// 大きな英字は飾り。すぐ下の h1 がページの名前を言うので、読み上げでは飛ばす。
// tabs: 同じまとまりのページを行き来する並び（埼玉のAIのページだけ）。
// long: 大きな英字が長い時（11 字ほど。人の名前など）に、狭い幅でも 1 行に入る大きさにする。
// breakAfter: 題が 1 行に入らない時に、後ろで折ってよい言葉（上の BREAK_AFTER に足す）。
export default function SubpageHeader({ eyebrow, title, current, parents, tabs, long = false, breakAfter = [] }: { eyebrow: string; title: string; current: string; parents?: readonly { path: string; name: string }[]; tabs?: ReactNode; long?: boolean; breakAfter?: readonly string[] }) {
  return (
    <header className="max-w-7xl mx-auto px-6 pt-36 md:pt-44">
      <Breadcrumb current={current} parents={parents} />
      {tabs}
      <p aria-hidden="true" className={`hilowave-text mt-10 text-left ${long ? "text-[clamp(34px,11.5vw,168px)]" : "text-[clamp(40px,14vw,200px)]"}`}>{eyebrow}</p>
      <h1 className="mt-8 text-[24px] sm:text-[28px] md:text-[40px] text-blue-500 font-bold japanese-text [font-feature-settings:'palt'] [text-wrap:balance] [word-break:auto-phrase]"><Phrases text={title} after={breakAfter.length ? [...BREAK_AFTER, ...breakAfter] : BREAK_AFTER} /></h1>
    </header>
  )
}
