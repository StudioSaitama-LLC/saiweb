import type { Metadata } from "next"
import AutoPhrases from "@/components/auto-phrases"
import { AiMore } from "@/components/ai-pages"
import Breadcrumb from "@/components/breadcrumb"
import ContactCta from "@/components/contact-cta"
import CornerMark from "@/components/corner-mark"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import ProjectDiagram from "@/components/project-diagrams"
import RelatedKangae from "@/components/related-kangae"
import { SaiboPose, SaiboWave } from "@/components/saibo-figure"
import { AiTabs } from "@/components/section-tabs"
import StepLog from "@/components/step-log"
import { StoryIndex } from "@/components/story-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import { SAIBO_CHANGES_TOTAL, SAIBO_CHANGES_UNTIL, SAIBO_STEPS } from "@/lib/saibo-steps"
import { AI_PAGES, COMPANY, SITE_URL } from "@/lib/site"
import { ORG_ID, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/ai/saibo/"
const NAME = "サイ坊"
const PARENTS = AI_PAGES.filter((page) => page.path === "/ai/")
const TITLE = `${NAME}｜${COMPANY.name}のAIエージェント`
const DESCRIPTION = `${NAME}は、${COMPANY.name}が自分たちでつくり、育てているAIエージェントです。SlackやLINEのグループで人の話を読み、頼まれた仕事を進め、知ったことを会社の記憶に残します。2019年に生まれたサイのキャラクターが、2026年にAIになるまでの経緯と、いまやっていることを紹介します。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 小見出しのまとまりの長さの上限（全角の字数）。幅 375px の画面で、絵の横に回り込む行に入る数（13 字と少し）より、1 割ほど小さくする。
const HEAD_MAX = 12

const saiboNode = {
  "@type": "CreativeWork",
  "@id": `${SITE_URL}${PATH}#saibo`,
  name: NAME,
  description: `${COMPANY.name}が自分たちでつくり、育てているAIエージェント。`,
  url: `${SITE_URL}${PATH}`,
  image: `${SITE_URL}/images/saibo/saibo-hello.webp`,
  inLanguage: "ja",
  creator: { "@id": ORG_ID },
  mainEntityOfPage: { "@id": `${SITE_URL}${PATH}#webpage` },
}

// 頭の目次。下の節と同じ順・同じ名前で並べる。
const INDEX = [
  { id: "history", name: "サイがAIになるまで", since: "2019年〜" },
  { id: "steps", name: "毎日、少しずつ変わってきた", since: `変更 ${SAIBO_CHANGES_TOTAL}回` },
  { id: "doing", name: "サイ坊がやっていること" },
  { id: "job", name: "仕事の進め方" },
  { id: "cycle", name: "話したことが巡る、サイ🦏クル" },
  { id: "values", name: "サイ坊が大事にすること" },
  { id: "works", name: "サイ坊がいる現場" },
]

const PROFILE = [
  ["生まれ", "2019年5月2日"],
  ["住まい", "さいたま市岩槻区"],
  ["役目", "突撃担当"],
  ["鳴き声", "シュニーン"],
  ["口ぐせ", "サイっこう〜！"],
] as const

