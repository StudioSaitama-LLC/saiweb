import type { ReactNode } from "react"
import { GoodsBoard, MalayPost, SmokeTimeline, SpreadBoard, YouthPoster } from "@/components/botsu-visuals"
import { OutLinks, Shot } from "@/components/story-parts"
import { BODY_TEXT } from "@/components/story-section"

const release = (no: number) => `https://prtimes.jp/main/html/rd/p/${String(no).padStart(9, "0")}.000056466.html`

// 没企画シリーズの中身。1 件ずつ、いつ・どこまでやったか・いまはどうか、を書く。
// やめた理由は、記録に残っているものだけを書く（推測で埋めない）。
// state は、その企画が実際に届いた所（公開した／案のまま／企画書まで、など）。
type Story = { id: string; name: string; state: string; since: string; body: ReactNode }
type Small = { head: string; since: string; text: string }

const Y2020: Story[] = [
  {
    id: "iine-sai",
    name: "イイねを押すと増えるサイ",
    state: "公開した",
    since: "2020年4月",
    body: (
      <>
        <p className={BODY_TEXT}>
          Instagramの投稿に「いいね」を押すと、その数だけ、次の日の絵の中でサイが増える。それだけの企画です。初日は、草原に1匹。翌日には47匹になりました。
        </p>
        <div className="grid max-w-3xl grid-cols-2 gap-x-4 pt-2 sm:gap-x-6">
          <Shot className="" src="/images/botsu/iine-sai-day1.webp" alt="緑の草原に、灰色のサイが1匹だけ立つ絵。「2020年4月9日」「地球上のサイの数 1匹」「前日比 0匹」と書かれている" caption="初日。「地球上のサイの数」は1匹。" width={800} height={1000} />
          <Shot className="" src="/images/botsu/iine-sai-day2.webp" alt="同じ草原が、大小のサイで埋まった絵。「2020年4月10日」「サイの数 47匹」「前日比 46匹増」と書かれている" caption="2日目。47匹に増えた。" width={800} height={1000} />
        </div>
        <p className={BODY_TEXT}>
          始めたきっかけは、2018年に、キタシロサイの最後のオスが死んだことでした。サイを会社のキャラクターにしているのに、本物のサイは減っていく。まずは画面の中で増やして、そのことを知ってもらおうとしました。
        </p>
        <p className={BODY_TEXT}>いまは、続けていません。いつやめたのかは、記録に残っていませんでした。</p>
        <OutLinks links={[{ label: "当時のプレスリリース（2020年4月10日）", href: release(1) }, { label: "サイの絵を、落書き帳で見る", href: "/rakugaki/#rhino" }]} />
      </>
    ),
  },  {
    id: "telework",
    name: "テレワークかとちゃん",
    state: "公開した",
    since: "2020年5月",
    body: (
      <>
        <p className={BODY_TEXT}>
          埼玉県内の会社なら、テレワークのどんな質問でも、電話一本で、無料で聞ける。電話に出るのは「かとちゃん」、代表の加藤です。社内の詳しい人に、内線で聞くくらいの気軽さを目指しました。
        </p>
        <div className="grid max-w-3xl grid-cols-1 items-start gap-x-8 gap-y-6 pt-2 sm:grid-cols-[1.5fr_1fr]">
          <Shot className="" src="/images/botsu/telework-illust.webp" alt="2段のイラスト。上の「いままでの貴社」では、社長が電話で「営業！」「経理！」「総務！」と呼び、社員が「ハイッ」と答える。下の「今日からの貴社」では、社長が「テレワーク！」と呼び、電話を持ったかとちゃんが「はい〜」と答える" caption="説明のイラスト。下の段の右下で「はい〜」と答えているのが、かとちゃん。" width={900} height={1270} />
          <Shot className="max-w-[300px]" src="/images/botsu/telework-qa.webp" alt="利用シーンの例。「テレワークって結局何を指しているの？」「ツールごとの違いがわからない」「導入を0からサポートして欲しい」など、6つの質問が並ぶ" caption="相談の例。" width={355} height={630} />
        </div>
        <p className={BODY_TEXT}>
          公開した5月14日は、会社の1周年で、加藤の誕生日でもありました。発表文には「本気でやっておりますので、不要不急のお電話はお控えください」と書いています。
        </p>
        <p className={BODY_TEXT}>
          いま、この窓口はありません。私たちの社内では、気軽に聞ける相手の役目を、自社のAIエージェント「サイ坊」がつとめています。
        </p>
        <OutLinks links={[{ label: "いまの相談相手、サイ坊", href: "/ai/saibo/" }]} />
      </>
    ),
  },]

