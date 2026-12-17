import { SERVICES } from "@/lib/site"
import { projectAreaLink } from "@/lib/projects"

export function SpecialitySection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-6 mt-32 mb-32">
      <h2 className="font-extrabold text-left text-[#3B82F6] leading-[0.8] tracking-[-0.02em] font-inter text-[clamp(40px,16vw,256px)]">SPECIALITY</h2>
      <div className="text-[20px] sm:text-[24px] md:text-[36px] text-blue-500 mt-8 font-bold japanese-text">現場でブリコラージュし、領域を跨いでサイ適を描く</div>

      {/* 3枚のカード（バリュー） */}
      <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* CHOICE: ALTERNATIVE */}
        <div className="rounded-2xl p-10 bg-[#2563eb] text-white flex flex-col h-full shadow-xl relative">
          <span className="absolute -top-5 left-6 bg-white text-[#2563eb] font-extrabold text-lg px-6 py-2 rounded-full shadow-md border-2 border-[#2563eb] select-none" style={{letterSpacing: '0.08em'}}>CHOICE</span>
          <h3 className="font-extrabold text-3xl mb-4 tracking-tight text-white mt-4">ALTERNATIVE</h3>
          <div className="text-lg font-semibold mb-2 mt-2 text-white">オルタナティブを選ぶ、という選択</div>
          <div className="border-t-2 border-white/40 my-3 w-12" />
          <p className="whitespace-pre-line text-base leading-relaxed text-white">
            主流に流されず、あえて傍流に立つ。
            常識や枠組みに縛られずに選ぶことで、新しい価値と可能性を拓く。
          </p>
        </div>
        {/* TRUST: SMALL TEAMS */}
        <div className="rounded-2xl p-10 bg-[#2563eb] text-white flex flex-col h-full shadow-xl relative">
          <span className="absolute -top-5 left-6 bg-white text-[#2563eb] font-extrabold text-lg px-6 py-2 rounded-full shadow-md border-2 border-[#2563eb] select-none" style={{letterSpacing: '0.08em'}}>TRUST</span>
          <h3 className="font-extrabold text-3xl mb-4 tracking-tight text-white mt-4">SMALL TEAMS</h3>
          <div className="text-lg font-semibold mb-2 mt-2 text-white">小さなチームだからこそ動かせる</div>
          <div className="border-t-2 border-white/40 my-3 w-12" />
          <p className="whitespace-pre-line text-base leading-relaxed text-white">
            中小企業や小規模チームの素早い意思決定、しなやかな挑戦力。
            その特性こそが時代を動かす力になると信じている。
          </p>
        </div>
        {/* POWER: BEYOND “WORK” */}
        <div className="rounded-2xl p-10 bg-[#2563eb] text-white flex flex-col h-full shadow-xl relative">
          <span className="absolute -top-5 left-6 bg-white text-[#2563eb] font-extrabold text-lg px-6 py-2 rounded-full shadow-md border-2 border-[#2563eb] select-none" style={{letterSpacing: '0.08em'}}>POWER</span>
          <h3 className="font-extrabold text-3xl mb-4 tracking-tight text-white mt-4">BEYOND “WORK”</h3>
          <div className="text-lg font-semibold mb-2 mt-2 text-white">決まった業務は、AIに任せてなくす</div>
          <div className="border-t-2 border-white/40 my-3 w-12" />
          <p className="whitespace-pre-line text-base leading-relaxed text-white">
            そもそも要らなくなる形から、業務を組み直す。
            空いた時間で、その会社にしかないものに向き合う。
          </p>
        </div>
      </div>

      {/* 仕事の領域は 4 つだけを見せる。細かい内容（事業構想・AI導入設計など）は、会社概要のページ・取り組みのページ・構造化データに書いてある。 */}
      <ul className="mt-16 grid grid-cols-1 border-t border-blue-500/25 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((area) => {
          const link = projectAreaLink(area.label)
          return (
            <li key={area.label} className="border-b border-blue-500/25">
              <a href={link.href} className="group block h-full py-7 pr-6">
                <span className="block font-inter text-[14px] font-bold text-blue-700">{area.label}</span>
                <span className="mt-2 block japanese-text text-[20px] md:text-[22px] leading-[1.5] text-blue-600 [word-break:auto-phrase]">{area.labelJa}</span>
                <span className="mt-3 block text-[14px] font-medium text-blue-700 underline underline-offset-4 group-hover:text-blue-900">取り組み {link.count}件</span>
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
