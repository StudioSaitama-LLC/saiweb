import { CardArrow } from "@/components/card-more"
import Phrases from "@/components/phrases"
import { DOODLES } from "@/lib/doodles"
import { BSIDE_PAGES } from "@/lib/site"

// 落書き帳の札に敷きつめる絵（lib/doodles.ts の id）。
const MOSAIC = ["kaiju-namigaro", "rhino-line", "icon-3", "hand-2", "saibo-hero", "fish-leap", "pencil-beast", "rhino-psyche-1", "ball-12", "icon-5", "oarfish", "rhino-orange"]

function Mosaic() {
  const tiles = MOSAIC.flatMap((id) => DOODLES.find((d) => d.id === id) ?? [])
  return (
    <div aria-hidden="true" className="grid h-full grid-cols-4 grid-rows-3 gap-[3px] bg-white">
      {tiles.map((d) => (
        <img key={d.id} src={d.src} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
      ))}
    </div>
  )
}

// B面のページへの、絵つきの入口。except を渡すと、いま開いているページを除いて並べる。
export function BSideCards({ except }: { except?: (typeof BSIDE_PAGES)[number]["path"] }) {
  const pages = BSIDE_PAGES.filter((page) => page.path !== except)
  return (
    <ul role="list" className={`grid grid-cols-1 gap-6 ${pages.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {pages.map((page) => (
        <li key={page.path} className="group relative flex flex-col overflow-hidden rounded-2xl border border-blue-500/25 bg-white transition-colors hover:border-blue-500">
          <div className="aspect-[4/3] overflow-hidden border-b border-blue-500/15">
            {page.image ? (
              <img src={page.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]" />
            ) : (
              <Mosaic />
            )}
          </div>
          <div className="px-5 py-5">
            {/* 勝手に開発シリーズは、埼玉のAIのページ。開いた先の現在地（埼玉のAI）と合うように、小さな印を付ける。 */}
            {page.path.startsWith("/ai/") ? <p className="mb-1.5 japanese-text text-[12px] leading-none text-blue-700">埼玉のAI</p> : null}
            {/* 「→」だけが次の行に落ちないように、折り返さない。カードがいちばん細くなる幅（768〜1279px）では、字を少し小さくして収める。 */}
            <p className="whitespace-nowrap japanese-text text-[18px] xl:text-[20px] leading-[1.5]">
              <a href={page.path} className="text-blue-600 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{page.name}</a>
              <CardArrow />
            </p>
            <p className="mt-2 font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{page.text}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

// トップの「B-SIDE」の節。仕事になる前のもの、ならなかったものへの入口。
export function BSideSection() {
  return (
    <section id="b-side" aria-labelledby="b-side-heading" className="w-full max-w-7xl mx-auto px-6 mt-32 scroll-mt-28">
      <h2 id="b-side-heading">
        <span aria-hidden="true" className="hilowave-text block text-left text-[clamp(40px,16vw,256px)]">B-SIDE</span>
        <span className="sr-only">スタジオサイタマのB面（B-SIDE）</span>
      </h2>
      <p className="mt-8 text-[20px] sm:text-[24px] md:text-[36px] text-blue-500 font-bold japanese-text [word-break:auto-phrase]"><Phrases text="仕事になる前のもの、ならなかったもの。" fallback /></p>
      <p className="mt-8 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
        レコードのB面のように、表の実績には並ばないものを置いています。頼まれていない実験、途中でやめた企画、街で見つけたサイ、あちこちにたまった落書き。
      </p>
      <div className="mt-14">
        <BSideCards />
      </div>
    </section>
  )
}

// B面のページの終わりに置く、ほかのページへの入口。
export function BSideMore({ current }: { current: (typeof BSIDE_PAGES)[number]["path"] }) {
  return (
    <section aria-labelledby="b-side-more" className="max-w-7xl mx-auto px-6 mt-20">
      <h2 id="b-side-more" className="japanese-text text-[21px] md:text-[26px] text-blue-600">ほかのB面も見る</h2>
      <div className="mt-6 max-w-5xl">
        <BSideCards except={current} />
      </div>
    </section>
  )
}
