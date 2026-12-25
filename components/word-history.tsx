import AutoPhrases from "@/components/auto-phrases"
import Timeline from "@/components/timeline"
import { Points } from "@/components/story-parts"
import { WORDS, WORDS_KEPT } from "@/lib/company-words"

// 会社概要の「会社の言葉の移り変わり」。標語と名乗りを年の順に並べ、変わらなかったものを最後に置く。
export default function WordHistory() {
  return (
    <section id="words" aria-labelledby="words-heading" className="max-w-7xl mx-auto px-6 mt-16 scroll-mt-28">
      <h2 id="words-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">会社の言葉の移り変わり</h2>
      <div className="mt-6 max-w-[40em] space-y-[1.6em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
        <p>会社の名乗りは、7年のあいだに何度も変わりました。サウナ、釣り、AIと、仕事の中心が移るたびに言い直してきたからです。</p>
        <p>それでも、言っていることは変わっていません。効率や目的の外にあって、無駄と言われるものに、価値を見いだすことです。</p>
      </div>
      <Timeline items={WORDS} className="mt-10 max-w-5xl md:mt-12" />
      <h3 className="mt-14 japanese-text text-[18px] md:text-[20px] text-slate-800"><AutoPhrases text="言い方が変わっても、変わらなかったもの" max={16} /></h3>
      <div className="mt-4">
        <Points items={WORDS_KEPT} />
      </div>
    </section>
  )
}
