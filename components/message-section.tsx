import { InfiniteScroll } from "@/components/InfiniteScroll"
import Phrases from "@/components/phrases"

export default function MessageSection() {
  return (
    <div className="hero-gradient py-24 snap-start">
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-10 japanese-text text-left">
          {/* かぎかっこと読点のまとまりごとに折る（どのブラウザーでも、まとまりの途中では折らない。最後の行に 1〜2 字だけ残らない）。
              スマホの幅では、いちばん長いまとまり（11 字）が 1 行に入るように、字の大きさを画面の幅に合わせる
              （30px が上限で、幅 384px から上は 30px。48px は、文字の大きさが既定の時の、左右の余白 px-6 の分）。
              それでも 1 行に入らない時は、「それ、」「って言われる」「どこか」の後ろでも折れる。 */}
          <p className="text-[length:clamp(20px,calc((100vw-48px)/11.2),30px)] md:text-2xl lg:text-4xl text-blue-500 mb-8 [word-break:auto-phrase]">
            <Phrases text="「それ、意味あるの？」って言われるものに、どこか惹かれてしまう。" after={["「それ、", "って言われる", "どこか"]} />
          </p>
          {/* 下の文も同じ考え方。改行で区切った短い行（いちばん長い行で 17 字）が 1 行に入るように、
              幅 390px より狭い画面では、字の大きさを画面の幅に合わせる（20px が上限）。
              1 行に入らない長い行と「我々が探すのは、…」の文は、読点のまとまりごとに折る
              （どのブラウザーでも「思ってい／る。」「傍／流。」のように、行の終わりに 1〜2 字だけ残らない）。
              いちばん長い行は、縦のスクロールバーの分だけ欄が狭い時に入らなくなる（100vw はバーの幅を含む）ので、
              「新しい価値がある」の後ろで折れるようにする（「…ならな／い。」にしない）。 */}
          <div className="text-[length:clamp(15px,calc((100vw-48px)/17.1),20px)] md:text-[24px] text-blue-500 leading-[1.8] sm:leading-[2] space-y-4 font-bold">
            <p>
              <Phrases text="効率とか、正解とか、そういうものを追い求める中で、" /><br />
              <Phrases text="静かに失われていったコトがあると思っている。" after={["コトがあると"]} /><br />
              そんな曖昧で扱いづらいものにこそ<br />
              人々の熱狂や、文化の種のような、<br />
              <Phrases text="新しい価値がある気がしてならない。" after={["新しい価値がある"]} />
            </p>
            <p>
              <Phrases text="我々が探すのは、主流ではなく、傍流。" />
            </p>
            <p>
              それがこれからの日本にとって、<br />
              いちばん必要なんだって信じてる。<br />
              🦏💨
            </p>
          </div>
        </div>
        {/* 無限スクロールアニメーション */}
        <div className="mt-16">
          <InfiniteScroll />
        </div>
      </div>
    </div>
  )
}
