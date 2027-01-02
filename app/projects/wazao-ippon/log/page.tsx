import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import Phrases from "@/components/phrases"
import SectionStrip from "@/components/section-strip"
import { OutLinks } from "@/components/story-parts"
import { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import ZoomImage from "@/components/zoom-image"
import Timeline from "@/components/timeline"
import { WazaoMap, WazaoYearCards } from "@/components/wazao-log-parts"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"
import { COMPANY } from "@/lib/site"
import { WAZAO_LOG, WAZAO_LOG_COUNT, WAZAO_LOG_PATH, WAZAO_PLACES } from "@/lib/wazao-log"

const NAME = "活動の記録"
const PARENTS = [{ path: PROJECTS_PATH, name: "取り組み・実績" }, { path: "/projects/wazao-ippon/", name: "WAZAO-IPPON" }]
const TITLE = `WAZAO-IPPONの活動の記録（2020〜2026年）｜${COMPANY.name}`
const DESCRIPTION = `${COMPANY.name}が2020年に始めた和竿のブランド「WAZAO-IPPON」の活動を、年ごとに並べた記録です。教室、展示、北海道での竿のテスト、各地の釣り道具の作り手への訪問、ニューヨークでの展示まで、${WAZAO_LOG_COUNT}件を日付の順に載せています。`

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: WAZAO_LOG_PATH,
  image: { url: WAZAO_LOG[0].cover.src, width: WAZAO_LOG[0].cover.width, height: WAZAO_LOG[0].cover.height, alt: WAZAO_LOG[0].cover.alt },
})

// 年の頭の文で、読点のほかに折ってよい所（「いちばん遠くまで／歩いた年」）。
const HEAD_BREAK_AFTER = ["遠くまで"]

// 途中で年を移るための帯。
const STRIP = WAZAO_LOG.map((y) => ({ id: `y${y.year}`, name: y.year, label: `${y.year}年` }))

export default function WazaoLogPage() {
  return (
    <>
      <JsonLd nodes={[organizationNode(), websiteNode(), webPageNode({ path: WAZAO_LOG_PATH, name: TITLE, description: DESCRIPTION }), breadcrumbNode({ path: WAZAO_LOG_PATH, name: NAME, parents: PARENTS })]} />
      <Navbar current="projects" inner />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-14 md:pb-16">
          <SubpageHeader eyebrow="LOG" title={`WAZAO-IPPONの${NAME}`} current={NAME} parents={PARENTS} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              竹の釣り竿「和竿」を手に、2020年から何をしてきたか。つくった物、開いた場、訪ねた土地と人、釣れた日と釣れなかった日を、日付の順に{WAZAO_LOG_COUNT}件並べます。
            </p>
            <div className="mt-10"><WazaoYearCards onLog /></div>
          </div>
        </div>

        {/* 帯は、土地の一覧と年の節のあいだ、画面の上に残す。 */}
        <div className="strip-scope">
        <SectionStrip label="活動の記録の年へ移る" items={STRIP} />

        <section aria-labelledby="places" className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
          <h2 id="places" className="scroll-mt-28 japanese-text text-[21px] md:text-[26px] text-blue-600">和竿を持って訪ねた、{WAZAO_PLACES.length}の土地</h2>
          <div className="mt-8"><WazaoMap /></div>
        </section>

        {WAZAO_LOG.map((y) => (
          // 年の印（id）は、見出しでなく節の頭に付ける（広い幅では写真が見出しより上から始まるので、年へ移った時に写真の上が切れないように）。
          <section key={y.year} id={`y${y.year}`} aria-labelledby={`y${y.year}-head`} className="max-w-7xl mx-auto px-6 mt-20 md:mt-28">
            <div className="grid gap-x-12 gap-y-6 md:grid-cols-[1fr_1.1fr] md:items-end">
              <div>
                <h2 id={`y${y.year}-head`}>
                  <span className="hilowave-text block text-left text-[clamp(64px,11vw,150px)]">{y.year}</span>
                  <span className="mt-4 block japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600 [word-break:auto-phrase] [text-wrap:balance]"><Phrases text={y.head} after={HEAD_BREAK_AFTER} /></span>
                </h2>
                <p className={`mt-4 ${BODY_TEXT}`}>{y.text}</p>
              </div>
              <ZoomImage photo={y.cover} className="overflow-hidden rounded-3xl shadow-lg" imgClassName="aspect-[16/10] w-full object-cover" />
            </div>
            <Timeline items={y.items} className="mt-10 max-w-5xl md:mt-12" />
          </section>
        ))}
        </div>

        <section aria-labelledby="more" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="more" className="japanese-text text-[21px] md:text-[26px] text-blue-600">続きは、こちらで</h2>
          <OutLinks links={[{ label: "WAZAO-IPPONについて", href: "/projects/wazao-ippon/" }, { label: "WAZAO-IPPONのサイト", href: "https://wazao-ippon.com/" }, { label: "Instagram", href: "https://www.instagram.com/wazaoippon/" }, { label: "YouTube", href: "https://www.youtube.com/@wazaoippon" }, { label: "TikTok", href: "https://www.tiktok.com/@wazaoippon" }]} />
        </section>
        <ContactCta about="wazao-ippon" next={{ label: "取り組み・実績の一覧へ", href: "/projects/" }} />
      </main>
      <Footer />
    </>
  )
}
