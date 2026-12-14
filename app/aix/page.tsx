import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import SubpageHeader from "@/components/subpage-header"
import { COMPANY, SITE_URL } from "@/lib/site"
import { ORG_ID, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/aix/"
const NAME = "AI協業（AIX）"
const TITLE = `${NAME}｜埼玉を拠点にスモールチームのAI活用を支援｜${COMPANY.name}`
const DESCRIPTION = `中小企業や小規模チームのためのAI協業（AIX）。埼玉県さいたま市の${COMPANY.office.label}を拠点に活動するスタジオサイタマが、AI活用設計・AIエージェント設計・システム導入から、事業構想とPoCまでサポートします。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// できることは、トップの SPECIALITY に載せている項目だけ。説明はその言い換えに留める。
const ABILITIES = [
  { name: "AI活用設計", text: "業務のどこにAIを使うかを見立て、使い方を設計します。" },
  { name: "AIエージェント設計", text: "仕事の一部をAIエージェントに任せるための役割と仕組みを設計します。" },
  { name: "システム導入", text: "必要なツールやシステムを選び、現場で使える形に整えます。" },
  { name: "DX", text: "デジタルとAIを前提に、業務の流れを組み替えます。" },
  { name: "事業構想・PoC", text: "AIを使った事業やサービスの構想を描き、小さく試して確かめます。" },
] as const

const serviceNode = {
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: NAME,
  serviceType: "AIによる業務刷新",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  // 対応地域（areaServed）は公表していないので書かない。埼玉との結び付きは、provider の拠点（さいたま事務所）と本文で示す。
  provider: { "@id": ORG_ID },
}

const bodyClass = "mt-6 max-w-4xl space-y-4 text-base md:text-lg text-neutral-800 leading-relaxed japanese-text font-medium"
const h2Class = "text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text"

export default function AixPage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode({ path: PATH, name: NAME }),
          serviceNode,
        ]}
      />
      <Navbar />
      <main className="hero-gradient min-h-screen overflow-x-hidden">
        <SubpageHeader eyebrow="AIX" title={`${NAME}｜埼玉から、スモールチームのAI活用を`} current={NAME} />

        <section className="max-w-7xl mx-auto px-6 mt-12">
          <div className="max-w-5xl text-blue-500 text-[20px] sm:text-[24px] md:text-[32px] leading-[1.8] font-bold japanese-text" style={{ fontWeight: 900 }}>
            <p>AIの波が、やってきました。</p>
            <p>スモールチームの皆さん、またとないチャンスです。</p>
            <p>スタジオサイタマではこれまでの知見をベースに、</p>
            <p>AIによる業務刷新（AIX）に全てを捧げることに決めました。</p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20">
          <h2 className={h2Class}>AI協業（AIX）とは</h2>
          <div className={bodyClass}>
            <p>
              AIX は、AIによる業務刷新のことです。AIを中心に仕事の構造を設計し直し、やり方や仕組みを根本から組み替えて、柔軟で多様な課題解決に挑みます。
            </p>
            <p>
              このAIX を、スモールチームと一緒に進めるのがスタジオサイタマの「AI協業」です。AIとの協働が、組織の手を広げると考えています。
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20">
          <h2 className={h2Class}>できること</h2>
          <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABILITIES.map((ability) => (
              <li key={ability.name} className="rounded-2xl p-8 bg-[#2563eb] text-white shadow-xl">
                <h3 className="text-xl md:text-2xl font-extrabold japanese-text">{ability.name}</h3>
                <p className="mt-3 text-base leading-relaxed">{ability.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20">
          <h2 className={h2Class}>スモールチームのために</h2>
          <div className={bodyClass}>
            <p>
              中小企業や小規模チームの素早い意思決定、しなやかな挑戦力。その特性こそが時代を動かす力になると信じています。現場にあるものを組み合わせて工夫し、領域を跨いで最適な形を描きます。
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20 pb-24">
          <h2 className={h2Class}>埼玉から、一緒に始めましょう</h2>
          <div className={bodyClass}>
            <p>
              {COMPANY.name}は、{COMPANY.office.label}（{COMPANY.office.region}
              {COMPANY.office.locality}）を拠点に活動しています。AIの活用について、まずはお気軽にご相談ください。
            </p>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg transition-all duration-300 japanese-text">
              AI協業について相談する
            </a>
            <a href="/company/" className="text-blue-600 hover:text-blue-700 text-base md:text-lg font-bold underline underline-offset-4 japanese-text">
              会社概要を見る
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