const Y2021: Story[] = [
  {
    id: "sodan",
    name: "ブランディング相談所",
    state: "公開した",
    since: "2021年2月",
    body: (
      <>
        <p className={BODY_TEXT}>
          「テレワークかとちゃん」に続く、相談窓口の第二弾です。ブランディングが必要そうなのはわかるけれど、何から手をつければいいのかがわからない。そんな会社の話をオンラインで聞き、最初の一歩を決めるところまでを手伝うサービスでした。
        </p>
        <Shot className="max-w-[650px] pt-2" src="/images/botsu/branding-sodan.webp" alt="青緑と灰色の有機的な形が重なる画像。左下に「サイっこうのブランドへ サイっしょの1歩を決める。」と書かれている" caption="サイトの最初の画面。「サイっこうのブランドへ　サイっしょの1歩を決める。」" width={650} height={367} />
        <p className={BODY_TEXT}>
          合言葉は「ブランドのツノを磨く」。2つの窓口をまとめて「相談スゴイサイタマ」と呼んでいました。サイトは、いまは閉じています。
        </p>
        <OutLinks links={[{ label: "当時のプレスリリース（2021年2月28日）", href: release(5) }]} />
      </>
    ),
  },  {
    id: "seishun",
    name: "青春取り戻しカンパニー",
    state: "名乗っていた",
    since: "2021年3月",
    body: (
      <>
        <p className={BODY_TEXT}>朝の4時37分、加藤がSlackに「青春取り戻しカンパニー」とだけ書きました。15分後に、続きが届きます。青春は不合理で、到達点も見えず、苦しい。それでも、意味のない行動のすべてに満足できた。だから、取り戻す。</p>
        <YouthPoster />
        <p className={BODY_TEXT}>4月には、会社の紹介文にも入りました。「不合理、意味のないもの、目的の不在」。そこにこそ、人の喜びや熱狂がある、という文です。いまの紹介文に、この名前はありません。2025年のサイトの下絵には、「青春を、無駄から取り戻す。」という大きな字で、もう一度出てきます。</p>
        <OutLinks links={[{ label: "その下絵を、落書き帳で見る", href: "/rakugaki/#rhino" }, { label: "会社の言葉の移り変わり（会社概要）", href: "/company/#words" }]} />
      </>
    ),
  },
  {
    id: "uranai",
    name: "釣り占いアプリ",
    state: "案のまま",
    since: "2021年4月",
    body: (
      <>
        <p className={BODY_TEXT}>和竿のオンラインストアを開いた春に、どうすれば和竿が広がるかを書き出した表があります。「深める」「広げる」「下げる」の3つ。「広げる」の中に、1行だけ「釣り占いアプリ」と書いてありました。</p>
        <SpreadBoard />
        <p className={BODY_TEXT}>何を占うつもりだったのかは、書いてありません。1時間半後に「やること」としてまとめ直した時には、占いは消えていました。いちばん上に残ったのは、「和竿を握らせる」です。</p>
        <OutLinks links={[{ label: "その後の、WAZAO-IPPONの活動の記録", href: "/projects/wazao-ippon/log/" }]} />
      </>
    ),
  },
  {
    id: "sushi",
    name: "寿司屋のカウンターのような、和竿の店",
    state: "構想のまま",
    since: "2021年4月",
    body: (
      <>
        <p className={BODY_TEXT}>
          「寿司屋は、ご飯屋さんではない。食を切り口にした劇場だ」。寿司屋に行った加藤が、そんなメモを残しています。狭い店で、少ない品と向き合う。目の前で握って、手から手へ渡し、その一貫を解説する。
        </p>
        <p className={BODY_TEXT}>
          和竿も、そうやって渡せないか。職人に釣りの話を聞いてもらい、そのうえで、一本を手渡される。レビューの点数は見比べず、「出会っちゃった」と思って持って帰る。そんな店の構想です。
        </p>
        <p className={BODY_TEXT}>
          そういう店は、まだありません。商品より先に読み物を並べる、私たちの和竿ブランド「WAZAO-IPPON」のサイトは、この考えに近い所にあります。
        </p>
        <OutLinks links={[{ label: "WAZAO-IPPONの取り組み", href: "/projects/wazao-ippon/" }]} />
      </>
    ),
  },
]

