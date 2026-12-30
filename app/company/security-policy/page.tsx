import type { Metadata } from "next"
import AutoPhrases from "@/components/auto-phrases"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"
import { COMPANY, SECURITY_POLICY } from "@/lib/site"

const { name: NAME, path: PATH } = SECURITY_POLICY
const PARENTS = [{ path: "/company/", name: "会社概要" }]
const TITLE = `${NAME}｜${COMPANY.legalName}`
const DESCRIPTION = `${COMPANY.legalName}（${COMPANY.legalNameEn}）の情報セキュリティ基本方針。経営者の責任、社内体制の整備、従業員の取組み、法令及び契約上の要求事項の遵守、違反及び事故への対応の5項目を定めています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 会社として定めた文面。署名の空白も含めて表記を保つ。
const LEAD = "スタジオサイタマ合同会社（以下、当社）は、お客様からお預かりした情報資産および当社の事業活動に関わる情報資産を事故・災害・犯罪などの脅威から守り、お客様ならびに社会の信頼に応えるべく、以下の方針に基づき全社で情報セキュリティに取り組みます。"
const ITEMS = [
  { id: "management", head: "1. 経営者の責任", text: "当社は、経営者主導で組織的かつ継続的に情報セキュリティの改善・向上に努めます。" },
  { id: "organization", head: "2. 社内体制の整備", text: "当社は、情報セキュリティの維持および改善のために必要な管理体制を整備し、情報セキュリティ対策を社内の正式な規則・運用ルールとして定めます。" },
  { id: "employees", head: "3. 従業員の取組み", text: "当社の役員および従業員は、情報セキュリティのために必要とされる知識、技術を習得し、情報セキュリティへの取り組みを確かなものにします。" },
  { id: "compliance", head: "4. 法令及び契約上の要求事項の遵守", text: "当社は、情報セキュリティに関わる法令、規制、規範、契約上の義務を遵守するとともに、お客様の期待に応えます。" },
  { id: "incidents", head: "5. 違反及び事故への対応", text: "当社は、情報セキュリティに関わる法令違反、契約違反および事故が発生した場合には適切に対処し、再発防止に努めます。" },
]
const SIGNATURE = ["制定日：2026年12月31日", "スタジオサイタマ合同会社", "代表社員　加藤 千晃"]

export default function SecurityPolicyPage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode({ path: PATH, name: NAME, parents: PARENTS }),
        ]}
      />
      <Navbar current="company" inner />
      <main id="main" className="hero-gradient flow-root min-h-screen overflow-x-hidden overflow-x-clip">
        <SubpageHeader eyebrow="SECURITY" title={NAME} current={NAME} parents={PARENTS} breakAfter={["情報セキュリティ"]} />
        <div className="max-w-7xl mx-auto px-6 mt-10 md:mt-14 mb-24">
          <article id="policy">
            <p className={BODY_TEXT}>{LEAD}</p>
            {ITEMS.map((item) => (
              <section key={item.id} aria-labelledby={item.id} className="mt-12">
                <h2 id={item.id} className="scroll-mt-28 text-[20px] md:text-[24px] leading-[1.6] text-blue-600 font-bold japanese-text">
                  <AutoPhrases text={item.head} max={14} />
                </h2>
                <p className={`mt-4 ${BODY_TEXT}`}>{item.text}</p>
              </section>
            ))}
            <p className={`mt-14 ${BODY_TEXT}`}>
              {SIGNATURE.map((line) => (
                <span key={line} className="block">{line}</span>
              ))}
            </p>
          </article>
          <p className="mt-14">
            <a href="/company/" className="inline-flex min-h-[44px] items-center text-base font-bold text-blue-600 underline underline-offset-4 hover:text-blue-700 japanese-text">会社概要へ</a>
          </p>
        </div>
      </main>
      <Footer />
    </>
  )
}
