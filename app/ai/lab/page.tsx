import type { Metadata } from "next"
import { AiMore } from "@/components/ai-pages"
import { BSideMore } from "@/components/b-side"
import KanbanDiagram from "@/components/botsu-diagram"
import ContactCta from "@/components/contact-cta"
import ExternalLink from "@/components/external-link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import LabDiagram from "@/components/lab-diagrams"
import { AiTabs } from "@/components/section-tabs"
import { NOTE_TEXT, Points, Shot, StoryIndex, Sub } from "@/components/story-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { AI_PAGES, COMPANY } from "@/lib/site"
import { breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/ai/lab/"
const NAME = "勝手に開発シリーズ"
const PARENTS = AI_PAGES.filter((page) => page.path === "/ai/")
const TITLE = `${COMPANY.name}の${NAME}｜家庭のAI、AIどうしの連携、ワークショップの実験`
const DESCRIPTION = `頼まれていないのに、気になってつくっているAIの実験の記録です。リビングに置くAI、夫婦それぞれのAIの連携、ワークショップで残らなかった声を拾う道具、AIどうしの分担、AIに仕事を配るためにつくって3週間でやめたカンバン。${COMPANY.name}が、動いたものと構想を分けて、仕組みの図と一緒に紹介します。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// 動いたものと、まだつくっていないものを必ず分けて書く（state は、その時点で本当にできている所まで）。
// 頭の目次と、それぞれの節の頭の 1 行（時期と、いまの状態）が、この一覧を使う。
const STORIES = [
  { id: "living", name: "リビングに、家族みんなのAIを置く", state: "試作が動いた", since: "2026年11月〜" },
  { id: "muse", name: "夫婦それぞれのAIに、用事を取り次がせる", state: "片側で実験中", since: "2026年12月〜" },
  { id: "workshop", name: "ワークショップで、残らなかった声を拾う", state: "デモが動いている", since: "2026年12月〜" },
  { id: "team", name: "仕事を、AIどうしで分ける", state: "毎日使っている", since: "2026年7月〜" },
  { id: "kanban", name: "みんなのAIに仕事を配る、カンバン", state: "3週間でやめた", since: "2026年10月" },
] as const

// 節の頭に置く 1 行。その話の時期と、いまの状態。
function StateLine({ id }: { id: (typeof STORIES)[number]["id"] }) {
  const story = STORIES.find((item) => item.id === id)
  return story ? (
    <p className="japanese-text text-[14px] md:text-[15px] text-slate-600">
      {story.since}
      <span className="ml-4 text-blue-700">{story.state}</span>
    </p>
  ) : null
}

const LIVING_FOUND = [
  { head: "合図の音", text: "小さいと、聞いてもらえたのかわからず不安になります。すぐ気づけて、うるさくない音を探しています。" },
  { head: "声の届き方", text: "離れると、呼びかけが届きにくくなります。マイクの聞き方を変えて、置き場所ごとに確かめられるようにしました。" },
  { head: "答えの声", text: "読み上げがたどたどしいと、会話をしている気分になりません。ここはまだ、うまくいっていません。" },
]

const MUSE_RULES = [
  { head: "自分の持ち主の側に立つ", text: "相手のAIから届くのは、命令ではなく依頼です。引き受けるかどうかは、持ち主が決めます。" },
  { head: "決めるのは人", text: "お金、予定の確定、ほかの人への連絡、削除は、AIだけで進めません。" },
  { head: "出すと決めたことだけを伝える", text: "相手が持っている情報を、本人に無断で聞き出しません。" },
  { head: "出したものは、本人に見える", text: "自分の側から何が伝わったかを、本人がいつでも確かめられます。" },
  { head: "いつでも止められる", text: "どちらからでも止められ、受けたくない用事は断れます。" },
]

const WORKSHOP_RULES = [
  { head: "人に点数を付けない", text: "だれがどれだけ話したかを、比べたり評価したりする道具にはしません。" },
  { head: "録らない、を選べる", text: "テーブルの上で「残す」と「録らない」を選べるようにします。" },
  { head: "意味を決めるのは参加者", text: "拾った声を成果に足すか、見送るか、消すかは、話した本人たちが選びます。" },
]

// id は、ほかのページ（AIで試したことの年表など）から、その項目へ # で移るための名前。
// 行き先（href）は、その話が実際に書いてある場所にだけ付ける。
const MORE = [
  { id: "mizube", head: "ミズベクエスト", text: "Apple Watchで水辺の水温を測り、その日の様子と一緒に残す探検アプリ。川に持って行って試しています。", href: "/projects/mizube-quest/" },
  { id: "voice", head: "声の記録", text: "代表の加藤が日々の会話を録音して貯め、自分の使うAIから読めるようにした仕組みです。毎日使っています。", href: "/ai/voice/" },
  { id: "glass", head: "スマートグラスのサイ坊", text: "眼鏡に向かって話すと、サイ坊の返事がレンズに文字で出ます。2026年6月に、はじめて会話ができました。" },
  { id: "shinbun", head: "スタジオサイタマシンブン", text: "AIと進めた仕事の会話から、サイ坊が記事の下書きをつくる社内の新聞です。その仕事をした本人が読んで、OKしたものだけが載ります。" },
  { id: "body", head: "サイ坊の体", text: "手のひらサイズのロボット「スタックチャン」に、サイ坊の顔と声を入れました。話しかけると、サイ坊が答えます。", href: "/ai/saibo/#m7" },
]

// やめたもの、止まっているもの（やめた理由や止まった理由は、記録に残っているものだけを書く）。
const STOPPED = [
  { id: "saikyo", head: "AIが書く連載「今週の最強」", text: "2025年4月。AIに記事を書いてもらい、noteに載せる連載でした。残っている記録は2本まで。記事も、いまは読めません。" },
  { id: "uranai", head: "古今東西の占いを集めたアプリ", text: "2025年11月。古今東西の占いを集める案を考えました。同じ頃、日々の会話を録りためた記録から「いつもの自分とのずれ」を教えてもらうのも、新しい占いではないかと考えていました。どちらも構想のままで、つくっていません。" },
  { id: "watch", head: "腕時計のサイ坊", text: "2026年9月。腕時計に話しかけると、サイ坊が答えるアプリの試作です。パソコン上の仮の時計の画面で動かした所までで、実際の腕時計ではまだ試していません。" },
]

const DEMO = "https://giron-live.vercel.app/"

const INDEX = [
  ...STORIES,
  { id: "stopped", name: "やめたもの、止まっているもの", since: `${STOPPED.length}件` },
  { id: "more", name: "ほかにも、つくっているもの", since: `${MORE.length}件` },
]

export default function LabPage() {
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
          <SubpageHeader eyebrow="LAB" title={`${COMPANY.name}の${NAME}`} current={NAME} parents={PARENTS} tabs={<AiTabs current={PATH} />} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              頼まれていないのに、気になってつくっているものがあります。リビングに、話しかけられるAIを置いてみる。夫婦それぞれのAIに、伝言を取り次がせてみる。仕事になる前の実験と、社内で使いはじめた仕組み、やってみてやめたものの記録です。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>動いたものと、まだ構想のものを分けて書いています。図の点線は、まだ動いていない所です。</p>
            <StoryIndex items={INDEX} />
          </div>
        </div>

        <StorySection id="living" no="01" head="リビングに、家族みんなのAIを置く">
          <StateLine id="living" />
          <p className={BODY_TEXT}>
            スマートフォンを取り出さなくても、近づいて話しかければ答えてくれる。そんなAIがリビングにいたら、家の中はどう変わるのか。それを確かめたくて、2026年11月に調べはじめ、12月にiPadで動く試作をつくりました。
          </p>
          <p className={BODY_TEXT}>
            「Hey Muse」と呼ぶと、iPadが合図の音を鳴らします。続けて話した言葉は、Meta社のAI「Muse」に録音のまま届き、返ってきた答えをiPadが声で読み上げます。
          </p>
          <LabDiagram name="living" />
          <Shot className="max-w-xl pt-4" src="/images/lab/living-room-ai.webp" alt="リビングに置いたiPadの画面。左に時計と日付、右に「答えを読んでいます」と、天気の答えの文字" caption="開発中の画面。天気の答えは、表示を確かめるための例です。" width={700} height={286} />
          <Sub>使ってみて、わかったこと</Sub>
          <Points items={LIVING_FOUND} />
          <p className={NOTE_TEXT}>
            土台には、有志が公開しているアプリ「Pal Again」と、Museの機器向けに公開されている開発キットを使っています。
          </p>
        </StorySection>

        <StorySection id="muse" no="02" head="夫婦それぞれのAIに、用事を取り次がせる">
          <StateLine id="muse" />
          <p className={BODY_TEXT}>
            いまのAIは、使う人ごとに別々です。けれど、夫婦の用事は二人のあいだにあります。日程を合わせる、伝言する、買い物を分ける。それぞれの予定を知っているAIどうしが、先に話を進めておけないか。そう考えて始めた実験です。
          </p>
          <p className={BODY_TEXT}>
            いまは、片側だけで土台を試した段階です。相手の役は別のAIが務め、手紙を置いてから返事が届くまで、およそ80秒でした。二人で使うのは、これからです。
          </p>
          <p className={BODY_TEXT}>
            やり方は、置き手紙に似ています。それぞれが自分のフォルダを一つ持ち、書くのは自分のフォルダだけ。相手のフォルダは読むだけです。手紙を置いたら、合図になる「ベル」という小さなファイルを書き換えます。相手のAIは、その合図に気づいて、手紙を読みに行きます。
          </p>
          <LabDiagram name="muse" />
          <Sub>はじめに決めた、5つの決まり</Sub>
          <Points items={MUSE_RULES} />
        </StorySection>

        <StorySection id="workshop" no="03" head="ワークショップで、残らなかった声を拾う">
          <StateLine id="workshop" />
          <p className={BODY_TEXT}>
            ワークショップが終わると、付箋と模造紙が残ります。けれど、途中の盛り上がりや言いよどみは消えてしまいます。消えていくやり取りに、本音が出ているのではないか。そこから考えはじめた道具です。
          </p>
          <p className={BODY_TEXT}>
            机の真ん中に置いたマイクと、会場を見渡すカメラで、声と様子を録る。盛り上がった所と、話が止まった所の両方を手がかりに、話されたのに書き残されなかった声を拾い、会の終わりに参加者へ返す。この録る仕組みは、まだ設計の段階です。
          </p>
          <LabDiagram name="workshop" />
          <Sub>先に、見る画面を動くデモにしました</Sub>
          <p className={BODY_TEXT}>
            名前は「議論ライブ」。進行役が、4つのテーブルの話を同時に見渡すための画面です。別々のテーブルで似た話が出たら線でつながり、その瞬間まで巻き戻せます。
          </p>
          <p className={BODY_TEXT}>
            会が終わった後は、記録にたずねられます。最終案は、どの発言から生まれたのか。付箋に書かれなかった意見は何か。その場では流れてしまった一言が、後の議論にどうつながったのか。
          </p>
          <p className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-1">
            <ExternalLink href={DEMO} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-blue-600 px-6 py-2 text-[16px] japanese-text text-blue-700 transition-colors hover:bg-blue-600 hover:text-white">「議論ライブ」のデモを開く</ExternalLink>
            <ExternalLink href={`${DEMO}#view=echo`} className="inline-flex min-h-[44px] items-center text-[15px] md:text-[16px] japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700">見過ごされた一言をたどる（デモ）</ExternalLink>
          </p>
          <Shot src="/images/lab/workshop-room.webp" alt="議論ライブの画面。会場を上から見た絵に4つのテーブルが並び、それぞれの発言が吹き出しで出ている。右に、議論の節目が時刻の順に並ぶ" caption="4つのテーブルの話を、会場全体で見渡す画面。" width={1280} height={800} href={DEMO} />
          <div className="grid max-w-4xl grid-cols-1 gap-x-6 sm:grid-cols-2">
            <Shot src="/images/lab/workshop-flow.webp" alt="議論の流れの画面。4つのテーブルの話題が線で進み、2つのテーブルの線が「安心して挑戦」で重なる" caption="別々のテーブルの話が、重なった瞬間をたどる画面。" width={1280} height={800} href={DEMO} />
            <Shot src="/images/lab/workshop-archive.webp" alt="記録に質問する画面。「後の議論に影響した小さな一言は？」などの質問が、図のついたカードで並ぶ" caption="会が終わった後に、記録へ質問する画面。" width={1280} height={800} href={DEMO} />
          </div>
          <p className={NOTE_TEXT}>
            デモの題材は、大学の時間割を考える架空のワークショップです。人物も発言も画面の数字も、すべてつくりものです。このデモでは、マイクやカメラは使いません。
          </p>
          <Sub>道具にするときの決まり</Sub>
          <Points items={WORKSHOP_RULES} />
        </StorySection>

        <StorySection id="team" no="04" head="仕事を、AIどうしで分ける">
          <StateLine id="team" />
          <p className={BODY_TEXT}>
            スタジオサイタマでは、考えるAI、つくるAI、確かめるAIを分けています。人の仕事と同じで、つくった本人が見直しても、思い込みには気づきにくいからです。つくったAIには、自分の仕事に合格を出させません。
          </p>
          <LabDiagram name="team" />
          <p className={`pt-4 ${BODY_TEXT}`}>
            AIには、使える量の上限があります。残りがわからないまま頼むと、仕事の途中で止まってしまう。そこで、それぞれのAIの残りをiPhoneのウィジェットで見られる「AIメーター」もつくりました。
          </p>
        </StorySection>

        <StorySection id="kanban" no="05" head="みんなのAIに仕事を配る、カンバン">
          <StateLine id="kanban" />
          <p className={BODY_TEXT}>
            頼みたい仕事をカードに書いて、みんなのカンバンに貼っておく。すると、手の空いているメンバーのAIがカードを取っていき、終わったら結果を貼って返す。AIを使える枠の余りを、みんなで分け合うための仕組みでした。
          </p>
          <p className={BODY_TEXT}>
            動きはしました。チャットで頼んだ仕事が、カードになり、AIに渡り、プログラムの修正案になって返ってくる。10月の終わりには、途中で人が触らずに、約10分で一周しました。
          </p>
          <KanbanDiagram />
          <Sub>それでも、やめた理由</Sub>
          <Points
            items={[
              { head: "貼らなくても、始まっていた", text: "実際の仕事は、チャットで自社のAIエージェント「サイ坊」に頼めば始まっていました。カードに書く分だけ、遠回りでした。" },
              { head: "見る場所が増えた", text: "仕事の記録は、もともとGitHubに残ります。カンバンにも置くと、同じ記録が2か所に分かれました。" },
              { head: "渡す仕組みが止まった", text: "カードをAIに渡すプログラムが、ログインの更新につまずいて、2回止まりました。" },
            ]}
          />
          <p className={`pt-2 ${BODY_TEXT}`}>
            「カンバンに貼って」と頼まれたサイ坊が、別の場所に書き込んで「貼れた」と答えた日もありました。仕事を配る仕組みを足したら、仕事のほうが複雑になった。3週間でわかったのは、それでした。
          </p>
        </StorySection>

        <StorySection id="stopped" no="06" head="やめたもの、止まっているもの">
          <Points items={STOPPED} />
          <p className={NOTE_TEXT}>
            続いているものも合わせた年の順の一覧は、<a href="/ai/trials/" className="text-blue-600 underline underline-offset-4 hover:text-blue-700">AIで試したこと</a>にあります。AI以外の没企画は、<a href="/projects/botsu/" className="text-blue-600 underline underline-offset-4 hover:text-blue-700">没企画シリーズ</a>にあります。
          </p>
        </StorySection>

        <StorySection id="more" no="07" head="ほかにも、つくっているもの">
          <Points items={MORE} />
        </StorySection>

        {/* 勝手に開発シリーズは、埼玉のAIのページで、B面にも並ぶ。終わりには、埼玉のAIのほかのページを先に、B面を後に置く。 */}
        <AiMore current={PATH} />
        <BSideMore current={PATH} />

        <ContactCta lead="「うちでも試してみたい」「一緒につくりたい」という声を、お待ちしています。" label="実験について話す" about="lab" next={null} />
      </main>
      <Footer />
    </>
  )
}