const Y2022: Story[] = [
  {
    id: "malay",
    name: "マレー語で、餌木を紹介する",
    state: "投稿の下書きまで",
    since: "2022年3月",
    body: (
      <>
        <p className={BODY_TEXT}>「東南アジアで日本中古釣具を売る」。3月1日の夕方、加藤が書いた1行から始まりました。調べると、マレーシアには「イカ島」と呼ばれる沖の磯があります。日本の古い餌木（えぎ）を使い、薩摩に伝わる釣り方でイカを釣る人の動画まで見つかりました。</p>
        <p className={BODY_TEXT}>2時間後には、社内のメンバーが、餌木を紹介するSNSの投稿を、英語とマレー語で下書きしていました。</p>
        <MalayPost />
        <p className={BODY_TEXT}>この文を投稿した記録も、中古の釣具を売った記録も、見つかっていません。加藤はこの1週間後、鹿児島の枕崎へ、餌木の職人を訪ねています。</p>
        <OutLinks links={[{ label: "枕崎を訪ねた日（活動の記録、2022年）", href: "/projects/wazao-ippon/log/#y2022" }]} />
      </>
    ),
  },
  {
    id: "goods",
    name: "釣りの展示会に出す、グッズの案",
    state: "表のまま",
    since: "2022年10月",
    body: (
      <>
        <p className={BODY_TEXT}>冬の釣りの展示会に向けて、グッズの案を出し合いました。残っているのは、案と、その判定を並べた表です。</p>
        <GoodsBoard />
        <p className={BODY_TEXT}>カセットテープで、何を聞かせるつもりだったのか。ほかの案が、その後どうなったのか。この表からは分かりません。</p>
      </>
    ),
  },
]

const Y2024: Story[] = [
  {
    id: "smoke",
    name: "スモークスゴイサイタマ",
    state: "29分でおしまい",
    since: "2024年9月",
    body: (
      <>
        <p className={BODY_TEXT}>パイプ、キセル、手巻きたばこ。「煙」の文化で何かできないかと、夜中にSlackの部屋をつくりました。書き込みは、その夜の29分間だけです。</p>
        <SmokeTimeline />
        <p className={BODY_TEXT}>調べてわかったのは、この世界のまん中が「骨太過ぎる」ということでした。それきり、書き込みはありません。</p>
      </>
    ),
  },
]

// 年ごとに、主な企画（stories）と、短い一覧（small）。
export const BOTSU_YEARS: { year: string; head: string; stories: Story[]; small: Small[] }[] = [
  {
    year: "2020",
    head: "「イイね」でサイが増える企画と、電話の相談窓口",
    stories: Y2020,
    small: [],
  },
  {
    year: "2021",
    head: "和竿を広める案と、会社の相談窓口",
    stories: Y2021,
    small: [
      { head: "和竿を、クラウドファンディングで売る", since: "2021年3月", text: "会議の議題に「和竿商品について・クラファン企画について」と並んだ所までです。3年後の2024年5月にも、社内のチャットに「クラファン一緒にして再建したいな」という書き込みがあります。" },
    ],
  },
  {
    year: "2022",
    head: "海外への発信と、グッズの案",
    stories: Y2022,
    small: [
      { head: "「中の人radio」", since: "2022年のはじめ", text: "WAZAO-IPPONの中の人が話す番組と、使った感想を話す番組の案。配信した記録は、見つかっていません。" },
      { head: "「男のカッコいい釣りの服」", since: "2022年3月〜8月", text: "海外の釣りの服を調べ、資料をつくり始めた所まで。7月には「アパレル釣りは？」と、催促の書き込みが残っています。" },
    ],
  },
  {
    year: "2024",
    head: "29分で終わった、たばこの企画",
    stories: Y2024,
    small: [
      { head: "車の中から、配信する", since: "2024年7月", text: "車の中からのライブ配信や、ポッドキャストの収録、インタビューの録音。そのためにマイクを3機種比べた所までです。ポッドキャストの話は、2026年にも2度出ています。" },
    ],
  },
  {
    year: "2025",
    head: "有名になる計画",
    stories: [],
    small: [
      { head: "有名になるために、発信を始める", since: "2025年3月", text: "「有名になるためにTwitter / note / YouTubeを始めます。芸風と位置付けのアイデアをください」。社内のチャットで、そう募った所までです。" },
    ],
  },
  {
    year: "2026",
    head: "釣りのゲームと、サイを育てるゲーム",
    stories: [],
    small: [
      { head: "捕まえた魚と遊べる、釣りのゲーム", since: "2026年10月", text: "加藤が発売日に携帯ゲーム機を1台買い、「キャプチャーした魚と遊んだりミズベクエストできる釣りゲーつくります」と書きました。ゲーム機は5日後に届きました。釣りのゲームは、まだできていません。" },
      { head: "ツノを磨いて、サイを育てるゲーム", since: "2026年10月", text: "釣りのゲームの書き込みの1分後に、「サイを育てるゲームもつくります」「ツノ磨きポリッシャーズ」と続けました。こちらも、その書き込みだけで止まっています。" },
    ],
  },
]

export const BOTSU_COUNT = BOTSU_YEARS.reduce((n, y) => n + y.stories.length + y.small.length, 0)