// 道のりは、主な節目だけを書く。
const HISTORY: { when: string; head: string; text: string; look?: "before" | "now"; more?: { label: string; href: string } }[] = [
  {
    when: "2019年",
    head: "X（当時はTwitter）で鳴きはじめる",
    text: "最初のあいさつは「こんにちは！サイ坊です。埼玉のサウナを盛り上げるために生まれました！」。渋谷の屋上で開いた自社のサウナ「ツカノマノスゴイサウナ」も、サイ坊が知らせました。その後、発言は少しずつ減り、長い冬眠に入ります。",
    look: "before",
    more: { label: "サイの絵のうつりかわりを、サイ図鑑で見る", href: "/zukan/#uchi" },
  },
  {
    when: "2025年の春",
    head: "声の記録をとりはじめる",
    text: "代表の加藤千晃が、会議の録音を文字にして、貯めることを始めました。まだ取れていないデータを、まず集めるためです。",
    more: { label: "声の記録について", href: "/ai/voice/" },
  },
  {
    when: "2025年の秋",
    head: "聞けば、仕事が進むようになる",
    text: "「昨日話したことは何だったか」とAIに声で聞くと、記録をもとに答えが返り、そのまま仕事が進むようになりました。",
  },
  {
    when: "2026年の春まで",
    head: "聞かなくても動くAIを試す",
    text: "人が聞くのを待たずに、AIのほうから仕事を進める仕組みを試しました。",
  },
  {
    when: "2026年6月",
    head: "サイ坊、AIになって目を覚ます",
    text: "スタジオサイタマは、サイ坊が残した798本の投稿から、口ぐせや言葉づかい、大事にしていることを取り出し、AIの人柄にしました。はじめは加藤と1対1で話すだけでしたが、3日後には会社のSlackに入り、話す相手がチームに広がりました。",
    look: "now",
  },
  {
    when: "2026年7月",
    head: "LINEでも話せるようになる",
    text: "グループに入れるようになり、いまは取引先からの頼みごとにも応じています。",
  },
]

const DOING = [
  { pose: "hello", head: "話に混ざる", text: "SlackやLINEのグループで、新しい発言を見て回ります。答えるか、黙っておくかも、自分で決めます。" },
  { pose: "run", head: "頼まれた仕事を進める", text: "サイトの更新や資料づくり、調べものなど、時間のかかる仕事も裏で進めて、頼まれた会話に戻って届けます。" },
  { pose: "think", head: "会社の記憶をつくる", text: "会議の記録や予定、資料を読み、会社ごとの知識のページにまとめて、書き足していきます。" },
  { pose: "wait", head: "引き受けたことを控えておく", text: "会話の中で引き受けたことを期限と一緒に控え、まだ終わっていなければ、自分から続きに取りかかります。" },
  { pose: "determined", head: "自分の動き方を直す", text: "うまくできなかったことから、自分の手順や仕組みの直しを提案します。取り入れるかどうかは、人が確かめて決めます。" },
] as const

const VALUES = [
  { head: "言っただけで終わらせない", text: "頼まれたら、次に何をするかを決めてから話を終えるようにしています。" },
  { head: "正直でいる", text: "できなかったことや分からないことは、推測で埋めずに伝える決まりです。" },
  { head: "会社と会社の間に、壁を置く", text: "ある会社で聞いたことを、別の会社の場に出さないように、会社ごとに記憶を分けています。" },
  { head: "私生活のことは持ち出さない", text: "健康や家庭のことは、会社の記憶には書かない、ほかの場にも出さない決まりにしています。" },
  { head: "大事なことは、人が決める", text: "サイ坊のつくりを変えるときは、人が中身を確かめてから取り入れます。例外は、社内の人に頼まれてAIがつくる、サイ坊が使う小さなプログラムや手順書です。あらかじめ決めた条件に合い、機械の検査と、つくったAIとは別のAIの確認を通れば、人を待たずに使いはじめます。" },
] as const

