import { SaiboPose } from "@/components/saibo-figure"

// 声の波の小さな絵。
function Wave() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 shrink-0 md:w-20" aria-hidden="true">
      {[14, 30, 50, 26, 62, 38, 54, 22, 12].map((h, i) => (
        <rect key={i} x={2 + i * 9} y={40 - h / 2} width="4" height={h} rx="2" fill="#2563eb" />
      ))}
    </svg>
  )
}

const CARDS = [
  {
    href: "/ai/voice/",
    label: "声の記録について",
    text: "代表の加藤千晃は、日々の会話を録音して貯め、AIの手がかりにしています。",
    figure: <Wave />,
  },
  {
    href: "/ai/saibo/",
    label: "サイ坊について",
    text: "スタジオサイタマには、人の会話に入って仕事を進めるAIエージェント「サイ坊」がいます。",
    figure: <SaiboPose pose="hello" className="w-16 shrink-0 md:w-20" />,
  },
]

// トップの「AI」の節。大きな文は、埼玉のAIのページ（/ai/）の頭と同じ考えを短く言う。
export default function AiSection() {
  return (
    <section aria-labelledby="ai-heading" className="mt-32 w-full pb-20 md:pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-14">
          <h2 id="ai-heading">
            <span aria-hidden="true" className="hilowave-text block text-left text-[clamp(40px,16vw,256px)]">SAI</span>
            <span className="sr-only">埼玉のAI、略してサイ（SAI）</span>
          </h2>
          <p aria-hidden="true" className="mt-8 japanese-text text-[18px] md:text-[24px] text-blue-700">埼玉のAI、略してサイ。</p>
        </div>
        <div className="max-w-5xl space-y-[0.6em] text-blue-500 text-[20px] sm:text-[24px] md:text-[36px] leading-[1.6] text-left japanese-text [word-break:auto-phrase]" style={{ fontWeight: 900 }}>
          <p>AIを使って、新しいリテラシーで人が生きていく時代になる。</p>
          <p>だから、これまでの「仕事」は、とにかく潰しましょう。</p>
          <p>決まった処理はAIに任せて、人は空いた時間で、まだ言葉にもデータにもなっていないものに向き合う。</p>
          <p>スモールチームの皆さん、一緒に始めましょう。</p>
        </div>
        <div className="mt-14 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 japanese-text">
            AIについて相談する
          </a>
          <a href="/ai/" className="text-blue-600 hover:text-blue-700 text-base md:text-lg font-bold underline underline-offset-4 japanese-text">
            考え方と実例を見る
          </a>
        </div>
        <ul className="mt-14 grid max-w-5xl grid-cols-1 gap-5 md:grid-cols-2">
          {CARDS.map((card) => (
            <li key={card.href} className="relative flex items-center gap-5 rounded-2xl border border-blue-500/25 bg-white px-5 py-5 transition-colors hover:border-blue-500 md:px-6">
              {card.figure}
              <div>
                <p className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">{card.text}</p>
                <p className="mt-2">
                  <a href={card.href} className="after:absolute after:inset-0 text-blue-600 text-base font-bold underline underline-offset-4 japanese-text">
                    {card.label}
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-5xl font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">
          続いているものも、やめたものも、
          <a href="/ai/#trials" className="text-blue-600 font-bold underline underline-offset-4 japanese-text hover:text-blue-700">AIで試したことの年表</a>
          に並べています。
        </p>
      </div>
    </section>
  )
}
