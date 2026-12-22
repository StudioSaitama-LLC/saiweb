import type { ReactNode } from "react"
import { BambooFlow, BoothWall, EgiPlan, GoodsBoard, MalayPost, MemberCard, SmokeTimeline, SpreadBoard, TitleWall, YouthPoster } from "@/components/botsu-visuals"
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
        <OutLinks links={[{ label: "その下絵を、落書き帳で見る", href: "/rakugaki/#old" }, { label: "会社の言葉の移り変わり（会社概要）", href: "/company/#words" }]} />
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
  },  {
    id: "take",
    name: "竹の繊維で、竿をつくる",
    state: "調べた所まで",
    since: "2021年6月〜8月",
    body: (
      <>
        <p className={BODY_TEXT}>和竿は、竹をそのまま使ってつくります。では、竹をいちど繊維までほぐして、材料からつくり直したらどうなるか。竹からとった細かい繊維（セルロースナノファイバー）で、新しい竹の竿をつくろうとしました。</p>
        <BambooFlow />
        <p className={BODY_TEXT}>社内のメンバーが、竹のプラスチックや竹の繊維の例を集め、大学の研究ともつながりました。竿をつくるところまでは、進みませんでした。</p>
      </>
    ),
  },
]

const Y2022: Story[] = [
  {
    id: "nft",
    name: "和竿の持ち主に、NFTの会員証",
    state: "案のまま",
    since: "2022年1月",
    body: (
      <>
        <p className={BODY_TEXT}>デジタルの絵やカードに「本物の1点」という印を付ける、NFTがはやっていた頃です。和竿の持ち主に、NFTの会員証を配ろう。社内のメンバーから、そんな案が出ました。</p>
        <MemberCard />
        <p className={BODY_TEXT}>3月、よその釣りのNFTの記事を読んだ加藤は、乗り気になれませんでした。会員証の話も、その先の記録がありません。</p>
      </>
    ),
  },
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
  {
    id: "booth",
    name: "サイの絵で埋めつくすブース",
    state: "案のまま",
    since: "2022年11月",
    body: (
      <>
        <p className={BODY_TEXT}>11月1日の午前2時。釣りの展示会のブースをどうするか、5人で話しながら、画像を描くAIを触り始めました。Stable Diffusionが公開されて、2か月あまりの頃です。</p>
        <BoothWall />
        <p className={BODY_TEXT}>1時間後には、案がまとまりました。壁紙もポスターも、AIの絵を印刷して埋める。そこに、和竿のロゴを貼る。モニュメントは、鮎竿を3本。</p>
        <p className={BODY_TEXT}>翌年1月のブースに立ったのは、サイの壁ではなく、花屋とつくった植物の「空想の森」でした。</p>
        <OutLinks links={[{ label: "空想の森のブース（活動の記録、2023年）", href: "/projects/wazao-ippon/log/#y2023" }]} />
      </>
    ),
  },
]