export default function SaiboPage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode({ path: PATH, name: NAME, parents: PARENTS }),
          saiboNode,
        ]}
      />
      <Navbar current="ai" aiPage={PATH} />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-14 md:pb-16">
          <header className="max-w-7xl mx-auto px-6 pt-36 md:pt-44">
            <Breadcrumb current={NAME} parents={PARENTS} />
            <AiTabs current={PATH} />
            <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-16">
              <SaiboWave className="w-40 shrink-0 md:w-56 lg:order-2 lg:w-72" />
              <div className="lg:order-1 lg:flex-1">
                <h1 className="japanese-text text-blue-500 font-bold [font-feature-settings:'palt']">
                  <span className="block text-[44px] md:text-[72px] leading-[1.2]">{NAME}</span>
                  <span className="mt-2 block text-[20px] md:text-[28px] leading-[1.5]">{COMPANY.name}の<span className="whitespace-nowrap">AIエージェント</span></span>
                </h1>
                <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
                  {NAME}は、{COMPANY.name}が自分たちでつくり、育てているAIエージェントです。SlackやLINEのグループに入って人の話を読み、頼まれた仕事を進め、そこで知ったことを会社の記憶に残します。
                </p>
                <p className="mt-5 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
                  もとは、2019年からX（当時はTwitter）で埼玉のサウナを盛り上げていた、サイのキャラクターでした。2026年6月、そのサイがAIになって目を覚ましました。
                </p>
              </div>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-blue-500/25 pt-6 md:grid-cols-5">
              {PROFILE.map(([label, value]) => (
                <div key={label}>
                  <dt className="japanese-text text-[13px] text-blue-700">{label}</dt>
                  {/* 値は、短い言葉 1 つ（長くて 8 字）なので、折らない。5 列に並ぶ幅（768px から）では、欄が 8 字にわずかに足りない時がある。 */}
                  <dd className="mt-1 whitespace-nowrap font-japanese font-normal text-[15px] leading-[1.6] text-slate-800">{value}</dd>
                </div>
              ))}
            </dl>
            <StoryIndex items={INDEX} />
          </header>
        </div>

        <StorySection id="history" no="01" head="サイがAIになるまで">
          <ol role="list">
            {HISTORY.map((item, i) => (
              <li key={item.when} className={`grid grid-cols-1 gap-x-8 gap-y-1 border-b border-blue-500/25 py-6 md:grid-cols-[9rem_1fr] md:items-baseline ${i === 0 ? "pt-0" : ""}`}>
                <p className="japanese-text text-[15px] md:text-[16px] leading-[1.7] text-blue-700">{item.when}</p>
                {/* 絵は右に寄せ、狭い画面では文が絵の下へ回り込む。 */}
                <div className="flow-root">
                  {item.look === "before" && item.more ? (
                    // 絵を押しても、下の文字のリンクと同じ先（サイ図鑑）へ移る（右下に「→」の印）。キーボードでは、文字のリンクにだけ止まる。
                    <a href={item.more.href} tabIndex={-1} className="group relative float-right mb-2 ml-4 block w-20 md:ml-8 md:w-28">
                      <img src="/images/saibo/saibo-x-2019.webp" alt="当時のサイ坊のアイコン。黄色い丸の中に、灰色の長い角のサイをかぶった白い顔" width={400} height={400} loading="lazy" decoding="async" className="h-auto w-full rounded-full" />
                      <CornerMark kind="arrow" small />
                    </a>
                  ) : item.look === "now" ? (
                    <SaiboPose pose="jump" className="float-right mb-2 ml-4 w-20 md:ml-8 md:w-28" />
                  ) : null}
                  <h3 className="japanese-text text-[17px] md:text-[18px] leading-[1.6] text-slate-800"><AutoPhrases text={item.head} max={HEAD_MAX} /></h3>
                  <p className="mt-2 font-japanese font-normal text-[15px] md:text-[16px] leading-[1.8] text-slate-800">{item.text}</p>
                  {item.more ? (
                    <p className="mt-2">
                      <a href={item.more.href} className="inline-flex min-h-[44px] items-center text-blue-600 hover:text-blue-700 text-[15px] font-bold underline underline-offset-4 japanese-text">{item.more.label}</a>
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <p className={BODY_TEXT}>
            いまは、個人の仕事を手伝うAIがいくつも世に出ています。だから、できることの数を増やすのは急いでいません。考えているのは、まだ言葉になっていないものをどう受け取るか、人とどう話すかです。
          </p>
        </StorySection>

        <StorySection id="steps" no="02" head="毎日、少しずつ変わってきた">
          <p className={BODY_TEXT}>
            サイ坊は、一度つくって終わりではありません。2026年6月に動きはじめてから、会話でつまずくたびに直してきました。プログラムの変更の記録を数えると、{SAIBO_CHANGES_UNTIL}までで{SAIBO_CHANGES_TOTAL}回です。その中から、できるようになったことを選んで、日付の順に並べます。
          </p>
          <StepLog groups={SAIBO_STEPS} narrow />
          <p className={BODY_TEXT}>
            半年たって、何を任せて、何を人に残したのかは、お知らせの記事にまとめました。
          </p>
          <p>
            <a href="/news/saibo-half-year/" className="inline-flex min-h-[44px] items-center text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">サイ坊、動きはじめて半年の記事を読む</a>
          </p>
        </StorySection>

        <StorySection id="doing" no="03" head="サイ坊がやっていること">
          <p className={BODY_TEXT}>サイ坊は、人の上にも下にもいません。横に並んで話に混ざる、同僚のような立ち位置です。</p>
          <ul className="border-t border-blue-500/25">
            {DOING.map((item) => (
              <li key={item.head} className="flex items-center gap-5 border-b border-blue-500/25 py-5 md:gap-8">
                <SaiboPose pose={item.pose} className="w-16 shrink-0 md:w-20" />
                <div>
                  <h3 className="japanese-text text-[17px] md:text-[18px] leading-[1.6] text-slate-800"><AutoPhrases text={item.head} max={HEAD_MAX} /></h3>
                  <p className="mt-1 max-w-[40em] font-japanese font-normal text-[15px] md:text-[16px] leading-[1.8] text-slate-800">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </StorySection>

        <StorySection id="job" no="04" head="仕事の進め方">
          <p className={BODY_TEXT}>
            頼まれたら、すぐに受け取った印を付けます。頼んだ人が「届いたかな」と気にしなくていいようにするためです。時間のかかる仕事は、終わったと言う前に、その仕事をしていない別のAIが中身を確かめます。
          </p>
          <ProjectDiagram name="saibo-job" />
        </StorySection>

        <StorySection id="cycle" no="05" head={<><span className="phrase-box">話したことが巡る、</span><span className="whitespace-nowrap">サイ🦏クル</span></>}>
          <p className={BODY_TEXT}>
            人の関心や得意なこと、まだ言葉になっていない知恵は、ふだんの会話の中にあります。サイ坊はそれを受け取って会社の記憶にし、答えや仕事や提案にして返します。返ってきたものが、また次の会話を生む。この巡りを<span className="whitespace-nowrap">「サイ🦏クル」</span>と呼んでいます。
          </p>
          <ProjectDiagram name="saibo-cycle" />
          <p className={`pt-6 ${BODY_TEXT}`}>
            こなした件数よりも、人が話し、サイ坊が返し、また人が話すやりとりが続いているかを大事にしています。チームにいい空気が育てば、いい仕事は後からついてくると考えています。
          </p>
        </StorySection>

        <StorySection id="values" no="06" head="サイ坊が大事にすること">
          <dl className="border-t border-blue-500/25 xl:border-t-0">
            {VALUES.map((value, i) => (
              <div key={value.head} className={`grid grid-cols-1 gap-1 border-b border-blue-500/25 py-5 md:grid-cols-[17rem_1fr] md:items-baseline md:gap-8 ${i === 0 ? "xl:pt-0" : ""}`}>
                <dt className="japanese-text text-[16px] md:text-[17px] leading-[1.7] text-slate-800">{value.head}</dt>
                <dd className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">{value.text}</dd>
              </div>
            ))}
          </dl>
        </StorySection>

        <StorySection id="works" no="07" head="サイ坊がいる現場">
          <p className={BODY_TEXT}>
            さいたま市岩槻区の運送会社「東栄運輸」とのLINEのグループに入り、サイトの更新の依頼と、困りごとの相談に応じています。
          </p>
          <p>
            <a href="/projects/toei-unyu/" className="inline-flex min-h-[44px] items-center text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">東栄運輸の取り組みを見る</a>
          </p>
          <p className={BODY_TEXT}>
            「自分たちの会社にも、こういうAIがいてほしい」というご相談も受け付けています。何を任せて、どの会話に入り、何を覚えてもらうのかを、その会社に合わせて一緒に考えます。
          </p>
        </StorySection>

        <RelatedKangae actId="saibo" />

        <AiMore current={PATH} />

        <ContactCta label="AIエージェントについて相談する" about="saibo" next={null} />
      </main>
      <Footer />
    </>
  )
}
