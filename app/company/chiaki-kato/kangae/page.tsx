import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import ExternalLink from "@/components/external-link"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import KangaeEntryItem from "@/components/kangae-entry"
import Navbar from "@/components/navbar"
import SectionStrip from "@/components/section-strip"
import { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import {
  KANGAE_ACTS,
  KANGAE_COUNT,
  KANGAE_ENTRIES,
  KANGAE_LEAD,
  KANGAE_NAME,
  KANGAE_PATH,
  KANGAE_THEMES,
  kangaeActAnchor,
  kangaeAlsoInTheme,
  kangaeAnchor,
  kangaeByAct,
  kangaeByTheme,
  kangaeDateLabel,
  kangaeEntry,
  kangaeExcerpt,
  kangaeNo,
  kangaeTheme,
  type KangaeAct,
} from "@/lib/kangae"
import { REPRESENTATIVE as R } from "@/lib/people"
import { breadcrumbNode, kangaePageNode, kangaeQuoteNodes, organizationNode, pageMetadata, websiteNode } from "@/lib/seo"
import { COMPANY } from "@/lib/site"

// 代表の「考えの記録」のページ。書いたこと、話したことを主題ごとに並べて、どういう考えの人かが、ここから分かるようにする。
// 発言・主題・取り組みの正本は lib/kangae.ts。ここには、ページの文と並べ方だけを書く。
// 発言は、どれも番号の錨（#k044）で直接開ける。主題は #muda など、取り組みごとの一覧は #act-wazao など。
const FULL_NAME = `${R.name}（${R.nameReading}／${R.nameEn}）`
const HEAD = `${R.name}の${KANGAE_NAME}`
const PARENTS = [
  { path: "/company/", name: "会社概要" },
  { path: R.path, name: R.name },
]
const TITLE = `${FULL_NAME}の${KANGAE_NAME}｜${COMPANY.name}`
const YEARS = KANGAE_ENTRIES.map((entry) => Number(entry.date.slice(0, 4)))
const FROM = Math.min(...YEARS)
const TO = Math.max(...YEARS)
const DESCRIPTION = `${COMPANY.name}代表の${FULL_NAME}が、会社をつくった${FROM}年からいままでに書いたこと、話したことを、主題ごとに並べた記録です。無駄と言われるもの、ローカル、測れないもの、AIと人、働き方、釣りと和竿についての発言${KANGAE_COUNT}件に、日付と出どころを添えています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: KANGAE_PATH, image: R.shareImage })

// 主題ごとの節。entries はその節に載せる発言、also はほかの節に載っていて、この主題にも関わる発言。
const SECTIONS = KANGAE_THEMES.map((theme) => ({ theme, entries: kangaeByTheme(theme.id), also: kangaeAlsoInTheme(theme.id) }))

// 取り組み。発言のある取り組みは、発言の抜き書きと並べる。発言の無い取り組みは、名前と説明だけを並べる。
const ACTS = KANGAE_ACTS.map((item) => {
  const act: KangaeAct = item
  return { act, entries: kangaeByAct(item.id) }
})
const ACTS_WITH = ACTS.filter(({ entries }) => entries.length > 0)
// プロフィールは、このページの親で、頭のパンくずと終わりのリンクから行けるので、ここには並べない。
const ACTS_WITHOUT = ACTS.filter(({ act, entries }) => entries.length === 0 && act.id !== "profile").map(({ act }) => act)

// 検索向けの項目に渡す発言。並びは、画面に出す順（主題の順、その中は日付の順）。
const QUOTES = SECTIONS.flatMap(({ entries }) => entries).map((entry) => ({
  anchor: kangaeAnchor(entry.id),
  text: entry.text,
  date: entry.date,
  published: entry.kind === "published",
  by: entry.kind === "published" ? entry.by : ("person" as const),
  themes: [entry.theme, ...(entry.alsoThemes ?? [])].map((id) => kangaeTheme(id).name),
  sourceHref: entry.kind === "published" ? entry.source.href : undefined,
}))

// 途中で主題を移るための帯。札の文字は短い名前にして、読み上げには主題の名前を渡す。
const STRIP = [
  ...KANGAE_THEMES.map((theme) => ({ id: theme.id, name: theme.short, label: theme.name })),
  { id: "activities", name: "取り組み", label: "取り組みから読む", head: true },
  { id: "about", name: "この記録について", head: true },
]

const h2Class = "japanese-text text-[21px] md:text-[28px] leading-[1.5] text-blue-600"
const subHeadClass = "japanese-text text-[15px] md:text-[16px] leading-[1.6] text-slate-800"
const linkClass = "text-blue-700 underline underline-offset-4 hover:text-blue-800"
const sectionClass = "max-w-7xl mx-auto px-6 mt-16 md:mt-20"
const smallText = "font-japanese font-normal text-[14px] leading-[1.75] text-slate-600"

// 取り組みの名前。サイトの中のページは同じタブで、外のページは別のタブで開く。
function ActLink({ act }: { act: KangaeAct }) {
  return act.href.startsWith("http") ? (
    <ExternalLink href={act.href} className={linkClass}>{act.name}</ExternalLink>
  ) : (
    <a href={act.href} className={linkClass}>{act.name}</a>
  )
}

export default function KangaePage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          kangaePageNode({ name: TITLE, description: DESCRIPTION }),
          ...kangaeQuoteNodes({ name: HEAD, quotes: QUOTES }),
          breadcrumbNode({ path: KANGAE_PATH, name: KANGAE_NAME, parents: PARENTS }),
        ]}
      />
      <Navbar current="company" inner />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-12 md:pb-16">
          <SubpageHeader eyebrow="THOUGHTS" title={HEAD} current={KANGAE_NAME} parents={PARENTS} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              {R.name}が書いたこと、話したことを、主題ごとに並べた記録です。仕事や判断のもとにある考えを、日付と出どころを添えて残しています。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>
              何をしてきたかは<a href={R.path} className={linkClass}>プロフィール</a>に、何を考えてきたかはここにあります。
            </p>

            {/* 入口の言葉。発言の一部を抜いたもので、押すと、その発言の全文へ移る。 */}
            <ul role="list" aria-label="はじめに読む言葉" className="mt-10 max-w-[46em] space-y-6 border-l-2 border-blue-500/40 pl-5 md:mt-12 md:space-y-7 md:pl-7">
              {KANGAE_LEAD.map((lead) => {
                const entry = kangaeEntry(lead.id)
                return entry ? (
                  <li key={lead.id}>
                    <a href={`#${kangaeAnchor(lead.id)}`} className="group block">
                      <span className="block japanese-text text-[18px] leading-[1.75] text-blue-600 group-hover:text-blue-700 md:text-[22px] [word-break:auto-phrase]">{lead.text}</span>
                      <span className={`mt-1.5 block ${smallText}`}>
                        {kangaeDateLabel(entry.date)}　<span className="underline underline-offset-4 group-hover:text-blue-700">{kangaeNo(lead.id)}の全文へ</span>
                      </span>
                    </a>
                  </li>
                ) : null
              })}
            </ul>

            <p className={`mt-10 md:mt-12 ${BODY_TEXT}`}>
              {FROM}年から{TO}年までの{KANGAE_COUNT}件を、{KANGAE_THEMES.length}の主題に分けました。主題の中は、古い順に並べています。ページの後ろでは、<a href="#activities" className={`whitespace-nowrap ${linkClass}`}>取り組みごと</a>にも引けます。
            </p>
            <nav aria-label="主題の一覧" className="mt-5 max-w-4xl">
              <ol role="list" className="grid grid-cols-1 gap-x-10 border-t border-blue-500/25 sm:grid-cols-2 sm:border-t-0">
                {SECTIONS.map(({ theme, entries }, i) => (
                  <li key={theme.id} className={`border-b border-blue-500/25 ${i < 2 ? "sm:border-t" : ""}`}>
                    <a href={`#${theme.id}`} className="group flex min-h-[48px] items-baseline gap-x-3 py-3">
                      <span className="flex-1 japanese-text text-[16px] leading-[1.6] text-blue-600 underline-offset-4 group-hover:underline md:text-[17px]">{theme.name}</span>
                      <span className="shrink-0 font-japanese text-[13px] text-slate-700">{entries.length}件</span>
                      <span aria-hidden="true" className="shrink-0 text-[15px] leading-none text-blue-400">↓</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>

        {/* 帯は、主題・取り組み・この記録についての節のあいだ、画面の上に残す。 */}
        <div className="strip-scope">
          <SectionStrip label="考えの記録の主題へ移る" items={STRIP} />

          {SECTIONS.map(({ theme, entries, also }) => (
            <section key={theme.id} aria-labelledby={theme.id} className={sectionClass}>
              <div className="flex flex-wrap items-baseline gap-x-4">
                <h2 id={theme.id} className={h2Class}>{theme.name}</h2>
                <p className="font-japanese text-[14px] text-slate-600">{entries.length}件</p>
              </div>
              <p className={`mt-4 ${BODY_TEXT}`}>{theme.lead}</p>
              <ol role="list" className="mt-6 max-w-5xl border-t border-blue-500/25">
                {entries.map((entry) => (
                  <KangaeEntryItem key={entry.id} entry={entry} />
                ))}
              </ol>
              {also.length > 0 ? (
                <div className="mt-6 max-w-5xl">
                  <h3 className={subHeadClass}>ほかの主題にある、関わる発言</h3>
                  <ul role="list" className="mt-2 font-japanese text-[15px] font-normal leading-[1.75] text-slate-800">
                    {also.map((entry) => (
                      <li key={entry.id} className="flex flex-wrap items-baseline gap-x-2 py-1">
                        <a href={`#${kangaeAnchor(entry.id)}`} className={linkClass}>{kangaeExcerpt(entry)}</a>
                        <span className="text-[13px] text-slate-600">{kangaeTheme(entry.theme).name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </section>
          ))}

          <section aria-labelledby="activities" className={`${sectionClass} md:mt-24`}>
            <h2 id="activities" className={h2Class}>取り組みから読む</h2>
            <p className={`mt-4 ${BODY_TEXT}`}>取り組みごとに、関わる発言を引けます。取り組みの名前を押すと、それぞれの紹介ページへ移ります。</p>
            <ul role="list" className="mt-6 max-w-5xl border-t border-blue-500/25">
              {ACTS_WITH.map(({ act, entries }) => (
                <li key={act.id} id={kangaeActAnchor(act.id)} className="grid grid-cols-1 gap-x-8 gap-y-2 border-b border-blue-500/25 py-6 md:grid-cols-[17rem_1fr]">
                  <div>
                    <h3 className="japanese-text text-[16px] leading-[1.6] md:text-[17px]"><ActLink act={act} /></h3>
                    {act.period ? <p className="mt-1 font-japanese text-[13px] text-slate-600">{act.period}</p> : null}
                  </div>
                  <div className="max-w-[40em]">
                    <p className="font-japanese text-[15px] font-normal leading-[1.75] text-slate-800">{act.text}</p>
                    <ul role="list" aria-label={`${act.name}に関わる発言`} className="mt-2 font-japanese text-[15px] font-normal leading-[1.75] text-slate-800">
                      {entries.map((entry) => (
                        <li key={entry.id} className="flex flex-wrap items-baseline gap-x-2 py-1">
                          <a href={`#${kangaeAnchor(entry.id)}`} className={linkClass}>{kangaeExcerpt(entry)}</a>
                          <span className="whitespace-nowrap text-[13px] text-slate-600">{kangaeDateLabel(entry.date)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
            <h3 className={`mt-10 ${subHeadClass}`}>ほかの取り組み</h3>
            <ul role="list" className="mt-3 grid max-w-5xl grid-cols-1 gap-x-10 border-t border-blue-500/25 font-japanese text-[15px] font-normal leading-[1.75] text-slate-800 md:grid-cols-2 md:border-t-0">
              {ACTS_WITHOUT.map((act, i) => (
                <li key={act.id} className={`border-b border-blue-500/25 py-3 ${i < 2 ? "md:border-t" : ""}`}>
                  <ActLink act={act} />
                  <span className="block text-[14px] text-slate-700">{act.text}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="about" className={`${sectionClass} md:mt-24`}>
            <h2 id="about" className={h2Class}>この記録について</h2>
            <dl className="mt-6 max-w-5xl border-t border-blue-500/25">
              {ABOUT.map((row) => (
                <div key={row.head} className="grid grid-cols-1 gap-1 border-b border-blue-500/25 py-5 md:grid-cols-[17rem_1fr] md:items-baseline md:gap-8">
                  <dt className="japanese-text text-[16px] leading-[1.7] text-slate-800 md:text-[17px]">{row.head}</dt>
                  <dd className="max-w-[40em] font-japanese text-[15px] font-normal leading-[1.8] text-slate-800 md:text-[16px]">{row.text}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <ContactCta next={{ label: `${R.name}のプロフィールへ`, href: R.path }} />
      </main>
      <Footer />
    </>
  )
}

// 「この記録について」。何を載せていて、何を載せていないか、どこに編集の手が入っているかを書く。
const ABOUT = [
  {
    head: "公開した文から",
    text: `会社のサイト、note、プレスリリースなどに載せた文です。${R.name}が代表として出してきた、会社の言葉も入っています。元のページへのリンクを添えています。`,
  },
  {
    head: "チャットや資料から",
    text: `仲間とのチャット、社内の資料、原稿の下書きに、${R.name}が書いた文です。公開はしていなかったものを、書いたまま載せています。長い文は一部を抜き、抜いた所に（前略）（中略）（後略）と入れました。改行は空白に置き換え（文の終わりの改行は詰め）、明らかな打ち間違いは直しています。`,
  },
  {
    head: "会話の記録から",
    text: `日々の会話と打ち合わせの録音を文字にしたものから、${R.name}本人の発言を選びました。文字起こしと照らして確かめたものだけを載せています。言いよどみと繰り返しは省いて整え、明らかな聞き違いは直し、長い話は短くしています。意味は変えていません。`,
  },
  {
    head: "載せていないもの",
    text: "会話の相手の名前と発言、取引先の案件や事情が分かる内容は、載せていません。チャットや資料の文は、仲間や取引先の名前が出てくる所を抜いています。会社を一緒につくった二人の名前と、広く知られた人や作品の名前は残しています。話した場面、書いた場面は「昼の会話で」「仲間とのチャットで」のように、大まかに書いています。",
  },
  {
    head: "主題と番号",
    text: `主題の分け方と、主題ごとの短いまとめは、${COMPANY.name}の編集です。番号は通し番号で、あとから変えません。外した発言の番号は、欠番のままにしています。`,
  },
]
