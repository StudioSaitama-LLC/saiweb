import { Fragment, type ReactNode } from "react"
import { FlaskConical } from "lucide-react"
import { splitPhrases } from "@/components/auto-phrases"
import { CardArrow } from "@/components/card-more"
import { SaiboPose } from "@/components/saibo-figure"
import { AI_PAGES } from "@/lib/site"

type AiPath = (typeof AI_PAGES)[number]["path"]

const FIGURE = "w-16 shrink-0 md:w-20"

// 声の波の小さな絵。
function Wave() {
  return (
    <svg viewBox="0 0 80 80" className={FIGURE} aria-hidden="true">
      {[14, 30, 50, 26, 62, 38, 54, 22, 12].map((h, i) => (
        <rect key={i} x={2 + i * 9} y={40 - h / 2} width="4" height={h} rx="2" fill="#2563eb" />
      ))}
    </svg>
  )
}

// 年表の小さな絵。塗りの丸は続いているもの、白い丸はやめたもの（components/ai-trials.tsx と同じ印）。
function Spine() {
  return (
    <svg viewBox="0 0 80 80" className={FIGURE} aria-hidden="true">
      <line x1="16" y1="8" x2="16" y2="72" stroke="#93c5fd" strokeWidth="3" strokeLinecap="round" />
      <circle cx="16" cy="18" r="6.5" fill="#2563eb" />
      <rect x="32" y="14" width="40" height="8" rx="4" fill="#2563eb" />
      <circle cx="16" cy="40" r="5" fill="#ffffff" stroke="#2563eb" strokeWidth="3" />
      <rect x="32" y="36" width="28" height="8" rx="4" fill="#bfdbfe" />
      <circle cx="16" cy="62" r="6.5" fill="#2563eb" />
      <rect x="32" y="58" width="44" height="8" rx="4" fill="#2563eb" />
    </svg>
  )
}

const BOX = `${FIGURE} flex aspect-square items-center justify-center rounded-2xl bg-blue-50 text-blue-600`

const FIGURES: Record<AiPath, ReactNode> = {
  "/ai/": (
    <span aria-hidden="true" className={BOX}>
      <span className="hilowave-text text-[22px] md:text-[28px]">SAI</span>
    </span>
  ),
  "/ai/voice/": <Wave />,
  "/ai/saibo/": <SaiboPose pose="hello" className={FIGURE} />,
  "/ai/lab/": (
    <span aria-hidden="true" className={BOX}>
      <FlaskConical className="h-8 w-8 md:h-10 md:w-10" strokeWidth={1.75} />
    </span>
  ),
  "/ai/trials/": <Spine />,
}

// カードの名前。終わりの言葉は「→」と 1 つの箱に入れて、「→」だけが次の行に落ちないようにする。
// この箱は、どのブラウザーのどの幅でも折れない。名前の欄は、いちばん狭い時（/ai/ の、幅 1024px の画面）で 8 字ほどなので、終わりの言葉は短く付ける。
// ほかの言葉も、まとまりの途中では折らない（.phrase）。空白は箱の外に出して、そこで折れるようにしておく。
function CardName({ name }: { name: string }) {
  const pieces = splitPhrases(name)
  const last = pieces.pop()
  return (
    <>
      {pieces.map((piece, i) => (piece.keep ? <span key={i} className="phrase">{piece.text}</span> : <Fragment key={i}>{piece.text}</Fragment>))}
      <span className="whitespace-nowrap">
        {last?.text}
        <CardArrow />
      </span>
    </>
  )
}

// 埼玉のAIのページへの、絵つきの入口。箱全体が、そのページへのリンクになる（リンクの文字は名前だけ）。
// except を渡すと、そのページを除いて並べる（入口の /ai/ とトップでは中のページだけ、中のページの終わりでは自分以外）。
export function AiPageCards({ except = [] }: { except?: readonly AiPath[] }) {
  const pages = AI_PAGES.filter((page) => !except.includes(page.path))
  return (
    <ul role="list" className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
      {pages.map((page) => (
        <li key={page.path} className="group relative flex items-center gap-5 rounded-2xl border border-blue-500/25 bg-white px-5 py-5 transition-colors hover:border-blue-500 md:px-6">
          {FIGURES[page.path]}
          <div className="min-w-0">
            <p className="japanese-text text-[17px] md:text-[19px] leading-[1.5]">
              <a href={page.path} className="text-blue-600 underline-offset-4 after:absolute after:inset-0 group-hover:text-blue-800 group-hover:underline">
                <CardName name={page.name} />
              </a>
            </p>
            <p className="mt-1.5 font-japanese font-normal text-[14px] md:text-[15px] leading-[1.7] text-slate-800">{page.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

// 埼玉のAIのページの終わりに置く、ほかのページへの入口（B面の「ほかのB面も見る」と同じ形）。
export function AiMore({ current }: { current: AiPath }) {
  return (
    <section aria-labelledby="ai-more" className="max-w-7xl mx-auto px-6 mt-20">
      <h2 id="ai-more" className="japanese-text text-[21px] md:text-[26px] text-blue-600">埼玉のAIの、ほかのページ</h2>
      <div className="mt-6 max-w-5xl">
        <AiPageCards except={[current]} />
      </div>
    </section>
  )
}
