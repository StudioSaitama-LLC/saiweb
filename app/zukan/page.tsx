import type { CSSProperties } from "react"
import type { Metadata } from "next"
import AutoPhrases from "@/components/auto-phrases"
import { BSideMore } from "@/components/b-side"
import ContactCta from "@/components/contact-cta"
import Footer from "@/components/footer"
import { ZoomGroup, ZoomTile } from "@/components/image-dialog"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import SectionStrip from "@/components/section-strip"
import { BSideTabs } from "@/components/section-tabs"
import { StoryIndex } from "@/components/story-parts"
import SubpageHeader from "@/components/subpage-header"
import { BODY_TEXT } from "@/components/story-section"
import { SAI_HISTORY, SAI_HISTORY_COUNT } from "@/lib/sai-history"
import { BSIDE_PARENTS, COMPANY } from "@/lib/site"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"
import { ZUKAN, ZUKAN_BEFORE, ZUKAN_PATH as PATH, ZUKAN_TOTAL, ZUKAN_UNKNOWN, zukanNo, zukanSrc } from "@/lib/zukan"

const NAME = "サイ図鑑"
const TITLE = `${NAME}｜街で見つけたサイと、${COMPANY.name}のサイ`
const DESCRIPTION = `${COMPANY.name}が、看板、シール、マット、窓の飾りなどで見つけたサイの図鑑です。番号、分類、とくせい、見つけた日と場所を1頭ずつ記録しています。2019年からの、自社のサイのうつりかわりも、年ごとに${SAI_HISTORY_COUNT}点並べました。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 図鑑の「とくせい・すがた・すみか」のまとまりの長さの上限（全角の字数）。欄がいちばん狭くなるのは、カードが 2 列に並びはじめる幅 640px の時
// （14px の字が 11 字と少し）。それより 1 割ほど小さくする。
const ZUKAN_FACT_MAX = 10.5
// 図鑑の名前（同じ幅で、19px の字が 12 字と少し）。
const ZUKAN_NAME_MAX = 12
const H2 = "scroll-mt-28 japanese-text text-[24px] md:text-[32px] leading-[1.4] text-blue-600"
const JUMP = "inline-flex min-h-[44px] items-center japanese-text text-[15px] md:text-[16px] text-blue-600 underline underline-offset-4 hover:text-blue-700"

// 頭の目次。下の節と同じ順・同じ名前で並べる。
const INDEX = [
  { id: "machi", name: "街で見つけたサイ", since: `${ZUKAN_TOTAL}頭` },
  { id: "before", name: "図鑑ができる前のサイ", since: `${ZUKAN_BEFORE.length}頭` },
  { id: "uchi", name: "うちのサイのうつりかわり", since: `${SAI_HISTORY_COUNT}点` },
]

// 番号のある所に、写真と持ち主を確かめている番号（調査中）もはさんで、番号の順に並べる。
// 「うちのサイのうつりかわり」の絵。年をまたいで 1 つの並びにして、大きく見る窓の中で前後に送れるようにする。
// at は、その並びの中で何枚目か。窓の中の時期は、月が分かる物だけ月まで出す。
let saiCount = 0
const SAI_YEARS = SAI_HISTORY.map((y) => ({ ...y, steps: y.steps.map((step) => ({ ...step, at: saiCount++ })) }))
const SAI_IMAGES = SAI_YEARS.flatMap(({ year, steps }) => steps.map((step) => ({ src: step.src, alt: step.alt, title: step.text, note: /月/.test(step.when) ? `${year}年${step.when}` : `${year}年` })))

// 途中で移るための帯。3 つの節と、「うちのサイのうつりかわり」の年。年だけの札には、読み上げ用に節の名前を添える。
const STRIP = [
  ...INDEX.map(({ id, name }) => ({ id, name })),
  ...SAI_YEARS.map(({ year }) => ({ id: `y${year}`, name: year, label: `${year}年（うちのサイのうつりかわり）` })),
]

const SLOTS = Array.from({ length: ZUKAN_TOTAL }, (_, i) => i + 1).map((no) => ({ no, entry: ZUKAN.find((e) => e.no === no), unknown: ZUKAN_UNKNOWN.includes(no) }))

export default function ZukanPage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, type: "CollectionPage" }),
          breadcrumbNode({ path: PATH, name: NAME }),
        ]}
      />
      <Navbar current="bside" bsidePage={PATH} />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-10">
          <SubpageHeader eyebrow="RHINOS" title={NAME} current={NAME} parents={BSIDE_PARENTS} tabs={<BSideTabs current={PATH} />} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              街を歩いていると、ときどきサイがいます。カレー屋の看板に、入口のマットに、学園祭の窓に。見つけたら写真を撮り、会社のSlackに送ります。AIエージェントのサイ坊が、姿と居場所を記録して、番号をつけます。
            </p>
            <StoryIndex items={INDEX} numbered={false} className="mt-8 max-w-3xl" />
          </div>
        </div>

        {/* 帯は、3 つの節のあいだだけ画面の上に残す（節が終わったら一緒に流れていく）。 */}
        <div className="strip-scope">
        <SectionStrip label="サイ図鑑の節と年へ移る" items={STRIP} />

        <section aria-labelledby="machi" className="max-w-7xl mx-auto px-6 pt-10">
          <h2 id="machi" className={H2}>街で見つけたサイ</h2>
          <p className={`mt-3 ${BODY_TEXT}`}>2026年9月18日、新宿のカレー屋の看板から始まりました。分類ととくせいは、見た目から勝手につけたものです。</p>
          <ol role="list" className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SLOTS.map(({ no, entry, unknown }) =>
              entry ? (
                <li key={no} id={`no-${no}`} data-zukan={no} className="flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-blue-500/25 bg-white">
                  <img src={zukanSrc(no)} alt={entry.alt} width={960} height={720} loading={no <= 3 ? "eager" : "lazy"} decoding="async" className="aspect-[4/3] w-full border-b border-blue-500/15 object-cover" />
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                    <p className="flex items-baseline justify-between gap-3 text-blue-700">
                      <span className="text-[17px] font-bold leading-none">{zukanNo(no)}</span>
                      <span className="japanese-text text-[14px] leading-none">{entry.kind}</span>
                    </p>
                    <h3 className="mt-3 japanese-text text-[19px] md:text-[20px] leading-[1.45] text-slate-900 [word-break:auto-phrase]"><AutoPhrases text={entry.name} max={ZUKAN_NAME_MAX} /></h3>
                    <p className="mt-2.5 font-japanese font-normal text-[15px] leading-[1.8] text-slate-800">{entry.text}</p>
                    <dl className="mt-4 grid grid-cols-[5.5em_1fr] gap-y-1.5 border-t border-blue-500/20 pt-4 font-japanese text-[14px] leading-[1.65] text-slate-800">
                      <dt className="text-blue-700">とくせい</dt><dd className="font-bold caption-balance"><AutoPhrases text={entry.trait} max={ZUKAN_FACT_MAX} /></dd>
                      <dt className="text-blue-700">すがた</dt><dd className="caption-balance"><AutoPhrases text={entry.look} max={ZUKAN_FACT_MAX} /></dd>
                      <dt className="text-blue-700">すみか</dt><dd className="caption-balance"><AutoPhrases text={entry.place} max={ZUKAN_FACT_MAX} /></dd>
                      <dt className="text-blue-700">見つけた日</dt><dd>{entry.found}</dd>
                    </dl>
                  </div>
                </li>
              ) : unknown ? (
                <li key={no} data-zukan={no} className="flex min-h-[180px] flex-col justify-between rounded-2xl border border-dashed border-blue-500/50 px-5 py-5">
                  <p className="text-[17px] font-bold leading-none text-blue-700">{zukanNo(no)}</p>
                  <p aria-hidden="true" className="text-center text-[56px] font-bold leading-none text-blue-200">？</p>
                  <p className="font-japanese text-[14px] leading-[1.7] text-slate-700">調査中。見つけてはいますが、まだ写真を出せません。</p>
                </li>
              ) : null,
            )}
          </ol>
          <p className="mt-6 max-w-[44em] font-japanese text-[13px] md:text-[14px] leading-[1.8] text-slate-600">写真は、街で見かけたものを記録として載せています。絵とロゴの権利は、それぞれの持ち主にあります。当社の作品ではなく、提携などを示すものでもありません。</p>
        </section>

        <section aria-labelledby="before" className="max-w-7xl mx-auto px-6 pt-20">
          <h2 id="before" className={H2}>図鑑ができる前のサイ</h2>
          <p className={`mt-3 ${BODY_TEXT}`}>番号をつける前から、サイは集まっていました。2020年には「サイの保護活動」と呼んでいました。</p>
          <ul role="list" className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {ZUKAN_BEFORE.map((item) => (
              <li key={item.id}>
                <img src={`/images/zukan/${item.id}.webp`} alt={item.alt} width={960} height={720} loading="lazy" decoding="async" className="aspect-[4/3] w-full rounded-xl object-cover" />
                <p className="mt-3 font-japanese text-[14px] leading-none text-blue-700">{item.found}</p>
                <h3 className="mt-2 japanese-text text-[17px] leading-[1.5] text-slate-900">{item.name}</h3>
                <p className="mt-1 font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="uchi" className="max-w-7xl mx-auto px-6 pt-20">
          <h2 id="uchi" className={H2}>うちのサイのうつりかわり</h2>
          <p className={`mt-3 ${BODY_TEXT}`}>会社のサイは、描くたびに姿が変わってきました。採用した絵も、案で終わった絵も、年ごとに並べます。2022年の終わりからは、AIに描いてもらった絵が多くなります。</p>
          {/* 街で見つけたサイの写真（上の 2 つの節）は、よその看板やロゴなので、大きく見る窓には入れない。 */}
          <ZoomGroup images={SAI_IMAGES} tall={false}>
          <div className="mt-10 space-y-14">
            {SAI_YEARS.map(({ year, lead, steps }) => (
              <section key={year} aria-labelledby={`y${year}`} className="border-t border-blue-500/25 pt-6">
                <div className="md:flex md:items-baseline md:gap-8">
                  {/* 年は押せない見出しなので、押せる物（青）と見分けがつくように、濃い灰色にする。 */}
                  <h3 id={`y${year}`} className="scroll-mt-28 text-[32px] md:text-[40px] font-bold leading-none text-slate-800">{year}<span className="sr-only">年</span></h3>
                  <p className={`mt-3 md:mt-0 ${BODY_TEXT}`}>{lead}</p>
                </div>
                <ol role="list" className="sai-rows mt-6">
                  {steps.map((step) => (
                    <li key={step.src} style={{ "--r": step.ratio } as CSSProperties}>
                      <ZoomTile index={step.at} label={`${step.alt}を大きく見る`}>
                        <img src={step.src} alt={step.alt} loading="lazy" decoding="async" />
                      </ZoomTile>
                      {/* 説明の欄は、いちばん狭い時で 9 字半ほど（app/globals.css の .sai-rows）。言葉のまとまりの途中では折らない。 */}
                      <p className="mt-2 font-japanese text-[13px] md:text-[14px] leading-[1.6] text-slate-800 [word-break:auto-phrase] caption-balance"><span className="mr-2 font-bold text-blue-700">{step.when}</span><AutoPhrases text={step.text} max={8.5} /></p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          </ZoomGroup>
          <p className="mt-12 flex flex-wrap gap-x-7">
            <a href="/rakugaki/#rhino" className={JUMP}>落書き帳で、サイの絵を大きく見る</a>
            <a href="/ai/saibo/" className={JUMP}>AIエージェントの「サイ坊」について</a>
          </p>
        </section>
        </div>

        <BSideMore current={PATH} />

        <ContactCta lead="街でサイを見つけたら、教えてください。" label="サイを知らせる" about="zukan" next={{ label: "取り組み・実績の一覧へ", href: PROJECTS_PATH }} />
      </main>
      <Footer />
    </>
  )
}
