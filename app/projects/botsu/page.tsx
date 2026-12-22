import type { Metadata } from "next"
import { BSideMore } from "@/components/b-side"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import { NOTE_TEXT, Points } from "@/components/story-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { AI_TRIALS } from "@/lib/ai-trials"
import { COMPANY } from "@/lib/site"
import { BOTSU_COUNT, BOTSU_YEARS } from "./stories"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/projects/botsu/"
const NAME = "没企画シリーズ"
const PARENTS = [{ path: PROJECTS_PATH, name: "取り組み・実績" }]
const TITLE = `${COMPANY.name}の${NAME}｜やってみて、やめたこと`
const DESCRIPTION = `${COMPANY.name}が、やってみてやめた企画と、つくらずに終わった案の記録です。電話一本の相談「テレワークかとちゃん」、釣り占いアプリ、餌木神社、カードゲーム「KEEP CASTER」。2020年から年ごとに、どこまでやったかを書いています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// AIの没企画は、本文を「勝手に開発シリーズ」に置き、ここからはつなぐだけにする（同じ話を 2 か所に書かない）。
const AI_STOPPED = AI_TRIALS.filter((trial) => !trial.going)

const NUMBERS = new Map(BOTSU_YEARS.flatMap((y) => y.stories).map((story, i) => [story.id, String(i + 1).padStart(2, "0")]))
const LINK = "japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700"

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
      <Navbar current="projects" />
      <main className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-14 md:pb-16">
          <SubpageHeader eyebrow="BOTSU" title={`${COMPANY.name}の${NAME}`} current={NAME} parents={PARENTS} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              やってみて、やめたことがあります。電話一本で聞ける、テレワークの相談。釣り占いアプリ。マレー語で書いた、餌木の紹介。うまくいった取り組みの裏には、こういう企画がいくつもありました。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>しまっておくのはもったいないので、{BOTSU_COUNT}件を年ごとに並べ、AIの没企画を最後にまとめました。公開までしたものと、1行のメモで終わったものがあります。</p>
            <ol role="list" className="mt-10 max-w-5xl border-t border-blue-500/25">
              {BOTSU_YEARS.map((y) => (
                <li key={y.year} className="grid gap-x-8 gap-y-1 border-b border-blue-500/25 py-4 sm:grid-cols-[5rem_1fr] sm:items-baseline">
                  <a href={`#y${y.year}`} className="inline-flex min-h-[44px] items-center text-[22px] font-bold text-blue-600 hover:underline underline-offset-4 sm:min-h-0">{y.year}</a>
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
                <span aria-hidden="true" className="text-[22px] font-bold text-blue-400">AI</span>
                <a href="#ai" className={`inline-flex min-h-[44px] items-center text-[16px] leading-[1.5] sm:min-h-[36px] ${LINK}`}>AIの没企画（{AI_STOPPED.length}件）</a>
              </li>
            </ol>
          </div>
        </div>

        {BOTSU_YEARS.map((y) => (
          <div key={y.year}>
            <div className="max-w-7xl mx-auto px-6 mt-24 md:mt-32">
              <h2 id={`y${y.year}`} className="scroll-mt-28">
                <span className="hilowave-text block text-left text-[clamp(64px,13vw,190px)]">{y.year}</span>
                <span className="mt-4 block japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600 [word-break:auto-phrase]">{y.head}</span>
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
          <p className={BODY_TEXT}>AIで試してやめたもの、止まっているものは、「勝手に開発シリーズ」にまとめています。いま続いている実験と並べて読めます。</p>
          <Points items={AI_STOPPED.map((trial) => ({ head: trial.name, text: `${trial.when}（${trial.state}）。${trial.text}`, href: trial.href }))} />
          <p className={NOTE_TEXT}>続きをやりたくなったら、また引っぱり出します。</p>
        </StorySection>

        <BSideMore current={PATH} />

        <section aria-label="お問い合わせ" className="max-w-7xl mx-auto px-6 mt-20 mb-24">
          <p className="text-center japanese-text text-[18px] md:text-[22px] leading-[1.8] text-blue-600 [word-break:auto-phrase]">「それ、うちでやりたい」と思った企画があれば、声をかけてください。</p>
          <div className="mt-8 flex justify-center">
            <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-8 py-3.5 rounded-full shadow-lg transition-all duration-300 japanese-text">
              没企画について話す
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
