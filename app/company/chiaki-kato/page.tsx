import type React from "react"
import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import ExternalLink from "@/components/external-link"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import SubpageHeader from "@/components/subpage-header"
import Timeline from "@/components/timeline"
import { KANGAE_COUNT, KANGAE_LEAD, KANGAE_THEMES, kangaeHref, kangaeTheme } from "@/lib/kangae"
import { REPRESENTATIVE as R, REPRESENTATIVE_ACCOUNTS, REPRESENTATIVE_CHANNELS, REPRESENTATIVE_LOG, REPRESENTATIVE_NOTES, REPRESENTATIVE_PRESS } from "@/lib/people"
import { breadcrumbNode, organizationNode, pageMetadata, personNode, personWorkNodes, profilePageNode, websiteNode } from "@/lib/seo"
import { COMPANY } from "@/lib/site"

// 代表のプロフィールのページ。名前（漢字・よみ・英字）で探した人と AI が、本人の情報にたどり着けるようにする。
// 中身の正本は lib/people.ts。ここには、ページの文と並べ方だけを書く。
const PATH = R.path
const FULL_NAME = `${R.name}（${R.nameReading}／${R.nameEn}）`
const PARENTS = [{ path: "/company/", name: "会社概要" }]
// 題が 1 行に入らない狭い幅では、よみの後ろで折る（「加藤千晃（かとうちあき／」「Chiaki Kato）」。よみの途中では折らない）。
const NAME_BREAK_AFTER = [`${R.nameReading}／`]
const TITLE = `${FULL_NAME}のプロフィール｜${COMPANY.name}`
// 人物の説明（検索向けの項目にも使う）。
const BIO = `${FULL_NAME}は、${COMPANY.legalName}の${COMPANY.representative.title}で、和竿のブランド「WAZAO-IPPON」の代表です。${R.from}出身。慶應義塾大学を卒業後、NTTデータ、VRベンチャーのハコスコを経て、${COMPANY.foundingLabel}に友人と会社を設立しました。`
const DESCRIPTION = `${BIO}経歴、これまでの活動、メディア掲載・寄稿・登壇、書いたもの、本人のアカウントをまとめています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH, image: R.shareImage })

const headingClass = "text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text"
const subHeadingClass = "japanese-text text-[17px] md:text-[18px] text-slate-800"
const linkClass = "text-blue-700 underline underline-offset-4 hover:text-blue-800"
const bodyClass = "max-w-[40em] space-y-[1.6em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800"
const sectionClass = "max-w-7xl mx-auto px-6 mt-16 md:mt-20 scroll-mt-28"

// "2025-04-17" → "2025.4.17"
const dotDate = (iso: string) => iso.split("-").map(Number).join(".")

// サイトの中のページは同じタブで、外のページは別のタブで開く。
function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return href.startsWith("http") ? (
    <ExternalLink href={href} className={linkClass}>{children}</ExternalLink>
  ) : (
    <a href={href} className={linkClass}>{children}</a>
  )
}

export default function ChiakiKatoPage() {
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "名前", value: `${R.name}（${R.nameReadingSpaced}）` },
    { label: "英字の表記", value: R.nameEn },
    {
      label: "肩書き",
      value: (
        <ul className="space-y-1">
          {R.titles.map((title) => (
            <li key={title}>{title}</li>
          ))}
        </ul>
      ),
    },
    { label: "出身", value: R.from },
    { label: "学校", value: R.schools.join("、") },
    {
      label: "職歴",
      value: (
        <ul className="space-y-1">
          {R.career.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ),
    },
    { label: "いまの仕事", value: R.work },
    { label: "好きな釣り", value: R.fishing },
    {
      label: "連絡先",
      value: (
        <a href="/#contact" className={linkClass}>
          {COMPANY.name}のお問い合わせフォーム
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
          profilePageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          personNode({ description: BIO }),
          ...personWorkNodes(),
          breadcrumbNode({ path: PATH, name: R.name, parents: PARENTS }),
        ]}
      />
      <Navbar current="company" inner />
      <main id="main" className="hero-gradient flow-root min-h-screen overflow-x-hidden overflow-x-clip">
        <SubpageHeader eyebrow="CHIAKI KATO" title={FULL_NAME} current={R.name} parents={PARENTS} long breakAfter={NAME_BREAK_AFTER} />

        <section aria-label="紹介" className="max-w-7xl mx-auto px-6 mt-10 md:mt-14">
          <div className="grid gap-8 md:grid-cols-[minmax(0,300px)_minmax(0,1fr)] md:items-start md:gap-14">
            <img src={R.photo.src} alt={R.photo.alt} width={R.photo.width} height={R.photo.height} decoding="async" className="h-auto w-full max-w-[300px] rounded-3xl" />
            <div>
              {/* 肩書きは、1 つずつ箱にして、言葉の途中では折らない。 */}
              <p className="japanese-text text-[15px] md:text-[17px] leading-[1.7] text-blue-700">
                {R.roles.map((role, index) => (
                  <span key={role} className="inline-block">{role}{index < R.roles.length - 1 ? "／" : ""}</span>
                ))}
              </p>
              <div className={`mt-5 ${bodyClass}`}>
                <p>
                  {FULL_NAME}は、<a href="/company/" className={linkClass}>{COMPANY.legalName}</a>の{COMPANY.representative.title}です。{R.from}の出身で、{COMPANY.foundingLabel}に、中学・高校・大学からの友人と会社をつくりました。
                </p>
                <p>
                  竹の釣り竿「和竿」のブランド「<a href="/projects/wazao-ippon/" className={linkClass}>WAZAO-IPPON</a>」を2020年に始め、職人との竿づくり、各地の釣り文化の記録、ニューヨークでの展示まで続けています。
                </p>
                <p>
                  慶應義塾大学を卒業後、NTTデータで大規模システムの開発に携わり、理化学研究所発のVRベンチャー「ハコスコ」で、開発部長とプロダクトマネージャーを務めました。
                </p>
                <p>
                  いまは、日々の会話を録音して文字に残し、AIの手がかりにする働き方を、自分の会社で試しています。効率や目的の外にあって、無駄と言われるものに、価値を見いだす。会社をつくってから、言っていることは変わっていません。
                </p>
                <p>好きな釣りは、渓流のトラウトです。</p>
              </div>
            </div>
          </div>
        </section>

        <section id="profile" aria-labelledby="profile-heading" className={sectionClass}>
          <h2 id="profile-heading" className={headingClass}>プロフィール</h2>
          <dl className="mt-6 nav-pill rounded-3xl px-6 md:px-10 py-4">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-1 md:grid-cols-[12rem_1fr] md:items-baseline gap-1 md:gap-8 py-5 border-b border-blue-100 last:border-b-0">
                <dt className="text-blue-700 font-bold japanese-text">{row.label}</dt>
                <dd className="max-w-[44em] font-japanese font-normal text-[16px] leading-[1.75] text-slate-800">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* 考えの記録への入口。入口の言葉は、発言の一部を抜いたもので、押すと、その発言の全文へ移る。 */}
        <section id="kangae" aria-labelledby="kangae-heading" className={sectionClass}>
          <h2 id="kangae-heading" className={headingClass}>考えていること</h2>
          <p className={`mt-6 ${bodyClass}`}>
            書いたこと、話したことを、「{kangaeTheme("muda").name}」「{kangaeTheme("ai").name}」「{kangaeTheme("work").name}」など、{KANGAE_THEMES.length}の主題に分けて並べています。いま{KANGAE_COUNT}件あります。
          </p>
          <ul role="list" className="mt-8 max-w-[46em] space-y-5 border-l-2 border-blue-500/40 pl-5 md:pl-7">
            {KANGAE_LEAD.map((lead) => (
              <li key={lead.id}>
                <a href={kangaeHref(lead.id)} className="japanese-text text-[17px] leading-[1.75] text-blue-600 hover:text-blue-700 md:text-[20px] [word-break:auto-phrase]">{lead.text}</a>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <a href={R.kangae.path} className="inline-flex min-h-[44px] items-center text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">{R.name}の{R.kangae.name}を読む</a>
          </p>
        </section>

        <section id="log" aria-labelledby="log-heading" className={sectionClass}>
          <h2 id="log-heading" className={headingClass}>これまでの活動</h2>
          <Timeline items={REPRESENTATIVE_LOG} className="mt-8 max-w-5xl md:mt-10" />
        </section>

        <section id="press" aria-labelledby="press-heading" className={sectionClass}>
          <h2 id="press-heading" className={headingClass}>メディア掲載・寄稿・登壇</h2>
          <Timeline items={REPRESENTATIVE_PRESS} className="mt-8 max-w-5xl md:mt-10" />
        </section>

        <section id="writing" aria-labelledby="writing-heading" className={sectionClass}>
          <h2 id="writing-heading" className={headingClass}>書いているもの、話しているもの</h2>
          <ul className="mt-6 max-w-[40em] space-y-4 font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            {REPRESENTATIVE_CHANNELS.map((channel) => (
              <li key={channel.href}>
                <TextLink href={channel.href}>{channel.label}</TextLink>
                <span className="block text-[14px] md:text-[15px] text-slate-700">{channel.text}</span>
              </li>
            ))}
          </ul>
          <h3 className={`mt-10 ${subHeadingClass}`}>noteに書いた記事</h3>
          <ul className="mt-4 max-w-[44em] font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">
            {REPRESENTATIVE_NOTES.map((note) => (
              <li key={note.url} className="grid grid-cols-1 gap-x-6 border-b border-blue-100 py-3 last:border-b-0 md:grid-cols-[6.5rem_1fr] md:items-baseline">
                <span className="text-[14px] text-blue-700">{dotDate(note.date)}</span>
                <span>
                  <ExternalLink href={note.url} className={linkClass}>{note.title}</ExternalLink>
                  {"note" in note ? <span className="ml-2 text-[13px] text-slate-600">（{note.note}）</span> : null}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section id="accounts" aria-labelledby="accounts-heading" className={sectionClass}>
          <h2 id="accounts-heading" className={headingClass}>本人のアカウント</h2>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-japanese font-normal text-[16px] md:text-[17px]">
            {REPRESENTATIVE_ACCOUNTS.map((account) => (
              <li key={account.url}>
                <ExternalLink href={account.url} className={`inline-flex min-h-[44px] items-center ${linkClass}`}>{account.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </section>

        <ContactCta next={{ label: "会社概要へ", href: "/company/" }} />
      </main>
      <Footer />
    </>
  )
}
