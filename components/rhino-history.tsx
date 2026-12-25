import AutoPhrases from "@/components/auto-phrases"
import { ZoomGroup, ZoomTile } from "@/components/image-dialog"
import { DOODLES } from "@/lib/doodles"

// 会社のサイの移り変わり。絵は lib/doodles.ts の id で選ぶ（年の順）。
const STEPS: { id: string; when: string; text: string; focus?: string }[] = [
  { id: "rhino-2019", when: "2019.5", text: "会社をつくった月の資料にいたサイ" },
  { id: "saibo-sun", when: "2019.8", text: "サイのツノをかぶった少年、初代の「サイ坊」", focus: "78% 50%" },
  { id: "rhino-neon", when: "2020.4", text: "蛍光色の、太い線" },
  { id: "rhino-blue", when: "2020.5", text: "会社のサイトの表紙の案" },
  { id: "sauna-sugoi", when: "2021.2", text: "サウナの丸いしるし" },
  { id: "rhino-psyche-1", when: "2022.11", text: "AIに描かせた、うずまき" },
  { id: "rhino-card", when: "2024.11", text: "名刺のサイ" },
  { id: "newyear-flat", when: "2024.12", text: "年賀状のサイ" },
  { id: "rhino-line", when: "2025.4", text: "線だけで描いたサイ" },
  { id: "toy-orange", when: "2025.5", text: "透明なおもちゃ" },
  { id: "newyear-horse", when: "2025.12", text: "競馬場を駆ける、午年のサイ" },
  { id: "saibo-hero", when: "2026.6", text: "AIエージェントになった「サイ坊」" },
]

// 絵が見つかった物だけを並べる（窓の中の順番と、並びの順番を合わせるため、先に選んでおく）。
const ROWS = STEPS.flatMap((step) => {
  const doodle = DOODLES.find((x) => x.id === step.id)
  return doodle ? [{ step, doodle }] : []
})

// 絵は、押すと大きく見られる（窓の中の題と時期は、下の壁の窓と同じ書き方）。
export default function RhinoHistory() {
  return (
    <ZoomGroup
      tall={false}
      images={ROWS.map(({ doodle: d }) => ({
        src: d.src,
        alt: d.alt,
        title: d.title,
        note: `${d.when}${d.how === "AI" ? "　AIの絵" : d.how === "手描き" ? "　手描き" : ""}`,
        href: d.href,
        hrefLabel: d.hrefLabel,
      }))}
    >
      <ol role="list" className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {ROWS.map(({ step, doodle: d }, index) => (
          <li key={step.id}>
            <ZoomTile index={index} label={`${d.alt}を大きく見る`} className="overflow-hidden rounded-xl border border-blue-500/20 bg-white">
              <img src={d.src} alt={d.alt} loading="lazy" decoding="async" className="aspect-square w-full object-cover" style={{ objectPosition: step.focus ?? d.focus }} />
            </ZoomTile>
            <p className="mt-2.5 text-[18px] font-bold leading-none text-blue-600">{step.when}</p>
            {/* 説明の欄は、いちばん狭い時（6 列に並ぶ、画面の幅 1024px）で 10 字半ほど。 */}
            <p className="mt-1.5 font-japanese text-[14px] leading-[1.6] text-slate-800 [word-break:auto-phrase] caption-balance"><AutoPhrases text={step.text} max={9.5} /></p>
          </li>
        ))}
      </ol>
    </ZoomGroup>
  )
}
