import type { CSSProperties } from "react"
import type { Metadata } from "next"
import { BSideMore } from "@/components/b-side"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import SubpageHeader from "@/components/subpage-header"
import { BODY_TEXT } from "@/components/story-section"
import { SAI_HISTORY, SAI_HISTORY_COUNT } from "@/lib/sai-history"
import { COMPANY } from "@/lib/site"
import { breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"
import { ZUKAN, ZUKAN_BEFORE, ZUKAN_PATH as PATH, ZUKAN_TOTAL, ZUKAN_UNKNOWN, zukanNo, zukanSrc } from "@/lib/zukan"

const NAME = "サイ図鑑"
const TITLE = `${NAME}｜街で見つけたサイと、${COMPANY.name}のサイ`
const DESCRIPTION = `${COMPANY.name}が、看板、シール、マット、窓の飾りなどで見つけたサイの図鑑です。番号、分類、とくせい、見つけた日と場所を1頭ずつ記録しています。2019年からの、自社のサイのうつりかわりも、年ごとに${SAI_HISTORY_COUNT}点並べました。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

const H2 = "scroll-mt-28 japanese-text text-[24px] md:text-[32px] leading-[1.4] text-blue-600"
const JUMP = "inline-flex min-h-[44px] items-center japanese-text text-[15px] md:text-[16px] text-blue-600 underline underline-offset-4 hover:text-blue-700"

// 番号のある所に、写真と持ち主を確かめている番号（調査中）もはさんで、番号の順に並べる。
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
      <main className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-10">
          <SubpageHeader eyebrow="RHINOS" title={NAME} current={NAME} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              街を歩いていると、ときどきサイがいます。カレー屋の看板に、入口のマットに、学園祭の窓に。見つけたら写真を撮り、会社のSlackに送ります。AIエージェントのサイ坊が、姿と居場所を記録して、番号をつけます。
            </p>
            <p className="mt-6 flex flex-wrap gap-x-7">
              <a href="#machi" className={JUMP}>街で見つけたサイ（{ZUKAN_TOTAL}頭）</a>
              <a href="#before" className={JUMP}>図鑑ができる前のサイ</a>
              <a href="#uchi" className={JUMP}>うちのサイのうつりかわり（{SAI_HISTORY_COUNT}点）</a>
            </p>
          </div>
        </div>


        <section aria-labelledby="machi" className="max-w-7xl mx-auto px-6 pt-10">
          <h2 id="machi" className={H2}>街で見つけたサイ</h2>
          <p className={`mt-3 ${BODY_TEXT}`}>2026年9月18日、新宿のカレー屋の看板から始まりました。分類ととくせいは、見た目から勝手につけたものです。</p>
          <ol role="list" className="mt-8 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {SLOTS.map(({ no, entry, unknown }) =>
              entry ? (
                <li key={no} id={`no-${no}`} data-zukan={no} className="flex scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-blue-500/25 bg-white">
                  <img src={zukanSrc(no)} alt={entry.alt} width={960} height={720} loading={no <= 3 ? "eager" : "lazy"} decoding="async" className="aspect-[4/3] w-full border-b border-blue-500/15 object-cover" />
                  <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                    <p className="flex items-baseline justify-between gap-3 text-blue-600">
                      <span className="text-[17px] font-bold leading-none">{zukanNo(no)}</span>
                      <span className="japanese-text text-[14px] leading-none">{entry.kind}</span>
                    </p>
                    <h3 className="mt-3 japanese-text text-[19px] md:text-[20px] leading-[1.45] text-slate-900 [word-break:auto-phrase]">{entry.name}</h3>
                    <p className="mt-2.5 font-japanese font-normal text-[15px] leading-[1.8] text-slate-800">{entry.text}</p>
                    <dl className="mt-4 grid grid-cols-[5.5em_1fr] gap-y-1.5 border-t border-blue-500/20 pt-4 font-japanese text-[14px] leading-[1.65] text-slate-800">
                      <dt className="text-blue-700">とくせい</dt><dd className="font-bold">{entry.trait}</dd>
                      <dt className="text-blue-700">すがた</dt><dd>{entry.look}</dd>
                      <dt className="text-blue-700">すみか</dt><dd>{entry.place}</dd>
                      <dt className="text-blue-700">見つけた日</dt><dd>{entry.found}</dd>
                    </dl>
                  </div>
                </li>
              ) : unknown ? (
                <li key={no} data-zukan={no} className="flex min-h-[180px] flex-col justify-between rounded-2xl border border-dashed border-blue-500/50 px-5 py-5">
                  <p className="text-[17px] font-bold leading-none text-blue-600">{zukanNo(no)}</p>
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
          <div className="mt-10 space-y-14">
            {SAI_HISTORY.map(({ year, lead, steps }) => (
              <section key={year} aria-labelledby={`y${year}`} className="border-t border-blue-500/25 pt-6">
                <div className="md:flex md:items-baseline md:gap-8">
                  <h3 id={`y${year}`} className="scroll-mt-28 text-[32px] md:text-[40px] font-bold leading-none text-blue-600">{year}<span className="sr-only">年</span></h3>
                  <p className={`mt-3 md:mt-0 ${BODY_TEXT}`}>{lead}</p>
                </div>
                <ol role="list" className="sai-rows mt-6">
                  {steps.map((step) => (
                    <li key={step.src} style={{ "--r": step.ratio } as CSSProperties}>
                      <img src={step.src} alt={step.alt} loading="lazy" decoding="async" />
                      <p className="mt-2 font-japanese text-[13px] md:text-[14px] leading-[1.6] text-slate-800 [word-break:auto-phrase]"><span className="mr-2 font-bold text-blue-700">{step.when}</span>{step.text}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ))}
          </div>
          <p className="mt-12 flex flex-wrap gap-x-7">
            <a href="/rakugaki/#rhino" className={JUMP}>落書き帳で、サイの絵を大きく見る</a>
            <a href="/ai/saibo/" className={JUMP}>AIエージェントの「サイ坊」について</a>
          </p>
        </section>

        <BSideMore current={PATH} />

        <section aria-label="お問い合わせ" className="max-w-7xl mx-auto px-6 mt-20 mb-24">
          <p className="text-center japanese-text text-[18px] md:text-[22px] leading-[1.8] text-blue-600 [word-break:auto-phrase]">街でサイを見つけたら、教えてください。</p>
          <div className="mt-8 flex justify-center">
            <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 japanese-text">サイを知らせる</a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
