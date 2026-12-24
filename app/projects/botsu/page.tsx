import type { Metadata } from "next"
import { BSideMore } from "@/components/b-side"
import ContactCta from "@/components/contact-cta"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Phrases from "@/components/phrases"
import SectionStrip from "@/components/section-strip"
import { BSideTabs } from "@/components/section-tabs"
import { NOTE_TEXT, Points } from "@/components/story-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { AI_TRIALS } from "@/lib/ai-trials"
import { BSIDE_PARENTS, COMPANY } from "@/lib/site"
import { BOTSU_COUNT, BOTSU_YEARS } from "./stories"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/projects/botsu/"
const NAME = "没企画シリーズ"
// 検索向けのパンくずのデータの親（住所の並びのまま）。画面の現在地には、B面を出す（BSIDE_PARENTS）。
const PARENTS = [{ path: PROJECTS_PATH, name: "取り組み・実績" }]
const TITLE = `${COMPANY.name}の${NAME}｜やってみて、やめたこと`
const DESCRIPTION = `${COMPANY.name}が、やってみてやめた企画と、つくらずに終わった案の記録です。電話一本の相談「テレワークかとちゃん」、釣り占いアプリ、餌木神社、カードゲーム「KEEP CASTER」。2020年から年ごとに、どこまでやったかを書いています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// AIの没企画は、本文を「勝手に開発シリーズ」に置き、ここからはつなぐだけにする（同じ話を 2 か所に書かない）。
// 年表（lib/ai-trials.ts）で botsu の印を付けたものだけを出す（役目を終えただけのものは、没企画に入れない）。
const AI_STOPPED = AI_TRIALS.filter((trial) => trial.botsu)

const NUMBERS = new Map(BOTSU_YEARS.flatMap((y) => y.stories).map((story, i) => [story.id, String(i + 1).padStart(2, "0")]))
// 目次の題は小さめの文字なので、地との差が足りるように、濃いほうの青にする。
const LINK = "japanese-text text-blue-700 underline underline-offset-4 hover:text-blue-800"
// 途中で移るための帯。年と、最後の「AIの没企画」。長い目次を通らずに、年から年へ移れる。
const STRIP = [...BOTSU_YEARS.map((y) => ({ id: `y${y.year}`, name: y.year, label: `${y.year}年` })), { id: "ai", name: "AI", label: "AIの没企画" }]
// 本文の中に置くリンク（太字にしない）。
const TEXT_LINK = "text-blue-600 underline underline-offset-4 hover:text-blue-700"

export default function BotsuPage() {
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
      <Navbar current="bside" bsidePage={PATH} />
      <main id="main" className="min-h-screen overflow-x-clip">
        {/* 帯は、題を全部出した長い目次の前に置く（目次を通らずに年へ移れる）。そのまま、年の節のあいだ画面の上に残る。
            左に残る見出しのある広い幅では、帯と見出しが重なるので、帯を貼り付けない（stick="narrow"）。 */}
        <div className="strip-scope strip-scope-narrow">
        <div className="hero-gradient pb-10 md:pb-12">
          <SubpageHeader eyebrow="BOTSU" title={`${COMPANY.name}の${NAME}`} current={NAME} parents={BSIDE_PARENTS} tabs={<BSideTabs current={PATH} />} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              やってみて、やめたことがあります。電話一本で聞ける、テレワークの相談。釣り占いアプリ。マレー語で書いた、餌木の紹介。うまくいった取り組みの裏には、こういう企画がいくつもありました。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>
              しまっておくのはもったいないので、{BOTSU_COUNT}件を年ごとに並べ、AIの没企画を最後にまとめました。公開までしたものと、1行のメモで終わったものがあります。続いている取り組みは、<a href={PROJECTS_PATH} className={TEXT_LINK}>取り組み・実績の一覧</a>にあります。
            </p>
          </div>
        </div>

        <SectionStrip label="没企画の年へ移る" items={STRIP} stick="narrow" />

        <nav aria-label="没企画の目次" className="max-w-7xl mx-auto px-6">
            <ol role="list" className="mt-8 max-w-5xl border-t border-blue-500/25">
              {BOTSU_YEARS.map((y) => (
                <li key={y.year} className="grid gap-x-8 gap-y-1 border-b border-blue-500/25 py-4 sm:grid-cols-[5rem_1fr] sm:items-baseline">
                  <a href={`#y${y.year}`} className="inline-flex min-h-[44px] items-center text-[22px] font-bold text-blue-700 hover:underline underline-offset-4 sm:min-h-0">{y.year}</a>
                  <ul role="list" className="flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
                    {y.stories.map((story) => (
                      <li key={story.id}><a href={`#${story.id}`} className={`inline-flex min-h-[44px] items-center text-[16px] leading-[1.5] sm:min-h-[36px] ${LINK}`}>{story.name}</a></li>
                    ))}
                    {y.small.map((seed, i) => (
                      <li key={seed.head}><a href={`#small-${y.year}-${i + 1}`} className={`inline-flex min-h-[44px] items-center text-[16px] leading-[1.5] sm:min-h-[36px] ${LINK}`}>{seed.head}</a></li>
                    ))}
                  </ul>
                </li>
              ))}
              <li className="grid gap-x-8 gap-y-1 border-b border-blue-500/25 py-4 sm:grid-cols-[5rem_1fr] sm:items-baseline">
                <span aria-hidden="true" className="text-[22px] font-bold text-slate-600">AI</span>
                <a href="#ai" className={`inline-flex min-h-[44px] items-center text-[16px] leading-[1.5] sm:min-h-[36px] ${LINK}`}>AIの没企画（{AI_STOPPED.length}件）</a>
              </li>
            </ol>
        </nav>

        {BOTSU_YEARS.map((y) => (
          <div key={y.year}>
            <div className="max-w-7xl mx-auto px-6 mt-24 md:mt-32">
              <h2 id={`y${y.year}`} className="scroll-mt-28">
                <span className="hilowave-text block text-left text-[clamp(64px,13vw,190px)]">{y.year}</span>
                <span className="mt-4 block japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600 [word-break:auto-phrase]"><Phrases text={y.head} fallback max={14} /></span>
              </h2>
            </div>
            {y.stories.map((story, i) => (
              <StorySection key={story.id} id={story.id} as="h3" no={NUMBERS.get(story.id) ?? ""} head={story.name} gap={i === 0 ? "mt-10 md:mt-12" : undefined}>
                <p className="japanese-text text-[14px] md:text-[15px] text-slate-600">{story.since}　{story.state}</p>
                {story.body}
              </StorySection>
            ))}
            {y.small.length > 0 ? (
              <StorySection id={`small-${y.year}`} as="h3" no="＋" head={y.stories.length > 0 ? "この年の、小さな没" : "つくり始めた所で止まっているもの"} gap={y.stories.length > 0 ? undefined : "mt-10 md:mt-12"}>
                <Points items={y.small.map((seed, i) => ({ head: seed.head, text: `${seed.since}。${seed.text}`, id: `small-${y.year}-${i + 1}` }))} />
              </StorySection>
            ) : null}
          </div>
        ))}

        <div className="mt-24 md:mt-32" />
        <StorySection id="ai" no="＋" head="AIの没企画">
          <p className={BODY_TEXT}>
            AIの没企画は、「勝手に開発シリーズ」にまとめています。いま続いている実験と並べて読めます。止まっているものも含めた年の順の一覧は、「<a href="/ai/trials/" className={TEXT_LINK}>AIで試したこと</a>」にあります。
          </p>
          <Points items={AI_STOPPED.map((trial) => ({ head: trial.name, text: `${trial.when}（${trial.state}）。${trial.text}`, href: trial.href }))} />
          <p className={NOTE_TEXT}>続きをやりたくなったら、また引っぱり出します。</p>
        </StorySection>
        </div>

        <BSideMore current={PATH} />

        <ContactCta lead="「それ、うちでやりたい」と思った企画があれば、声をかけてください。" label="没企画について話す" about="botsu" next={{ label: "取り組み・実績の一覧へ", href: PROJECTS_PATH }} />
      </main>
      <Footer />
    </>
  )
}
