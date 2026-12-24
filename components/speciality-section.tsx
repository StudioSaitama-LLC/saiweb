import AutoPhrases from "@/components/auto-phrases"
import Phrases from "@/components/phrases"
import SectionHeading from "@/components/section-heading"
import { SERVICES } from "@/lib/site"

export function SpecialitySection() {
  return (
    <section id="speciality" aria-labelledby="speciality-heading" className="w-full max-w-7xl mx-auto px-6 mt-32 mb-32 scroll-mt-28">
      <SectionHeading id="speciality-heading" en="SPECIALITY" ja="スタジオサイタマに頼めること（SPECIALITY）" />
      <div className="text-[20px] sm:text-[24px] md:text-[36px] text-blue-500 mt-8 font-bold japanese-text"><Phrases text="現場でブリコラージュし、領域を跨いでサイ適を描く" /></div>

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

      {/* 頼めることを、相手の言葉で 1 文ずつ言う。下に、実際にした仕事を並べる（それぞれのページへ飛ぶ）。 */}
      <h3 className="mt-20 japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600"><AutoPhrases text="たとえば、こんなことを一緒にできます" max={13} /></h3>
      <ul role="list" className="mt-8 grid grid-cols-1 gap-x-14 border-t border-blue-500/25 md:grid-cols-2">
        {SERVICES.map((area) => (
          <li key={area.label} className="border-b border-blue-500/25 py-8">
            <p className="japanese-text text-[13px] font-bold text-blue-700">{area.labelJa}</p>
            <h4 className="mt-2 japanese-text text-[20px] md:text-[24px] leading-[1.5] text-blue-600 [word-break:auto-phrase]"><AutoPhrases text={area.ask} max={12} /></h4>
            <ul role="list" className="mt-4">
              {area.examples.map((ex) => (
                <li key={ex.slug}>
                  <a href={`/projects/${ex.slug}/`} className="group flex min-h-[44px] flex-wrap items-baseline gap-x-3 py-1.5 font-japanese font-normal text-[15px] md:text-[16px] leading-[1.7] text-slate-800">
                    <span className="underline decoration-blue-500 underline-offset-4 group-hover:text-blue-700 group-hover:decoration-blue-700">{ex.text}</span>
                    <span className="text-[13px] text-blue-700">{ex.who}</span>
                  </a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
      {/* 頼めることを読み終えた所から、そのまま相談へ進めるようにする。 */}
      <div className="mt-12 flex">
        <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 japanese-text">
          相談する
        </a>
      </div>
    </section>
  )
}
