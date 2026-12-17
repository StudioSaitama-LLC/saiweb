import { SERVICES } from "@/lib/site"
import { projectTagLink } from "@/lib/projects"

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

      {/* ABILITY（カテゴリごとのボックス。会社概要のページと同じ一覧）。押すと、その語で絞り込んだ取り組みの一覧が開く。該当する取り組みがまだ無い語は、押せない札にする。 */}
      <div className="mt-12 space-y-8">
        {SERVICES.map((cat) => (
          <div key={cat.label}>
            <h3 className="text-xl font-bold text-blue-700 mb-2">{cat.label}</h3>
            <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {cat.items.map((word) => {
                const link = projectTagLink(word)
                return (
                  <li key={word}>
                    {link ? (
                      <a
                        href={link.href}
                        className="flex h-full flex-col items-center justify-center rounded-xl border-2 border-blue-400 bg-white px-2 py-3 text-center text-base font-bold text-blue-700 transition-colors duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white"
                      >
                        {word}
                        <span className="mt-1 text-[13px] font-medium underline underline-offset-4">取り組み {link.count}件</span>
                      </a>
                    ) : (
                      <span className="flex h-full items-center justify-center rounded-xl bg-blue-100 px-2 py-3 text-center text-base font-bold text-blue-700">{word}</span>
                    )}
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
