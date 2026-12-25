import { AiPageCards } from "@/components/ai-pages"
import { KeepWords } from "@/components/project-card"

// 大きな文。「/」は言葉の切れ目で、画面には出ない。言葉の切れ目が分からないブラウザー（Safari・Firefox）で、
// まとまりの途中では折らないようにする（components/project-card.tsx の KeepWords）。
// 文そのものに「/」は使えない（切れ目として消える）。
// 埼玉のAIのページ（/ai/）の頭は、はじめの 2 つを使う（この並びの頭に文を足すと、そちらに出る文も変わる）。
export const AI_MESSAGE = [
  "AIを/使って、/新しい/リテラシーで/人が/生きていく/時代に/なる。",
  "だから、/これまでの/「仕事」は、/とにかく/潰しましょう。",
  "決まった/処理は/AIに/任せて、/人は/空いた/時間で、/まだ/言葉にも/データにも/なっていない/ものに/向き合う。",
  "スモールチームの/皆さん、/一緒に/始めましょう。",
] as const

export function AiMessageLines({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line) => (
        <p key={line}><KeepWords text={line.split("/").join("")} breaks={line} /></p>
      ))}
    </>
  )
}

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
          <AiMessageLines lines={AI_MESSAGE} />
        </div>
        <div className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-stretch">
          <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 japanese-text">
            AIについて相談する
          </a>
          <a href="/ai/" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 px-7 py-2.5 text-[16px] md:text-[17px] japanese-text text-blue-700 transition-colors hover:bg-blue-600 hover:text-white">
            考え方と実例を見る
          </a>
        </div>
        {/* 埼玉のAIの中のページへの入口。埼玉のAIのページ（/ai/）の頭と同じカードを使う。 */}
        <div className="mt-14 max-w-5xl">
          <AiPageCards except={["/ai/"]} />
        </div>
      </div>
    </section>
  )
}