const Y2023: Story[] = [
  {
    id: "yomimono",
    name: "寝かしつけたら、俺は行く",
    state: "題だけ",
    since: "2023年8月",
    body: (
      <>
        <p className={BODY_TEXT}>WAZAO-IPPONのサイトに載せる読み物を、「探訪」「挑戦」「発表」に分けて並べた表があります。だれが書くかまで決めていました。その中から、いまのサイトには見当たらない題を並べます。</p>
        <TitleWall />
        <p className={BODY_TEXT}>家の用事を終えてから、川へ行く。お迎えの時間までに、帰ってくる。釣りの読み物なのに、題になっているのは、暮らしの時間割です。</p>
      </>
    ),
  },
  {
    id: "egi",
    name: "餌木神社と、結界を張るロープ",
    state: "企画書まで",
    since: "2023年9月",
    body: (
      <>
        <p className={BODY_TEXT}>イカ釣りの道具「餌木（えぎ）」を、自分たちの商品にするための企画書です。餌木を使う釣りは、エギングと呼ばれます。4つの段階に分かれていて、先へ進むほど、釣りから離れていきます。</p>
        <EgiPlan />
        <p className={BODY_TEXT}>参考の資料には、「祈るために、もはや竿は使わない可能性もある」とも書いてあります。</p>
        <p className={BODY_TEXT}>薩摩や石垣の餌木は、その後の釣りフェスやニューヨークの展示に並べました。神社は、まだ建っていません。</p>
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

const Y2025: Story[] = [
  {
    id: "denden",
    name: "伝々文庫",
    state: "公開した",
    since: "2025年4月",
    body: (
      <>
        <p className={BODY_TEXT}>
          昭和を生きてきた人に、人生の話を聞き、150ページの文庫本にする。社内のメンバーが編集長になって始めた、自伝づくりのサービスでした。年表に残る出来事よりも、初めて買ったラジオのつまみの感触のような、暮らしの手触りを残そうとしました。
        </p>
        <Shot className="max-w-[420px] pt-2" src="/images/botsu/dendenbunko.webp" alt="版画のような線で描いたカタツムリの下に、「伝々文庫」と書かれたロゴ" caption="しるしは、カタツムリ。" width={600} height={399} />
        <p className={BODY_TEXT}>
          公開の翌日、ドメインの設定が外れて、サイトが開けなくなりました。立て直しのやり取りは、ひと月ほど続きました。そのまま、再開していません。
        </p>
        <OutLinks links={[{ label: "当時のプレスリリース（2025年4月25日）", href: release(14) }]} />
      </>
    ),
  },]

// 年ごとに、主な企画（stories）と、短い一覧（small）。
export const BOTSU_YEARS: { year: string; head: string; stories: Story[]; small: Small[] }[] = [
  {
    year: "2020",
    head: "「イイね」でサイが増える企画と、電話の相談窓口",
    stories: Y2020,
    small: [
      { head: "歩いて出会う、道ばたの記事", since: "2020年5月", text: "いまいる場所からの距離で、近くの記事が見つかるメディア「ストリートスゴイサイタマ」。名前は20分で決まりました。試しのサイトをつくった所までです。" },
      { head: "欲しい物を設計図にして、町工場へ", since: "2020年5月", text: "「こんな物が欲しい」を設計図に起こして、つくれる町工場をまとめて探す企画「設計図の話」。資料をつくった所までです。" },
      { head: "仕事を、戦場の地図で見る", since: "2020年7月", text: "だれがどの仕事に向かっているかを、戦場の地図のように眺める道具の案です。山が仕事で、伏兵が計画外のもの。" },
      { head: "釣った魚が、水槽にやって来る", since: "2020年9月", text: "釣った魚を撮ると、同じ模様の魚が、画面の中の水槽を泳ぐ「おうちでヤマメ」。もとは、秩父のイワナを守る仕組みから考え始めた構想です。" },
    ],
  },
  {
    year: "2021",
    head: "寿司屋のような和竿の店と、釣り占いアプリ",
    stories: Y2021,
    small: [
      { head: "竿以外、全部ハイテク化する", since: "2021年1月", text: "和竿だけは昔のまま、ほかの釣り道具を全部ハイテクにする、という方針です。言葉だけが残っています。" },
      { head: "2日で止まった、アフィリエイトのサイト", since: "2021年2月", text: "紹介した商品の手数料でかせぐサイトをつくろうと、Slackに部屋を立てました。書き込みは4件。2日で止まりました。" },
      { head: "和竿を、クラウドファンディングで売る", since: "2021年3月", text: "会議の議題に「和竿商品について・クラファン企画について」と並んだ所までです。3年後の2024年5月にも、社内のチャットに「クラファン一緒にして再建したいな」という書き込みがあります。" },
      { head: "サイの受け入れ", since: "2021年3月", text: "「目先」にやることの一覧に、トレーラーサウナや渋谷のサウナと並んで、「サイの受け入れ」とあります。何をするつもりだったのかは、いまも謎です。" },
      { head: "会社の年表を、すごろくに", since: "2021年12月", text: "会社の歩みを、ひとマスずつ進むすごろくにする案。素材をつくり始めた所で止まっています。" },
    ],
  },
  {
    year: "2022",
    head: "海外向けの投稿と、AIの絵で埋めるブース",
    stories: Y2022,
    small: [
      { head: "「中の人radio」", since: "2022年のはじめ", text: "WAZAO-IPPONの中の人が話す番組と、使った感想を話す番組の案。配信した記録は、見つかっていません。" },
      { head: "「男のカッコいい釣りの服」", since: "2022年3月〜8月", text: "海外の釣りの服を調べ、資料をつくり始めた所まで。7月には「アパレル釣りは？」と、催促の書き込みが残っています。" },
    ],
  },
  {
    year: "2023",
    head: "イカ釣りの道具「餌木」の神社と、出なかった読み物",
    stories: Y2023,
    small: [
      { head: "餌木でイカを釣る人の、動画", since: "2023年7月〜8月", text: "餌木を使ってイカを釣る人を主役にした、YouTubeの企画です。撮影の初日を決めた所まで、記録があります。" },
    ],
  },
  {
    year: "2024",
    head: "たばこの部屋と、生命保険",
    stories: Y2024,
    small: [
      { head: "釣りのあと、そのまま働くツアー", since: "2024年1月", text: "釣り、サウナ、仮眠、仕事。この順番で1日を回る旅の案です。" },
      { head: "車の中から、配信する", since: "2024年7月", text: "車の中からのライブ配信や、ポッドキャストの収録、インタビューの録音。そのためにマイクを3機種比べた所までです。ポッドキャストの話は、2026年にも2度出ています。" },
      { head: "放置された竹林を、箱にする", since: "2024年8月", text: "手入れされなくなった竹林の竹で、商品を入れる箱をつくる。そう書いたメモがあります。" },
      { head: "みんなで生命保険", since: "2024年12月", text: "「みんなで生命保険やろうぜ」。この1行だけが残っています。" },
    ],
  },
  {
    year: "2025",
    head: "人生を文庫本にする案と、有名になる計画",
    stories: Y2025,
    small: [
      { head: "有名になるために、発信を始める", since: "2025年3月", text: "「有名になるためにTwitter / note / YouTubeを始めます。芸風と位置付けのアイデアをください」。社内のチャットで、そう募った所までです。" },
    ],
  },
  {
    year: "2026",
    head: "釣りのゲームと、和竿の目利き",
    stories: [],
    small: [
      { head: "和竿の目利き", since: "2026年4月", text: "和竿の写真を1枚ずつ見て、どう見立てるかを人が答えていく。その答えを集めて、目利きをデータベースにする道具です。つくり始めた所で止まっています。" },
      { head: "捕まえた魚と遊べる、釣りのゲーム", since: "2026年10月", text: "加藤が発売日に携帯ゲーム機を1台買い、「キャプチャーした魚と遊んだりミズベクエストできる釣りゲーつくります」と書きました。ゲーム機は5日後に届きました。釣りのゲームは、まだできていません。" },
      { head: "ツノを磨いて、サイを育てるゲーム", since: "2026年10月", text: "釣りのゲームの書き込みの1分後に、「サイを育てるゲームもつくります」「ツノ磨きポリッシャーズ」と続けました。こちらも、その書き込みだけで止まっています。" },
    ],
  },
]

export const BOTSU_COUNT = BOTSU_YEARS.reduce((n, y) => n + y.stories.length + y.small.length, 0)
