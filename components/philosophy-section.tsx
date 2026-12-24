import AutoPhrases from "@/components/auto-phrases"
import Phrases from "@/components/phrases"

// PHILOSOPHY（考え方）。代表 加藤千晃の日々の言葉から組んだ 7 本の柱。
const ITEMS = [
  {
    no: "01",
    en: "NOTHING WASTED",
    title: "無駄と言われるものに、光を当てる",
    text: "経済合理性のない活動だと、数えきれないほど言われてきた。いまではそれを褒め言葉だと思えるようになってきたし、そういう活動にこそ未来へのヒントがあると確信している。",
  },
  {
    no: "02",
    en: "STUBBORN THINGS",
    title: "凝り固まった存在に、焦点を当てる",
    text: "それだけを、ずっとやり続けている存在がいる。和竿の職人や、ローカルでの営みをやめない人たちだ。凝り固まって見えるものを、無理に矯正しなくていい。凝り固まったものが、曲がらずに価値になる世界をつくりたい。",
  },
  {
    no: "03",
    en: "UNCOLLECTED DATA",
    title: "取れていないものを、取りに行く",
    text: "データベースには、これまで取れてきたものしか入っていない。釣り場にいるおじいちゃんしか知らないことのように、まだ取れていないものがある。それをどう取るかを考えている。",
  },
  {
    no: "04",
    en: "FIELD SENSING",
    title: "現場に出て、からだで測る",
    text: "人間は、世界の端っこに立って、まだデータになっていないものを感じとる感覚器なんだと思う。川の流れに手を入れ、Apple Watchで水温を測って、そのときの水辺の様子とあわせて記録する「ミズベクエスト」は、一人ひとりの感覚と体験を残すための試作だ。",
  },
  {
    no: "05",
    en: "WORKSHOP",
    title: "場をつくって、本音を聞く",
    text: "これまで取れてこなかった本音がある。ワークショップは、それを取るための場だ。顔を合わせ、その場のムードを感じながら、引き出していく。",
  },
  {
    no: "06",
    en: "GOOD COMPANY",
    title: "気のいい仲間と、いい話をする",
    text: "処理と記憶だけなら、もうAIでいい。価値は、無駄な助走や寄り道の話に挟まれて出てくる。だから、どんな人とどんな話をするかが、いちばん大事になっていくと思う。気のいい仲間と集まっていれば、いいことが起きる。その感覚を、本当にしたい。",
  },
  {
    no: "07",
    en: "NEW LITERACY",
    title: "AIの使い方より、人がどう変わるか",
    text: "AIのリテラシーとは、使い方の話ではないと思っている。決まった処理をAIが引き受けたあと、人はどう変わり、どう生きるのか。良いとされてきたやり方のほかに、別の「良い」があるはずだ。そう思って生きる人が増えるといい。",
  },
] as const

export default function PhilosophySection() {
  return (
    <section id="philosophy" aria-labelledby="philosophy-heading" className="w-full max-w-7xl mx-auto px-6 pt-24 pb-8">
      {/* 見た目は英字の大きな見出しのまま。読み上げと検索には、日本語の見出しを同じ h2 の中で渡す。 */}
      <h2 id="philosophy-heading">
        <span aria-hidden="true" className="hilowave-text block text-left text-[clamp(40px,14vw,200px)]">PHILOSOPHY</span>
        <span className="sr-only">スタジオサイタマの考え方（PHILOSOPHY）</span>
      </h2>
      <p className="mt-10 text-[24px] sm:text-[28px] md:text-[36px] text-blue-500 japanese-text"><Phrases text="最大公約数の外に、サイタマがある。" /></p>
      <p className="mt-8 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
        世の中にある解決策は、どうしても最大公約数になる。東京で正解とされるやり方が、ほかの街でも正解とは限らない。社名に「サイタマ」と入れているのは、主流のやり方ではない、その場所ならではのやり方があるはずだと思っているからだ。
      </p>
      <ol className="mt-14 border-t border-blue-500/25">
        {ITEMS.map((item) => (
          <li key={item.no} className="grid grid-cols-1 md:grid-cols-[150px_1fr] lg:grid-cols-[150px_420px_1fr] gap-x-10 gap-y-3 py-9 border-b border-blue-500/25">
            <div>
              <span aria-hidden="true" className="block font-extrabold text-[44px] leading-none tracking-[-0.02em] text-blue-500">{item.no}</span>
              <span className="mt-3 block text-[12px] font-extrabold tracking-[0.08em] text-blue-600">{item.en}</span>
            </div>
            <h3 className="japanese-text text-[21px] md:text-[24px] leading-[1.6] text-blue-600 md:col-start-2"><AutoPhrases text={item.title} max={14} /></h3>
            <p className="font-japanese font-normal text-[16px] leading-[1.8] text-slate-800 md:col-start-2 lg:col-start-3">{item.text}</p>
          </li>
        ))}
      </ol>
      <p className="mt-12 max-w-4xl japanese-text text-[19px] md:text-[24px] leading-[1.9] text-blue-600 [word-break:auto-phrase]">
        <AutoPhrases text="からだを使うことと、高度に効率化した仕組みをつくること。" max={15.5} />
        <br className="hidden md:inline" />
        <AutoPhrases text="どっちかじゃなくて、どっちも大事だと思っている。" max={15.5} />
      </p>
      <p className="mt-6 font-japanese font-normal text-sm text-blue-700">代表 加藤千晃の、日々の言葉から</p>
      <p className="mt-4">
        <a href="/company/#words" className="inline-flex min-h-[44px] items-center japanese-text text-[15px] text-blue-600 underline underline-offset-4 hover:text-blue-700"><span className="[word-break:auto-phrase]"><AutoPhrases text="この考え方に至るまでの、会社の言葉の移り変わり" max={19} /></span></a>
      </p>
    </section>
  )
}
