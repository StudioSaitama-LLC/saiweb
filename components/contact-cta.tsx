import Phrases from "@/components/phrases"
import { contactHref } from "@/lib/contact"

const DEFAULT_LEAD = "まだ言葉になっていない段階から、ご相談を受け付けています。"
// 上の 1 文で、読点までが 1 行に入らない狭い幅の時に、後ろで折ってよい言葉（「まだ言葉になっていない／段階から、」のように折る）。
const LEAD_BREAK_AFTER = ["なっていない"]
const DEFAULT_NEXT = { label: "埼玉のAIの考え方と実例を見る", href: "/ai/" }

type Actions = { label?: string; about?: string; next?: { label: string; href: string } | null }

// 「〜について相談する」のボタンが狭い幅で 2 行に折れる時は、「〜について」の後ろで折る（「に」と「ついて」の間で折れないように）。
function LabelText({ text }: { text: string }) {
  const at = text.indexOf("について")
  if (at < 0) return <>{text}</>
  const cut = at + "について".length
  return (
    <>
      <span className="inline-block">{text.slice(0, cut)}</span>
      <span className="inline-block">{text.slice(cut)}</span>
    </>
  )
}

// お問い合わせのボタンと、その下の「次に読むページ」へのリンク。どのページでも同じ大きさ・同じ並びにする。
// label: ボタンの文字。about: フォームの件名を引く鍵（lib/contact.ts。取り組みは slug）。next: 次に読むページ（null を渡すと出さない）。
export function ContactActions({ label = "お問い合わせ", about, next = DEFAULT_NEXT }: Actions) {
  return (
    <div className="flex flex-col items-center gap-5">
      <a href={contactHref(about)} className="rounded-full bg-blue-600 px-6 py-4 text-center text-lg font-bold text-white shadow-lg transition-all duration-300 hover:bg-blue-700 japanese-text [text-wrap:balance] [word-break:auto-phrase] md:px-10 md:text-xl">
        <LabelText text={label} />
      </a>
      {next ? (
        <a href={next.href} className="inline-flex min-h-[44px] items-center text-base font-bold text-blue-600 underline underline-offset-4 hover:text-blue-700 japanese-text">
          {next.label}
        </a>
      ) : null}
    </div>
  )
}

// 下のページの終わりに置く、お問い合わせへの入口。どのページでも同じ形（上の 1 文・ボタン・次に読むページ）にそろえる。
// lead: 上の 1 文。note: 小さな補足。
export default function ContactCta({ lead = DEFAULT_LEAD, note, ...actions }: { lead?: string; note?: string } & Actions) {
  return (
    <section aria-label="お問い合わせ" className="max-w-7xl mx-auto px-6 mt-24 mb-24 text-center">
      <p className="japanese-text text-[20px] md:text-[26px] leading-[1.8] text-blue-600 [text-wrap:balance] [word-break:auto-phrase]"><Phrases text={lead} after={LEAD_BREAK_AFTER} /></p>
      {note ? <p className="mt-4 font-japanese font-normal text-[15px] leading-[1.75] text-slate-600">{note}</p> : null}
      <div className="mt-10">
        <ContactActions {...actions} />
      </div>
    </section>
  )
}
