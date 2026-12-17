import { DOODLES } from "@/lib/doodles"

// 会社のサイの移り変わり。絵は lib/doodles.ts の id で選ぶ（年の順）。
const STEPS: { id: string; when: string; text: string; focus?: string }[] = [
  { id: "saibo-sun", when: "2019.8", text: "サイのツノをかぶった少年、初代の「サイ坊」", focus: "78% 50%" },
  { id: "iine-sai", when: "2020.4", text: "「イイねを押すと増えるサイ」の、最初の1匹" },
  { id: "site-2020", when: "2020.5", text: "会社のサイトの表紙のサイ" },
  { id: "figure-wood", when: "2020.10", text: "木彫りのサイと、石のサイ" },
  { id: "hats-color", when: "2022.1", text: "サイのツノの帽子" },
  { id: "dragon-bold", when: "2023.12", text: "辰年の年賀状の案" },
  { id: "logo-spiral", when: "2024.12", text: "うずまきのロゴの案" },
  { id: "newyear-flat", when: "2024.12", text: "釣りをする、年賀状のサイ" },
  { id: "rhino-line", when: "2025.4", text: "線だけで描いたサイ" },
  { id: "horn-sunset", when: "2025.5", text: "夕日に浮かぶサイ" },
  { id: "saibo-hero", when: "2026.6", text: "AIエージェントになった「サイ坊」" },
  { id: "rhino-yellow", when: "2026.6", text: "子どものサイ" },
]

export default function RhinoHistory() {
  return (
    <ol role="list" className="grid grid-cols-2 gap-x-4 gap-y-7 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {STEPS.map((step) => {
        const d = DOODLES.find((x) => x.id === step.id)
        if (!d) return null
        return (
          <li key={step.id}>
            <div className="overflow-hidden rounded-xl border border-blue-500/20 bg-white">
              <img src={d.src} alt={d.alt} loading="lazy" decoding="async" className="aspect-square w-full object-cover" style={{ objectPosition: step.focus ?? d.focus }} />
            </div>
            <p className="mt-2.5 text-[18px] font-bold leading-none text-blue-600">{step.when}</p>
            <p className="mt-1.5 font-japanese text-[14px] leading-[1.6] text-slate-800 [word-break:auto-phrase]">{step.text}</p>
          </li>
        )
      })}
    </ol>
  )
}
