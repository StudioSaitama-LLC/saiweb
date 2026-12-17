import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import { OutLinks } from "@/components/story-parts"
import { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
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

export default function WazaoLogPage() {
  return (
    <>
      <JsonLd nodes={[organizationNode(), websiteNode(), webPageNode({ path: WAZAO_LOG_PATH, name: TITLE, description: DESCRIPTION }), breadcrumbNode({ path: WAZAO_LOG_PATH, name: NAME, parents: PARENTS })]} />
      <Navbar current="projects" />
      <main className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-14 md:pb-16">
          <SubpageHeader eyebrow="LOG" title={`WAZAO-IPPONの${NAME}`} current={NAME} parents={PARENTS} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              竹の釣り竿「和竿」を手に、2020年から何をしてきたか。つくった物、開いた場、訪ねた土地と人、釣れた日と釣れなかった日を、日付の順に{WAZAO_LOG_COUNT}件並べます。
            </p>
            <div className="mt-10"><WazaoYearCards onLog /></div>
          </div>
        </div>

        <section aria-labelledby="places" className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
          <h2 id="places" className="scroll-mt-28 japanese-text text-[21px] md:text-[26px] text-blue-600">和竿を持って訪ねた、{WAZAO_PLACES.length}の土地</h2>
          <div className="mt-8"><WazaoMap /></div>
        </section>

        {WAZAO_LOG.map((y) => (
          <section key={y.year} aria-labelledby={`y${y.year}`} className="max-w-7xl mx-auto px-6 mt-20 md:mt-28">
            <div className="grid gap-x-12 gap-y-6 md:grid-cols-[1fr_1.1fr] md:items-end">
              <div>
                <h2 id={`y${y.year}`} className="scroll-mt-28">
                  <span className="hilowave-text block text-left text-[clamp(64px,11vw,150px)]">{y.year}</span>
                  <span className="mt-4 block japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600 [word-break:auto-phrase]">{y.head}</span>
                </h2>
                <p className={`mt-4 ${BODY_TEXT}`}>{y.text}</p>
              </div>
              <img src={y.cover.src} alt={y.cover.alt} width={y.cover.width} height={y.cover.height} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-3xl object-cover shadow-lg" />
            </div>
            <Timeline items={y.items} className="mt-10 max-w-5xl md:mt-12" />
          </section>
        ))}

        <section aria-labelledby="more" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="more" className="japanese-text text-[21px] md:text-[26px] text-blue-600">続きは、こちらで</h2>
          <OutLinks links={[{ label: "WAZAO-IPPONについて", href: "/projects/wazao-ippon/" }, { label: "WAZAO-IPPONのサイト", href: "https://wazao-ippon.com/" }, { label: "Instagram", href: "https://www.instagram.com/wazaoippon/" }]} />
        </section>
        <ContactCta />
      </main>
      <Footer />
    </>
  )
}
