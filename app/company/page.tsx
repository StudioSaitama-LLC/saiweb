import type React from "react"
import type { Metadata } from "next"
import AutoPhrases from "@/components/auto-phrases"
import ContactCta from "@/components/contact-cta"
import ExternalLink from "@/components/external-link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import MembersSection from "@/components/members-section"
import { StoryIndex } from "@/components/story-parts"
import SubpageHeader from "@/components/subpage-header"
import WordHistory from "@/components/word-history"
import { COMPANY, HEAD_OFFICE_LINE, OFFICE_ADDRESS_LINE, OFFICIAL_PROFILES, SECURITY_POLICY, SERVICES } from "@/lib/site"
import { breadcrumbNode, faqNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/company/"
const NAME = "会社概要"
const TITLE = `${NAME}｜${COMPANY.legalName}（${COMPANY.legalNameEn}）`
const DESCRIPTION = `${COMPANY.legalName}（${COMPANY.legalNameEn}／${COMPANY.nameReading}）の会社概要。${COMPANY.headOffice.label}と${COMPANY.office.label}の所在地、設立、代表社員、法人番号、事業内容と、よくある質問をまとめています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 答えはこのサイトに載せている事実だけで書く（サービスの値段・取引先・実績の数字は書かない）。
const FAQ = [
  {
    q: "スタジオサイタマはどんな会社ですか？",
    a: "中小企業や小規模チームの事業づくりを、AI・ICT・クリエイティブで支える会社です。事業構想や戦略立案、AI導入設計・AIエージェント設計などのシステムと開発、ブランド戦略設計やクリエイティブ制作、コミュニティ運営まで、4 つの領域を跨いでサポートします。",
  },
  {
    q: "社名の表記と読み方を教えてください。",
    a: `正式な社名は${COMPANY.legalName}で、読み方は「${COMPANY.nameReading}」、英文社名は${COMPANY.legalNameEn}です。ふだんは「${COMPANY.name}」「${COMPANY.nameEn}」と表記しています。公式サイトは${COMPANY.domain}です。`,
  },
  {
    q: "どこを拠点にしていますか？",
    a: `${COMPANY.office.label}（${OFFICE_ADDRESS_LINE}）を拠点に活動しています。登記上の${COMPANY.headOffice.label}は${HEAD_OFFICE_LINE}です。`,
  },
  {
    q: "AIの活用について相談できますか？",
    a: "はい。決まった業務をAIに任せる仕組みづくりから、空いた時間で人が何に向き合うかまで、一緒に考えます。AI導入設計やAIエージェント設計のご相談は、お問い合わせフォームまたはメールでご連絡ください。",
  },
  {
    q: "問い合わせの方法を教えてください。",
    a: `このサイトのお問い合わせフォーム、またはメール（${COMPANY.email}）でご連絡ください。`,
  },
] as const

// 頭の目次。下の節と同じ順・同じ名前で並べる。
const INDEX = [
  { id: "info", name: "会社情報" },
  { id: "member", name: "メンバー" },
  { id: "faq", name: "よくある質問" },
  { id: "words", name: "会社の言葉の移り変わり" },
  { id: "contact-privacy", name: "お問い合わせでいただいた情報について" },
  { id: "analytics", name: "このサイトのアクセス解析について" },
]

const headingClass = "text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text"
const linkClass = "text-blue-700 underline underline-offset-4 hover:text-blue-800"

export default function CompanyPage() {
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "商号", value: COMPANY.legalName },
    { label: "英文社名", value: COMPANY.legalNameEn },
    { label: "表記・よみ", value: `${COMPANY.name}（${COMPANY.nameReading}）／${COMPANY.nameEn}` },
    {
      label: COMPANY.representative.title,
      value: (
        <a href={COMPANY.representative.path} className={linkClass}>
          {COMPANY.representative.name}（{COMPANY.representative.nameReading}／{COMPANY.representative.nameEn}）
        </a>
      ),
    },
    { label: "設立", value: COMPANY.foundingLabel },
    { label: COMPANY.headOffice.label, value: HEAD_OFFICE_LINE },
    {
      label: "拠点",
      value: (
        <>
          {COMPANY.office.label}（{OFFICE_ADDRESS_LINE}）
        </>
      ),
    },
    // 国税庁の公表サイトへのリンクは付けない（開くと本店の番地まで見えるため。サイトに載せる本店は区まで）。
    { label: "法人番号", value: COMPANY.corporateNumber },
    {
      label: "事業内容",
      value: (
        <ul className="space-y-2">
          {SERVICES.map((service) => (
            <li key={service.label}>
              <span className="font-bold">{service.labelJa}</span>：{service.items.join("・")}
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: "連絡先",
      value: (
        <>
          <a href={`mailto:${COMPANY.email}`} className={linkClass}>
            {COMPANY.email}
          </a>
          <br />
          <a href="/#contact" className={linkClass}>
            お問い合わせフォーム
          </a>
        </>
      ),
    },
    {
      label: "メンバー",
      value: (
        <a href="#member" className={linkClass}>
          メンバーを見る
        </a>
      ),
    },
    {
      label: "公式の窓口",
      value: (
        <ul className="space-y-2">
          {OFFICIAL_PROFILES.map((profile) => (
            <li key={profile.url}>
              <ExternalLink href={profile.url} className={linkClass}>{profile.label}</ExternalLink>
            </li>
          ))}
        </ul>
      ),
    },
    {
      label: "情報セキュリティ",
      value: (
        <a href={SECURITY_POLICY.path} className={linkClass}>
          {SECURITY_POLICY.name}
        </a>
      ),
    },
  ]

  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, type: "AboutPage" }),
          breadcrumbNode({ path: PATH, name: NAME }),
          faqNode({ path: PATH, items: FAQ }),
        ]}
      />
      <Navbar current="company" />
      <main id="main" className="hero-gradient flow-root min-h-screen overflow-x-hidden overflow-x-clip">
        <SubpageHeader eyebrow="COMPANY" title={`${NAME}｜${COMPANY.legalName}`} current={NAME} />

        <section className="max-w-7xl mx-auto px-6 mt-16">
          <h2 className={headingClass}>スタジオサイタマについて</h2>
          <div className="mt-6 max-w-[40em] space-y-[1.6em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            <p>
              スタジオサイタマ（Studio Saitama）は、埼玉を拠点に、気のいい仲間と喋るところから仕事をつくる会社です。決まった処理はAIに任せて、事業や店づくり、会社の言葉とサイト、AIを使った仕組み、人が集まる場を、取引先と一緒につくっています。
            </p>
            <p>
              主流ではなく傍流に立ち、中小企業や小規模チームの素早い意思決定としなやかな挑戦力を、AIとの協働で広げていきます。
            </p>
          </div>
          <StoryIndex items={INDEX} numbered={false} />
        </section>

        <section id="info" aria-labelledby="info-heading" className="max-w-7xl mx-auto px-6 mt-16 scroll-mt-28">
          <h2 id="info-heading" className={headingClass}>会社情報</h2>
          <dl className="mt-6 nav-pill rounded-3xl px-6 md:px-10 py-4">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-1 md:grid-cols-[12rem_1fr] md:items-baseline gap-1 md:gap-8 py-5 border-b border-blue-100 last:border-b-0">
                <dt className="text-blue-700 font-bold japanese-text">{row.label}</dt>
                <dd className="max-w-[44em] font-japanese font-normal text-[16px] leading-[1.75] text-slate-800">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6">
            <a href="/projects/" className="inline-flex min-h-[44px] items-center text-base font-bold text-blue-600 underline underline-offset-4 hover:text-blue-700 japanese-text">
              取り組み・実績の一覧へ
            </a>
          </p>
        </section>

        <MembersSection variant="page" />

        <section id="faq" aria-labelledby="faq-heading" className="max-w-7xl mx-auto px-6 mt-16 scroll-mt-28">
          <h2 id="faq-heading" className={headingClass}>よくある質問</h2>
          <div className="mt-6 space-y-6">
            {FAQ.map((item) => (
              <div key={item.q} className="nav-pill rounded-3xl p-6 md:p-8 lg:grid lg:grid-cols-[22rem_1fr] lg:items-baseline lg:gap-12">
                <h3 className="text-lg leading-[1.6] text-blue-700 font-bold japanese-text"><AutoPhrases text={item.q} max={13.5} /></h3>
                <p className="mt-3 max-w-[40em] lg:mt-0 font-japanese font-normal text-[16px] leading-[1.8] text-slate-800">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <WordHistory />

        {/* お問い合わせのフォームから「contact-privacy」へ移って来るので、この id は変えない。 */}
        <div className="max-w-7xl mx-auto px-6 mt-16">
          <div id="contact-privacy" className="max-w-[44em] font-japanese text-sm text-slate-600 leading-[1.75] scroll-mt-28">
            <h2 className="text-base text-blue-700 font-bold japanese-text">お問い合わせでいただいた情報について</h2>
            <p className="mt-2">
              お問い合わせフォームに入力されたお名前、会社名・団体名、メールアドレス、件名、お問い合わせ内容は、お返事と、ご相談への対応のために使います。フォームの送信には、外部のサービス Formspree を使っています。送信された内容は、
              <ExternalLink href="https://formspree.io/legal/privacy-policy/" className={linkClass}>
                Formspree のプライバシーポリシー（英語）
              </ExternalLink>
              に基づいて扱われ、スタジオサイタマに届きます。
            </p>
          </div>
          <div id="analytics" className="mt-8 max-w-[44em] font-japanese text-sm text-slate-600 leading-[1.75] scroll-mt-28">
            <h2 className="text-base text-blue-700 font-bold japanese-text">このサイトのアクセス解析について</h2>
            <p className="mt-2">
              このサイトでは、利用状況を知ってサイトを良くするために、Google アナリティクスを使っています。Google アナリティクスは Cookie を使い、個人を特定しない形で、見られたページなどの情報を集めます。集めた情報は{" "}
              <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=ja" className={linkClass}>
                Google のポリシー
              </ExternalLink>
              に基づいて扱われます。計測を止めたい場合は、Google の{" "}
              <ExternalLink href="https://tools.google.com/dlpage/gaoptout?hl=ja" className={linkClass}>
                オプトアウト用アドオン
              </ExternalLink>
              を使えます。
            </p>
          </div>
        </div>

        <ContactCta next={{ label: "取り組み・実績の一覧へ", href: "/projects/" }} />
      </main>
      <Footer />
    </>
  )
}
