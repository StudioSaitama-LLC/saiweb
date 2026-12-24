import type { Metadata } from "next"
import { AiMore } from "@/components/ai-pages"
import AiTrials from "@/components/ai-trials"
import ContactCta from "@/components/contact-cta"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import SectionStrip from "@/components/section-strip"
import { AiTabs } from "@/components/section-tabs"
import StepLog from "@/components/step-log"
import { JumpLinks, NOTE_TEXT, StoryIndex } from "@/components/story-parts"
import { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { AI_NOTES } from "@/lib/ai-notes"
import { AI_TRIALS, trialYear } from "@/lib/ai-trials"
import { AI_PAGES, COMPANY } from "@/lib/site"
import { breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/ai/trials/"
const NAME = "AIで試したこと"
const PARENTS = AI_PAGES.filter((page) => page.path === "/ai/")
const TITLE = `${NAME}｜続いているものも、やめたものも｜${COMPANY.name}`
const DESCRIPTION = `${COMPANY.name}が、頼まれていないのにAIで試してきたことの記録です。2023年にChatGPTを知った頃から、会話の録音、AIエージェント「サイ坊」、AIどうしの分担まで。続いているものも、やめたものも消さずに、年の順に並べています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 年表（大きめの試み）。年ごとの件数は、年へ移るリンクに添える。
const GOING = AI_TRIALS.filter((trial) => trial.going).length
const TRIAL_YEARS = [...new Set(AI_TRIALS.map(trialYear))].map((year) => ({ id: `y${year}`, name: `${year}年`, note: `${AI_TRIALS.filter((trial) => trialYear(trial) === year).length}件` }))

// 小さな実験の記録。年のまとまりに id（n2023 など）を付けて、年へ移れるようにする。
const NOTES = AI_NOTES.map((group) => ({ ...group, id: `n${group.label}` }))
const NOTE_COUNT = AI_NOTES.reduce((sum, group) => sum + group.steps.length, 0)
const NOTE_YEARS = NOTES.map((group) => ({ id: group.id, name: `${group.label}年`, note: `${group.steps.length}件` }))

// 途中で節と年を移るための帯。年の札は、長い「小さな実験の記録」の年だけを出す（年表の年も並べると、同じ年が 2 組になって、どちらの年か迷うため。年表の年へは、年表の頭の札から移れる）。
const STRIP = [
  { id: "timeline", name: "年表", head: true },
  { id: "small", name: "小さな実験の記録", head: true },
  ...NOTE_YEARS.map((year) => ({ id: year.id, name: year.id.slice(1), label: `${year.name}（小さな実験の記録）` })),
]

const INDEX = [
  { id: "timeline", name: "年表", since: `${AI_TRIALS.length}件` },
  { id: "small", name: "小さな実験の記録", since: `${NOTE_COUNT}件` },
]

const h2Class = "scroll-mt-28 japanese-text text-[21px] md:text-[28px] leading-[1.5] text-blue-600"
const leadClass = "mt-5 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800"
const noteLink = "text-blue-600 underline underline-offset-4 hover:text-blue-700"

export default function AiTrialsPage() {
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
      <Navbar current="ai" aiPage={PATH} />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-14 md:pb-16">
          <SubpageHeader eyebrow="TRIALS" title={`${NAME}｜続いているものも、やめたものも`} current={NAME} parents={PARENTS} tabs={<AiTabs current={PATH} />} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              頼まれていないのに、AIで試してきたことの記録です。毎日使うようになったものも、その日にやめたものも、消さずに置いています。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>
              大きめの試みは「年表」に、小さな実験は「小さな実験の記録」にあります。どちらの一覧も、古い順に並べています。
            </p>
            <StoryIndex items={INDEX} numbered={false} />
          </div>
        </div>

        {/* 帯は、年表と小さな実験の記録のあいだ、画面の上に残す。 */}
        <div className="strip-scope">
        <SectionStrip label="AIで試したことの節と年へ移る" items={STRIP} />

        <section aria-labelledby="timeline" className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
          <h2 id="timeline" className={h2Class}>年表</h2>
          <p className={leadClass}>
            大きめの試みを、始めた時期の順に並べました。{AI_TRIALS.length}件のうち、いまも続いているものが{GOING}件、やめたもの・止まっているもの・役目を終えたものが{AI_TRIALS.length - GOING}件です。青い下線の題を押すと、くわしい話のあるページへ移ります。
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-japanese text-[14px] text-slate-700">
            <span className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-[3px] border-blue-600 bg-blue-600" />続いている</span>
            <span className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-[3px] border-blue-600 bg-white" />やめた、止まっている、役目を終えた</span>
          </p>
          <JumpLinks label="年表の年へ移る" items={TRIAL_YEARS} />
          <AiTrials />
          <p className={`mt-10 ${NOTE_TEXT}`}>
            やめた企画は、AIに限らず、<a href="/projects/botsu/" className={noteLink}>没企画シリーズ</a>にも並べています。
          </p>
        </section>

        <section aria-labelledby="small" className="max-w-7xl mx-auto px-6 mt-20 md:mt-24">
          <h2 id="small" className={h2Class}>小さな実験の記録</h2>
          <p className={leadClass}>
            年表のほかに試した、小さな実験を月ごとに並べました。うまくいったものも、その日にやめたものもあります。全部で{NOTE_COUNT}件です。
          </p>
          <p className={`mt-3 ${NOTE_TEXT}`}>
            AIエージェント「サイ坊」の月ごとの歩みは、<a href="/ai/saibo/#steps" className={noteLink}>サイ坊のページ</a>に分けて並べています。
          </p>
          <JumpLinks label="小さな実験の記録の年へ移る" items={NOTE_YEARS} className="mb-10 mt-6" />
          <StepLog groups={NOTES} underStrip />
        </section>
        </div>

        <AiMore current={PATH} />

        <ContactCta lead="「うちでも試してみたい」という段階から、ご相談を受け付けています。" label="AIについて相談する" about="trials" next={null} />
      </main>
      <Footer />
    </>
  )
}
