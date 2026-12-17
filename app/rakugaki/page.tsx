import type { Metadata } from "next"
import { BSideMore } from "@/components/b-side"
import DoodleWall from "@/components/doodle-wall"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import RhinoHistory from "@/components/rhino-history"
import SubpageHeader from "@/components/subpage-header"
import { BODY_TEXT } from "@/components/story-section"
import { DOODLES, RAKUGAKI_PATH as PATH } from "@/lib/doodles"
import { COMPANY } from "@/lib/site"
import { breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const NAME = "落書き帳"
const TITLE = `${COMPANY.name}の${NAME}｜サイ、サイ坊、年賀状、ロゴの案`
const DESCRIPTION = `${COMPANY.name}のあちこちに散らばっていたイラストと落書きを、1ページに集めました。会社のキャラクターのサイとサイ坊、年賀状、ロゴの案、サイのツノの帽子。会社をつくった2019年から、2026年までの絵と写真が並びます。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

export default function RakugakiPage() {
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
          <SubpageHeader eyebrow="DOODLE" title={`${COMPANY.name}の${NAME}`} current={NAME} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              会社のSlackや共有ドライブ、手元のパソコンに散らばっていた絵を集めました。会社をつくった年のサイ、年賀状、ロゴの案、ドット絵のサイ坊。押すと、大きく見られます。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>多くは、AIに描いてもらった絵です。人形や帽子の写真も、少し混ざっています。</p>
          </div>
        </div>

        <section aria-labelledby="sai" className="max-w-7xl mx-auto px-6 pt-10">
          <h2 id="sai" className="scroll-mt-28 japanese-text text-[21px] md:text-[26px] text-blue-600">サイのうつりかわり</h2>
          <p className={`mt-3 ${BODY_TEXT}`}>会社のしるしは、ずっとサイです。描くたびに、姿が変わってきました。</p>
          <div className="mt-8"><RhinoHistory /></div>
        </section>

        <section aria-labelledby="all" className="pt-20">
          <h2 id="all" className="max-w-7xl mx-auto scroll-mt-28 px-6 pb-6 japanese-text text-[21px] md:text-[26px] text-blue-600">ぜんぶの絵（{DOODLES.length}点）</h2>
          <DoodleWall />
        </section>

        <BSideMore current={PATH} />

        <section aria-label="お問い合わせ" className="max-w-7xl mx-auto px-6 mt-20 mb-24">
          <p className="text-center japanese-text text-[18px] md:text-[22px] leading-[1.8] text-blue-600 [word-break:auto-phrase]">気になった絵があれば、声をかけてください。</p>
          <div className="mt-8 flex justify-center">
            <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 japanese-text">
              落書きについて話す
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
