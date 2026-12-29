import type { Metadata } from "next"
import { AiMore } from "@/components/ai-pages"
import ContactCta from "@/components/contact-cta"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Phrases from "@/components/phrases"
import ProjectDiagram from "@/components/project-diagrams"
import RelatedKangae from "@/components/related-kangae"
import { AiTabs } from "@/components/section-tabs"
import { StoryIndex } from "@/components/story-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { DrawnOut, GrowingTalk, RelatedRow, TypedAndSpoken, VoiceStages, VoiceStrata, VoiceTrace, VoiceVolume } from "@/components/voice-figures"
import { AI_PAGES, COMPANY } from "@/lib/site"
import { breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/ai/voice/"
const NAME = "声の記録"
const PARENTS = AI_PAGES.filter((page) => page.path === "/ai/")
const TITLE = `${NAME}｜話したことを、AIの手がかりに｜${COMPANY.name}`
const DESCRIPTION = `${COMPANY.name}の代表・加藤千晃は、2025年から日々の会話を録音し、文字にして貯めてきました。声を取り、貯めて、整えて、AIの手がかりにし、仕事が進むようになるまでの道すじと、その先に考えていることを、図で紹介します。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 頭の目次。下の節と同じ順・同じ名前で並べる。
const INDEX = [
  { id: "why", name: "なぜ、声なのか" },
  { id: "trace", name: "ひとつの話が、仕事になるまで" },
  { id: "raw", name: "まず、生のまま貯める" },
  { id: "hub", name: "どのAIからも、同じ記録を" },
  { id: "history", name: "ここまでの道のり", since: "2025年の春〜" },
  { id: "values", name: "大事にしていること" },
  { id: "good-talk", name: "だれと、どんな会話をするか" },
]

// 道のりは、主な節目だけを書く。
const HISTORY = [
  {
    when: "2025年の春",
    head: "声の記録をとりはじめる",
    text: "まずは、会議の録音から。録音して文字に起こすサービス「Circleback」を使い、話したことをデータとして集めはじめました。",
  },
  {
    when: "2025年の半ば",
    head: "「話した記録で、仕事が終わっている」",
    text: "加藤が、いろいろな人に会って話していた時期です。話した記録をAIに渡しておくと、次の作業の準備ができている。話していること自体が仕事になっていると、はじめて感じました。",
  },
  {
    when: "2025年の秋",
    head: "会議の外の会話も、残すようになる",
    text: "9月の終わりから、身につける小さな録音機「Limitless Pendant」を使いはじめました。移動中や雑談のなかで出てきた話も、記録に残るようになりました。",
  },
  {
    when: "2026年のはじめ",
    head: "暗黙知は、会話のなかにある",
    text: "勘やこつのような「暗黙知」は、だれと、どこで話しているかで、出てくるものが変わります。質問のしかたよりも、人が話している場のほうに、目を向けるようになりました。",
  },
  {
    when: "2026年の半ば",
    head: "1人の仕組みを、チームへ広げる",
    text: "1人で使っていた仕組みを、チームでも使える形にしていきました。6月には、会話に入って仕事を進める自社のAIエージェント「サイ坊」が、社内のチャット（Slack）に加わりました。",
  },
  {
    when: "2026年12月",
    head: "録音機のサービスが終わり、記録が残る",
    text: "Limitlessは、1年前にMetaによる買収が発表され、Pendantの販売を終えていました。そしてこの月、サービスそのものが終了。それまでの会話と音声は、手元に移し終えていました。いまも別の仕組みで、記録を続けています。",
  },
] as const

const VALUES = [
  { head: "記録は、自分で持つ", text: "サービスが変わったり終わったりしても記録が失われないように、手元に残しておきます。" },
  { head: "ひとつのAIに縛られない", text: "記録を、特定のAIの中に閉じ込めません。使うAIを替えても、話の続きから始められます。" },
  { head: "自分のためだけに使わない", text: "仕事のなかで得た気づきや、つくった仕組みは、チームやかかわる人の役にも立てます。自分のためだけに使っていると、近くの人とも前提がずれていきます。" },
  { head: "人と話す時間を増やす", text: "記録や整理はAIに任せて、人は、人と話すことに時間を使います。" },
] as const

const RELATED = [
  { href: "/ai/saibo/", name: "サイ坊", text: "会話に入って仕事を進める、スタジオサイタマのAIエージェント。" },
  { href: "/projects/infas/", name: "INFASの営業支援", text: "商談や会議の記録を整理し、次の提案に生かした取り組み。" },
  { href: "/projects/benten/", name: "Bentenの開発支援", text: "会話の記録を仕事に生かす、アプリとデータの基盤づくりの支援。" },
] as const

export default function VoicePage() {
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
        <div className="hero-gradient pb-16 md:pb-20">
          <SubpageHeader eyebrow="VOICE" title={`${NAME}｜話したことを、AIの手がかりに`} current={NAME} parents={PARENTS} tabs={<AiTabs current={PATH} />} />
          <section aria-label="このページの要点" className="max-w-7xl mx-auto px-6 mt-12">
            <div className="max-w-5xl space-y-[0.4em] text-blue-500 text-[22px] sm:text-[26px] md:text-[36px] leading-[1.6] japanese-text [word-break:auto-phrase]" style={{ fontWeight: 900 }}>
              <p><Phrases text="話しているだけで、仕事が進む。" fallback /></p>
              <p>そのために、<span className="inline-block">声を貯めつづけてきた。</span></p>
            </div>
            <p className={`mt-8 ${BODY_TEXT}`}>
              代表の<a href={COMPANY.representative.path} className="text-blue-700 underline underline-offset-4 hover:text-blue-800">{COMPANY.representative.name}</a>は、2025年から日々の会話を録音し、文字にして貯めてきました。貯めた記録は整えて、AIが仕事の手がかりに使えるようにしています。声が仕事になるまでの道すじと、その先に見えてきたことを、図でたどります。
            </p>
            <div className="mt-12 md:mt-16">
              <VoiceStages />
            </div>
            <StoryIndex items={INDEX} className="mt-12 max-w-4xl md:mt-14" />
          </section>
        </div>

        <StorySection id="why" no="01" head="なぜ、声なのか">
          <p className={BODY_TEXT}>
            文字を打とうとすると、その前に考えが短くまとまってしまいます。話し言葉には、理由も迷いも、人への気づかいも、そのまま残ります。
          </p>
          <p className={BODY_TEXT}>
            しかも大事なことは、会議の席よりも、移動中や雑談のなかで、ふと出てくることが多い。書類には残らない、そうした背景や勘どころが、AIに仕事を頼むときのいい手がかりになります。
          </p>
          <TypedAndSpoken />
        </StorySection>

        <StorySection id="trace" no="02" head="ひとつの話が、仕事になるまで">
          <VoiceTrace />
        </StorySection>

        <StorySection id="raw" no="03" head="まず、生のまま貯める">
          <p className={BODY_TEXT}>
            貯めるときは、きれいに整理しようとしません。生の記録さえ残っていれば、後から何度でも整え直せるからです。迷路のようになってもいいから、まず貯める。道順をつけるのは、後でいい。
          </p>
          <VoiceStrata />
          <div className="pt-2">
            <VoiceVolume />
          </div>
        </StorySection>

        <StorySection id="hub" no="04" head="どのAIからも、同じ記録を">
          <p className={BODY_TEXT}>
            AIをいくつか使い分けていると、前のAIに話したことを、次のAIにもう一度説明することになります。コピーして貼りつける、手渡しの作業です。
          </p>
          <p className={BODY_TEXT}>
            声の記録に、チャットやAIとの作業の履歴も合わせて、ひとつの場所に集める。それをどのAIからも読めるようにすると、手渡しが要らなくなりました。どのAIに「昨日、何を話していたっけ」と聞いても、同じ記録をもとに答えが返ります。
          </p>
          <ProjectDiagram name="voice-hub" />
          <p className="font-japanese font-normal text-[13px] md:text-[14px] leading-[1.7] text-slate-600">
            つなぎ方には、MCP（手元の記録や道具をAIにつなぐための、共通の決まり）を使っています。
          </p>
        </StorySection>

        <StorySection id="history" no="05" head="ここまでの道のり">
          <ol role="list">
            {HISTORY.map((item, i) => (
              <li key={item.when} className={`grid grid-cols-1 gap-x-8 gap-y-1 border-b border-blue-500/25 py-6 md:grid-cols-[9rem_1fr] md:items-baseline ${i === 0 ? "pt-0" : ""}`}>
                <p className="japanese-text text-[15px] md:text-[16px] leading-[1.7] text-blue-700">{item.when}</p>
                <div>
                  <h3 className="japanese-text text-[17px] md:text-[18px] leading-[1.6] text-slate-800">{item.head}</h3>
                  <p className="mt-2 font-japanese font-normal text-[15px] md:text-[16px] leading-[1.8] text-slate-800">{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className={BODY_TEXT}>いまの考え方の多くは、この小さな録音機を使うなかで生まれました。つくった人たちに、感謝しています。</p>
        </StorySection>

        <StorySection id="values" no="06" head="大事にしていること">
          <dl className="border-t border-blue-500/25 xl:border-t-0">
            {VALUES.map((value, i) => (
              <div key={value.head} className={`grid grid-cols-1 gap-1 border-b border-blue-500/25 py-5 md:grid-cols-[17rem_1fr] md:items-baseline md:gap-8 ${i === 0 ? "xl:pt-0" : ""}`}>
                <dt className="japanese-text text-[16px] md:text-[17px] leading-[1.7] text-slate-800 [word-break:auto-phrase]">{value.head}</dt>
                <dd className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">{value.text}</dd>
              </div>
            ))}
          </dl>
        </StorySection>

        <StorySection id="good-talk" no="07" head={<>だれと、<span className="inline-block">どんな会話をするか</span></>}>
          <p className={BODY_TEXT}>
            日々の会話が貯まり、整理や下ごしらえをAIに任せられるようになると、その先に何が起きるのか。ひとつは、暗黙知を引き出せるようになることだと考えています。
          </p>
          <p className={BODY_TEXT}>
            暗黙知とは、本人もまだ言葉にしていない、勘やこつ、判断のしかたのこと。あらたまって質問しても、なかなか出てきません。気のおけない相手と話しているときに、その場の流れで、ふと言葉になるものです。話したことが残っていれば、その一言を取りこぼさずにすみます。
          </p>
          <DrawnOut />
          <p className={`pt-4 ${BODY_TEXT}`}>
            そうなると、いちばん大事になっていくのは、だれと、どんな会話をするかではないでしょうか。
          </p>
          <div className="space-y-[0.3em] py-4 text-blue-500 text-[21px] sm:text-[26px] md:text-[34px] leading-[1.6] japanese-text [word-break:auto-phrase]" style={{ fontWeight: 900 }}>
            <p><Phrases text="気のいい仲間と、いい会話をする。" fallback /></p>
            <p>それがいちばん、<span className="inline-block">何かを生み出すようになる。</span></p>
          </div>
          <p className={BODY_TEXT}>
            仕事のために会話をするのではなく、いい会話をしていたら、価値や次の仕事が生まれていた。話したことが残り、AIがその先を進めてくれるなら、そういう順番に変わっていくはずです。
          </p>
          <GrowingTalk />
          <p className={`pt-4 ${BODY_TEXT}`}>
            だれと、どう話すかが大事になるほど、人は、目の前の人をもっと大事にするようになる。声を貯めてきた先に見たいのは、そういう景色です。
          </p>
        </StorySection>

        <section aria-labelledby="related" className="max-w-7xl mx-auto px-6 mt-16 md:mt-20">
          <h2 id="related" className="japanese-text text-[21px] md:text-[26px] leading-[1.5] text-blue-600">記録を仕事に生かしている例</h2>
          <ul className="mt-6 max-w-5xl border-t border-blue-500/25">
            {RELATED.map((item) => (
              <RelatedRow key={item.href} {...item} />
            ))}
          </ul>
        </section>

        <RelatedKangae actId="voice" />

        <AiMore current={PATH} />

        <ContactCta label="記録とAIの活用について相談する" about="voice" next={null} />
      </main>
      <Footer />
    </>
  )
}
