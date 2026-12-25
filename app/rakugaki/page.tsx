import type { Metadata } from "next"
import { BSideMore } from "@/components/b-side"
import ContactCta from "@/components/contact-cta"
import DoodleWall from "@/components/doodle-wall"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import RhinoHistory from "@/components/rhino-history"
import { BSideTabs } from "@/components/section-tabs"
import SubpageHeader from "@/components/subpage-header"
import { BODY_TEXT } from "@/components/story-section"
import { DOODLES, RAKUGAKI_PATH as PATH } from "@/lib/doodles"
import { BSIDE_PARENTS, COMPANY } from "@/lib/site"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const NAME = "落書き帳"
const TITLE = `${COMPANY.name}の${NAME}｜サイ、怪獣、魚、道具の想像図`
const DESCRIPTION = `${COMPANY.name}のあちこちに散らばっていたイラストと落書きを、1ページに集めました。会社のキャラクターのサイとサイ坊、透明な怪獣と魚、アイコンとロゴの案、道具の想像図。会社をつくった2019年のサイから、2026年までの絵が並びます。`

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
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-10">
          <SubpageHeader eyebrow="DOODLE" title={`${COMPANY.name}の${NAME}`} current={NAME} parents={BSIDE_PARENTS} tabs={<BSideTabs current={PATH} />} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              会社のSlackや共有ドライブ、手元のパソコンに散らばっていた絵を集めました。会社をつくった年のサイ、アプリのために描いた案、年賀状、鉛筆の落書き。押すと、大きく見られます。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>多くは、AIに描いてもらった絵です。道具や人形に見えるものの多くは、考えるために描いた想像図で、実物や製品ではありません。</p>
          </div>
        </div>

        {/* 導入の「押すと、大きく見られます」のすぐ後ろが、押せる絵の壁になるように、壁を先に置く。 */}
        {/* 絞り込みの帯は、壁のあいだだけ画面の上に残る。strip-scope は、帯の高さぶん、見出しの上の余白を取るため。 */}
        <section aria-labelledby="all" className="strip-scope pt-10">
          <h2 id="all" className="max-w-7xl mx-auto scroll-mt-28 px-6 pb-6 japanese-text text-[21px] md:text-[26px] text-blue-600">ぜんぶの絵（{DOODLES.length}点）</h2>
          <DoodleWall headId="all" skipTo="sai" />
        </section>

        {/* サイだけを年の順に選んだ並び。年ごとに全部を並べた物は、サイ図鑑にある。tabIndex は、上の「絵の並びを飛ばす」の着く先にするため。 */}
        <section aria-labelledby="sai" className="max-w-7xl mx-auto px-6 pt-20">
          <h2 id="sai" tabIndex={-1} className="scroll-mt-28 japanese-text text-[21px] md:text-[26px] text-blue-600 focus:outline-none">サイのうつりかわり</h2>
          <p className={`mt-3 ${BODY_TEXT}`}>会社のしるしは、ずっとサイです。描くたびに、姿が変わってきました。</p>
          <div className="mt-8"><RhinoHistory /></div>
          <p className="mt-6"><a href="/zukan/#uchi" className="inline-flex min-h-[44px] items-center japanese-text text-[15px] md:text-[16px] text-blue-600 underline underline-offset-4 hover:text-blue-700">サイ図鑑で、年ごとに全部見る</a></p>
        </section>

        <BSideMore current={PATH} />

        <ContactCta lead="気になった絵があれば、声をかけてください。" label="落書きについて話す" about="rakugaki" next={{ label: "取り組み・実績の一覧へ", href: PROJECTS_PATH }} />
      </main>
      <Footer />
    </>
  )
}
