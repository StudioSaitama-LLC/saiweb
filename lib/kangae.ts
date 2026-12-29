// 代表・加藤千晃の「考えの記録」の正本。ページ（/company/chiaki-kato/kangae/）、取り組みのページから発言へ戻るリンク（components/related-kangae.tsx）、
// 検索向けの項目（lib/seo.ts の kangae… の関数）が、ここから読む。
// 載せるのは、本人が書いた文、代表として出してきた会社の言葉、本人が話した言葉だけ。
// ・kind "published": 会社のサイト、note、プレスリリースなどに載せた文。source に元のページを書く。
//   by は書き手。"person"＝本人の文（本人のnote、本人の言葉から組んだ「7つの考え方」）。"company"＝会社の言葉として出した文。
// ・kind "spoken": 日々の会話の録音の文字起こしから拾った発言。文字起こしと照らして、本人の発言だと確かめたものだけを載せる。
//   言いよどみと繰り返しは省いて整え、長い話は短くする。意味は変えない。scene は「打ち合わせで」のように大まかに書く。
// ・kind "written": 仲間とのチャット、社内の資料、原稿の下書きに、本人が書いた文。公開はしていなかったもの。
//   書いたままを載せる（抜いた所は（中略）、改行は全角の空白に置き換え、文の終わりの改行は詰める。明らかな打ち間違いは直す）。scene に、どこに書いた文かを書く。
// 相手の名前と発言、取引先の名前と案件、金額、個人の事情は書かない。文字起こしと、チャットや資料の写しは、このリポに置かない。
// id は通し番号で、後から変えない（外した番号は欠番のままにして、詰めない。いまの欠番: 37）。新しい発言は、いちばん大きい番号の次を使う。
// date は、分かっている細かさまで書く（"2026-06-15"、月までなら "2024-08"、年だけなら "2019"）。画面では date の順に並べる。
// theme は、その発言を載せる主題（1 つ）。alsoThemes は、ほかに関わる主題（その主題の節から、リンクで引ける）。
import { REPRESENTATIVE } from "./people"
import { projectBySlug } from "./projects"

export const KANGAE_PATH = REPRESENTATIVE.kangae.path
export const KANGAE_NAME = REPRESENTATIVE.kangae.name

// 主題。short は、節へ移る帯に出す短い名前。lead は、編集で付けた短いまとめ。
export const KANGAE_THEMES = [
  { id: "muda", name: "無駄と言われるもの", short: "無駄", lead: "経済合理性がない、意味がない、と言われるものの側に立つ。2021年の「不合理、意味のないもの、目的の不在」から、いまの「無駄と言われるものに、光を当てる」まで、同じ問いが続いている。" },
  { id: "local", name: "主流の外、ローカル、埼玉", short: "ローカル", lead: "東京で正解とされるやり方の外に、その場所ならではのやり方がある。社名に「サイタマ」と入れている理由でもある。" },
  { id: "unmeasured", name: "測れないもの、取れていないもの", short: "測れないもの", lead: "一つの数字に畳み込めないもの、まだ記録になっていないものを、どう残すか。声を録り続けているのも、この関心から。" },
  { id: "body", name: "からだ、現場、自然", short: "からだ", lead: "人は、まだデータになっていないものを感じとる感覚器。現場に出て、からだで測る。" },
  { id: "talk", name: "話すこと、場、仲間", short: "話すこと", lead: "価値は、寄り道の話や飲み会のヨタ話の中から出てくる。だから、誰とどんな話をするかが大事になる。" },
  { id: "ai", name: "AIと人", short: "AIと人", lead: "AIの使い方より、決まった処理をAIが引き受けたあと、人がどう変わるか。" },
  { id: "work", name: "働き方、生き方", short: "働き方", lead: "会社を部活と呼ぶ。稼ぐことは手段で、目的ではない。自由は、全部を自分で決めるきつい状況のこと。" },
  { id: "make", name: "つくり方、決め方", short: "つくり方", lead: "データの構造から考える。正しいと思ったら疑う。使ってもらって直す。" },
  { id: "fishing", name: "釣り、和竿、道具", short: "釣り", lead: "「なんなら釣れなくてもいい。」醍醐味は魚以外のところにある。竹の竿と、古い道具の話。" },
  { id: "ryugi", name: "小さな流儀", short: "小さな流儀", lead: "考えというほどではない、ふだんの決めごと。" },
] as const
export type KangaeThemeId = (typeof KANGAE_THEMES)[number]["id"]

// 取り組み。発言から行き来する先。group "small" は、小さな取り組み。
// projectSlug は、取り組みの個別のページ（/projects/<slug>/）から発言へ戻るリンクを出す先。自分たちから始めた取り組みにだけ書く。
export type KangaeAct = { id: string; name: string; group: "main" | "small"; href: string; period?: string; text: string; projectSlug?: string }
export const KANGAE_ACTS = [
  { id: "company", name: "会社の言葉の移り変わり", group: "main", href: "/company/#words", period: "2019年〜", text: "スタジオサイタマを言い表す言葉が、どう変わってきたかの記録。" },
  { id: "philosophy", name: "7つの考え方", group: "main", href: "/#philosophy", period: "2026年12月", text: "ふだん話している言葉から、考え方を7つにまとめたもの。" },
  { id: "wazao", name: "WAZAO-IPPON", group: "main", href: "/projects/wazao-ippon/", period: "2020年〜", projectSlug: "wazao-ippon", text: "和竿のブランド。テーマは「なんなら釣れなくてもいい。」" },
  { id: "nyc", name: "ニューヨークの展示「THE LONG WAY AROUND」", group: "main", href: "/news/wazao-ippon-new-york/", period: "2026年11月", text: "写真のプリントと、旅をともにした和竿、釣り道具を並べた展示。写真集の文も書いた。" },
  { id: "sauna", name: "ツカノマノスゴイサウナ", group: "main", href: "/projects/tsukanoma-no-sugoi-sauna/", period: "2019〜2020年", projectSlug: "tsukanoma-no-sugoi-sauna", text: "取り壊しが決まっていた渋谷のビルの屋上で、週末だけ営業したサウナ。" },
  { id: "sugoi", name: "SUGOI SAITAMA", group: "main", href: "/projects/sugoi-saitama/", period: "2019年", projectSlug: "sugoi-saitama", text: "埼玉の地域資源を形にする自社ブランド。サウナと釣りは、ここから始まった。" },
  { id: "voice", name: "声の記録", group: "main", href: "/ai/voice/", period: "2025年〜", text: "日々の会話を録音し、文字にして貯めている。この記録の「会話の記録から」の出どころ。" },
  { id: "saibo", name: "サイ坊", group: "main", href: "/ai/saibo/", period: "2026年〜", text: "自分たちでつくり、育てているAIエージェント。" },
  { id: "ai", name: "埼玉のAI、略してサイ", group: "main", href: "/ai/", period: "2026年〜", text: "スタジオサイタマのAIの仕事。決まった業務はAIに任せてなくし、空いた時間で、その会社にしかないものに向き合う。" },
  { id: "mizube", name: "ミズベクエスト", group: "main", href: "/projects/mizube-quest/", period: "2026年〜", projectSlug: "mizube-quest", text: "Apple Watchで水辺の水温を記録する、試作の探検アプリ。" },
  { id: "nsv", name: "ノンストップ・シリコンバレー", group: "main", href: "/projects/nonstop-silicon-valley/", period: "2026年5月〜", projectSlug: "nonstop-silicon-valley", text: "2012年にシリコンバレーで出会った2人が、止まらない雑談を重ねるポッドキャスト。" },
  { id: "kadomachi", name: "大宮門街", group: "main", href: "/projects/omiya-kadomachi/", period: "2020〜2022年", text: "大宮駅東口の再開発で、開業準備のプロジェクトマネジメントを担当。" },
  { id: "artwall", name: "OMIYA ART WALL", group: "main", href: "/projects/omiya-art-wall/", period: "2025年〜", text: "大宮門街にあるアート展示スペースの総合プロデュース。" },
  { id: "reality", name: "現実科学研究所", group: "main", href: "/projects/reality-science/", period: "2026年", text: "研究所の立ち上げに参加し、設立趣意書の第1稿を書いた。" },
  { id: "zukan", name: "サイ図鑑", group: "small", href: "/zukan/", period: "2019年〜", text: "看板、シール、マットなど、街で見つけたサイを1頭ずつ記録している。" },
  { id: "rakugaki", name: "落書き帳", group: "small", href: "/rakugaki/", period: "2019年〜", text: "サイ、怪獣、魚、道具の想像図。あちこちに散らばっていた絵を集めた。" },
  { id: "botsu", name: "没企画シリーズ", group: "small", href: "/projects/botsu/", period: "2020年〜", text: "やってみてやめた企画と、つくらずに終わった案の記録。釣り占いアプリ、餌木神社など。" },
  { id: "trials", name: "AIで試したこと", group: "small", href: "/ai/trials/", period: "2023年〜", text: "頼まれていないのにAIで試してきたこと。やめたものも消さずに並べている。" },
  { id: "lab", name: "勝手に開発シリーズ", group: "small", href: "/ai/lab/", period: "2026年〜", text: "リビングに置くAI、ワークショップで残らなかった声を拾う道具など、気になってつくっている試作。" },
  { id: "nengajo", name: "年賀状", group: "small", href: "/projects/nengajo/", period: "2021年〜", text: "毎年つくっている会社の年賀状。干支とサイと釣り竿の絵。" },
  { id: "kouza", name: "母校での講座（全10回）", group: "small", href: "/company/chiaki-kato/", period: "2021年", text: "生徒がWAZAO-IPPONを題材に、SNSと動画の使い方を考えた。" },
  { id: "tsurijoho", name: "釣り雑誌「つり情報」の連載", group: "small", href: "/company/chiaki-kato/", period: "2023年3月〜", text: "東京湾のトラフグやタイを、和竿で狙った。" },
  { id: "brutus", name: "BRUTUS.jpへの寄稿", group: "small", href: "https://brutus.jp/post-200491/", period: "2023年2月", text: "「腰のくびれに民藝の大家も惚れた？日本固有のルアー、薩摩烏賊餌木の魅力」を書いた。" },
  { id: "wazaolog", name: "WAZAO-IPPONの活動の記録", group: "small", href: "/projects/wazao-ippon/log/", period: "2020〜2026年", text: "教室、展示、竿のテスト、作り手への訪問を、日付の順に並べた記録。" },
  { id: "editorials", name: "WAZAO-IPPONの読み物", group: "small", href: "https://wazao-ippon.com/editorials", text: "職人の工房、各地の釣り、展示の記録を書いている。" },
  { id: "note", name: "note（加藤千晃）", group: "small", href: "https://note.com/chiakikato31", text: "釣りの話と、AIを使った仕事の進め方を書いている。" },
  { id: "profile", name: "プロフィール（会社サイト）", group: "small", href: "/company/chiaki-kato/", period: "2026年12月", text: "経歴、活動、掲載の一覧。" },
] as const satisfies readonly KangaeAct[]
export type KangaeActId = (typeof KANGAE_ACTS)[number]["id"]

type EntryBase = {
  id: number
  date: string
  theme: KangaeThemeId
  alsoThemes?: readonly KangaeThemeId[]
  text: readonly [string, ...string[]]
  note?: string
  acts?: readonly KangaeActId[]
}
export type KangaePublished = EntryBase & { kind: "published"; source: { label: string; href: string }; by: "person" | "company" }
export type KangaeSpoken = EntryBase & { kind: "spoken"; scene: string }
export type KangaeWritten = EntryBase & { kind: "written"; scene: string }
export type KangaeEntry = KangaePublished | KangaeSpoken | KangaeWritten

// 発言の左に出す、出どころの種類の札。
export const KANGAE_KIND_LABEL = { published: "公開した文から", spoken: "会話の記録から", written: "チャットや資料から" } as const satisfies Record<KangaeEntry["kind"], string>

// ページの頭に大きく出す言葉（発言の番号と、その中の 1〜2 文）。text は、その発言の文の一部と同じにする。
export const KANGAE_LEAD: readonly { id: number; text: string }[] = [
  { id: 44, text: "世の中で無駄だと言われているものが、本当に無駄なのか。その問いが、僕にとって一番大きい。" },
  { id: 75, text: "データベースには、これまで取れてきたものしか入っていない。釣り場にいるおじいちゃんしか知らないことのように、まだ取れていないものがある。" },
  { id: 80, text: "からだを使うことと、高度に効率化した仕組みをつくること。どっちかじゃなくて、どっちも大事だと思っている。" },
]

const ENTRIES: readonly KangaeEntry[] = [
  {
    id: 1, date: "2019", theme: "local", kind: "published",
    text: [
      "サイタマを全部ブチ上げる。",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "会社をつくった年の会社案内と、サイト「スゴイサイタマ」の言葉。同じ頃、「埼玉を、ダサい→ヤバい。へ」とも書いた。",
    acts: ["company", "sugoi"],
  },
  {
    id: 2, date: "2020-04", theme: "local", kind: "published",
    text: [
      "未来の埼玉のツノになりたい",
      "ぶっとく一本、手段を選ばず埼玉をやりたい。その器になりたい。",
    ],
    source: { label: "note「サイタマのポテンシャルと起業」", href: "https://note.com/studiosaitama/n/n852919bf1531" }, by: "person",
    note: "埼玉で会社をつくった理由を書いたnoteから。",
    acts: ["company", "sauna"],
  },
  {
    id: 3, date: "2020-11", theme: "local", kind: "published",
    text: [
      "これからはサイタマだと、本気で思っている。",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "会社のサイトの「About」の最初の1行。",
    acts: ["company"],
  },
  {
    id: 4, date: "2021-02", theme: "muda", kind: "published",
    text: [
      "こりかたまった存在を賞賛する",
      "僕にもその鋭く尖った一本のツノ、磨かせて下さい。",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "植木屋、和竿の職人、観光バス、サウナ。ヒト、モノ、コトを問わず、あるべき姿としてあるものは美しい、という文の題と、最後の1行。",
    acts: ["company", "wazao"],
  },
  {
    id: 5, date: "2021-03", theme: "muda", kind: "published",
    text: [
      "不合理、意味のないもの、目的の不在、そういった現代社会で排除されてしまいがちな価値観の中にこそ、人々の原始的な喜びや熱狂=青春があると考えています。",
    ],
    source: { label: "プレスリリース（2021年3月）", href: "https://prtimes.jp/main/html/rd/p/000000007.000056466.html" }, by: "company",
    note: "「青春取り戻しカンパニー」と名乗ったプレスリリースから。",
    acts: ["company", "botsu"],
  },
  {
    id: 6, date: "2024-08", theme: "fishing", alsoThemes: ["muda"], kind: "published",
    text: [
      "なんなら釣れなくてもいい。",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "WAZAO-IPPONのテーマ。6月、社内のチャットに「なんなら釣れなくていいという世界観でいきます」と書き、8月のプレスリリースで掲げた。",
    acts: ["wazao", "company"],
  },
  {
    id: 7, date: "2024-11", theme: "muda", kind: "published",
    text: [
      "世界が進歩するにつれて無駄がなくなっていく。",
      "それって本当にいいことなのだろうか。",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "会社案内の標語「無駄を価値に変える」に添えた問い。",
    acts: ["company"],
  },
  {
    id: 8, date: "2025-02", theme: "make", kind: "published",
    text: [
      "ツノを磨き、突破する",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "社会に潜む課題や可能性を「角（ツノ）」と呼び、見つけ出し、磨き上げ、突破口をつくる、と書いた。",
    acts: ["company"],
  },
  {
    id: 9, date: "2025-06", theme: "muda", kind: "published",
    text: [
      "『それ、意味あるの？』って言われることに、どこか惹かれてしまう。",
    ],
    source: { label: "会社の言葉の移り変わり", href: "/company/#words" }, by: "company",
    note: "会社のサイトをつくり直したときの言葉。",
    acts: ["company"],
  },
  {
    id: 10, date: "2025-10-12", theme: "ai", alsoThemes: ["body"], kind: "spoken",
    text: [
      "AIの時代になっていくと、そういうものがますます重要になると思う。論理的な思考はAIがやるから。人間に求められるのは、動物的な勘とか、感じる力、もっと言うと、感じさせる力。",
    ],
    scene: "夜の会話で",
    note: "「そういうもの」は、感性や、言葉を介さない分かり方のこと。",
  },
  {
    id: 11, date: "2025-10-13", theme: "ryugi", alsoThemes: ["body"], kind: "spoken",
    text: [
      "所作は磨いていかなきゃいけない。日頃選ぶものとか、小さな積み重ねなんですよね。",
    ],
    scene: "夜の会話で",
  },
  {
    id: 12, date: "2025-10-29", theme: "local", alsoThemes: ["muda"], kind: "spoken",
    text: [
      "一般化された考え方ではないもの。みんなが正しいと言わない情報に、価値が出ると思う。",
    ],
    scene: "仲間との会話で",
  },
  {
    id: 13, date: "2025-11-02", theme: "make", kind: "spoken",
    text: [
      "知らなくても分かる、っていう現象があるわけよ。なぜかって言うと、文脈で理解してるから。推測ができるってこと。",
      "勉強ができるっていうのは、推測する能力の高さの話だから。",
    ],
    scene: "ふだんの会話で",
  },
  {
    id: 14, date: "2025-11-19", theme: "talk", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "記事に意味があるんじゃない。記事はAIでつくれるから。人と繋がりに行くことは、AIにはできない。メディアのコアは、人と繋がりに行けるところだと思う。",
    ],
    scene: "メディアの仕事の話で",
  },
  {
    id: 15, date: "2025-11-30", theme: "ryugi", alsoThemes: ["local"], kind: "spoken",
    text: [
      "住んでる周りのラーメン屋は、礼儀として全部食べとくの。",
    ],
    scene: "夕方の雑談で",
  },
  {
    id: 16, date: "2025-12-25", theme: "body", alsoThemes: ["talk"], kind: "spoken",
    text: [
      "テクノロジーが発展して、社会が高度化していく中で、人間の対話とか感性、センスみたいなものが、失われつつある。",
    ],
    scene: "企画を説明する場で",
  },
  {
    id: 17, date: "2025-12-25", theme: "talk", kind: "spoken",
    text: [
      "ロジカルシンキングだけでは、物事は進んでいかない。えいやっと決めていくこととか、飲み会で話されたヨタ話みたいなものが、けっこうよかったりして、それが核心になって進んでいく。",
    ],
    scene: "企画を説明する場で",
  },
  {
    id: 18, date: "2026-02-02", theme: "make", kind: "spoken",
    text: [
      "子どもを産んだら養育費がかかるよね、という話と一緒で、それはもう必要なんですよ。",
    ],
    scene: "計画と費用の話で",
    note: "つくって終わりではなく、続けるための手入れにも費用が要る、という話。",
  },
  {
    id: 19, date: "2026-02-03", theme: "work", kind: "spoken",
    text: [
      "自由というのは、右に行くのか左に行くのか、進むのか進まないのか、全てを自分の責任で決めるという、圧倒的にきつい状況のこと。",
      "自由とは、最も過酷な道。",
    ],
    scene: "深夜の会話で",
  },
  {
    id: 20, date: "2026-02-07", theme: "work", kind: "spoken",
    text: [
      "『何やってるんですか』が、そんなに重要かな。なんだっていいし、感じろよ、と思っちゃう。",
    ],
    scene: "ふだんの会話で",
  },
  {
    id: 21, date: "2026-03-13", theme: "make", kind: "spoken",
    text: [
      "けっこう重要だと思っているのは、データの構造がどうあるか。",
    ],
    scene: "仕組みづくりの相談で",
  },
  {
    id: 22, date: "2026-03-14", theme: "body", kind: "spoken",
    text: [
      "そんなことに金を払ってるんだったら、漁師が自然と向き合ってる時間のほうが、よっぽど価値が高い。",
    ],
    scene: "海の仕事をしている人との話で",
    note: "「そんなこと」は、ウェブサイトをつくる費用のこと。",
  },
  {
    id: 23, date: "2026-03-15", theme: "muda", alsoThemes: ["work"], kind: "spoken",
    text: [
      "全ての余白を金に変えようという発想。資本主義的な成長というものが、人間の生き物としての余白すらも奪っていく。",
    ],
    scene: "早朝の会話で",
  },
  {
    id: 24, date: "2026-03-15", theme: "muda", kind: "spoken",
    text: [
      "本質的には、無駄の側に意味があると思ってる。無駄なことがしにくくなっていることを、なんとかしたい。",
      "無駄が無駄じゃないって思えて、そこに投資できる世の中にしたい。",
    ],
    scene: "早朝の会話で",
  },
  {
    id: 25, date: "2026-03-23", theme: "work", kind: "spoken",
    text: [
      "甲子園に行きたくないのに、甲子園に行きたい顔をしているだけの人たちの近くに、いたくない。",
    ],
    scene: "昼の会話で",
  },
  {
    id: 26, date: "2026-04-10", theme: "make", kind: "spoken",
    text: [
      "GitHubベースで全ての業務を進めていくと、気持ちよく綺麗になるんじゃないか。作業の計画と実行と報告が、全部セットになる。",
    ],
    scene: "深夜の作業中に",
    acts: ["trials"],
  },
  {
    id: 27, date: "2026-04-16", theme: "fishing", kind: "spoken",
    text: [
      "その地域にあったものは、丸ごと持っていないとダメだよね。",
    ],
    scene: "古い道具の話で",
    note: "古い道具を集めるとき、ばらさずに来歴ごと引き継ぐ、という話。",
    acts: ["wazao"],
  },
  {
    id: 28, date: "2026-04-17", theme: "work", kind: "spoken",
    text: [
      "会社と呼べるのか分からなくて、部活って呼んでるんですけど。",
      "部活やってたら金が入ってる状態になってんのが正しい。",
    ],
    scene: "昼の会話で",
  },
  {
    id: 29, date: "2026-04-17", theme: "work", alsoThemes: ["muda"], kind: "spoken",
    text: [
      "意味がないと思うことと、意味を感じることは、けっこう同義だと思ってて。人間ができることなんてちっぽけで、大したことないと決まっているから、逆に自由。",
      "意味があるとかないとかを考えるのではなくて、すごくシンプルに、楽しいとか好きだからやるかどうか。",
    ],
    scene: "夜の会話で",
  },
  {
    id: 30, date: "2026-04-17", theme: "work", kind: "spoken",
    text: [
      "何かを壊すとか、捨てるってことは、すごく大事な感じがありますよね。",
    ],
    scene: "夜の会話で",
  },
  {
    id: 31, date: "2026-05-10", theme: "unmeasured", kind: "spoken",
    text: [
      "測ってこれなかったものがあるでしょ？",
    ],
    scene: "身近な人との会話で",
    note: "数字に出ない貢献の話。",
  },
  {
    id: 32, date: "2026-05-10", theme: "work", kind: "spoken",
    text: [
      "稼ぐことは、いつだって目的じゃない。手段。",
      "お金を稼ぐことを目標にした瞬間、人が手段になる。",
    ],
    scene: "移動中の会話で",
  },
  {
    id: 33, date: "2026-05-10", theme: "talk", kind: "spoken",
    text: [
      "居場所があれば、もう生きていけるの。",
    ],
    scene: "身近な人との会話で",
  },
  {
    id: 34, date: "2026-05-11", theme: "work", kind: "spoken",
    text: [
      "カントの言葉で、人を手段にするんじゃなくて目的としろ、というのがある。社会という構造の中では、かなり人が手段になっている。",
    ],
    scene: "夕方の会話で",
  },
  {
    id: 35, date: "2026-05-30", theme: "make", kind: "spoken",
    text: [
      "何かを正しいと思った瞬間に、必ずそれを否定するようにしてて。正しいと思った瞬間、それは何かを見えなくしていると思うから。",
    ],
    scene: "昼の会話で",
  },
  {
    id: 36, date: "2026-05-30", theme: "fishing", kind: "spoken",
    text: [
      "釣れなくてもいいんですよね。魚は求めているんだけど、醍醐味は、それ以外のところにある。",
    ],
    scene: "和竿を見に来た人との話で",
    acts: ["wazao"],
  },
  {
    id: 38, date: "2026-06-10", theme: "make", kind: "spoken",
    text: [
      "『ないよりあったほうがいい』で物事を決めていくと、どんどん積み重なって、動きにくくなる。ないよりあったほうがいいものは、だいたいの場合、ないほうがいい。",
    ],
    scene: "夜、ひとりで話しながら",
  },
  {
    id: 39, date: "2026-06-10", theme: "work", kind: "spoken",
    text: [
      "ピンチが一番楽しいじゃないですか。",
    ],
    scene: "相談にのる中で",
  },
  {
    id: 40, date: "2026-06-11", theme: "unmeasured", kind: "spoken",
    text: [
      "整えられた場以外での、自然な会話から得られる情報が多いし、そこに価値がある、と考えている。",
    ],
    scene: "深夜の話し合いで",
    note: "会議や収録のような、整えられた場と比べて。",
    acts: ["voice"],
  },
  {
    id: 41, date: "2026-06-11", theme: "unmeasured", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "1年くらい録音を貯めてきた。そのデータがあれば、だいたい自分の仕事は片付く、という世界がある。自分への理解も、すごく深くなっている気がする。",
    ],
    scene: "深夜の話し合いで",
    acts: ["voice"],
  },
  {
    id: 42, date: "2026-06-13", theme: "make", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "プロンプトとか言ってるのは、違うんですよね。全部データ設計だと思ってて。AIがコンテキストを拾いやすいように、データを整備し続けること。",
    ],
    scene: "仕事の進め方の話で",
    acts: ["saibo"],
  },
  {
    id: 43, date: "2026-06-13", theme: "make", kind: "spoken",
    text: [
      "『分からないものに投資するのはやめましょう』という軸を持った瞬間に、終わり。分からないものをどう捉えるかを勘定に入れられないなら、それは判断できているとは言わない。",
    ],
    scene: "朝の会話で",
  },
  {
    id: 44, date: "2026-06-15", theme: "muda", alsoThemes: ["unmeasured"], kind: "spoken",
    text: [
      "世の中で無駄だと言われているものが、本当に無駄なのか。その問いが、僕にとって一番大きい。KPIとか偏差値とか、そういうものに畳み込んで評価できるものしか評価できなくなっている社会って、どうなんだと思う。",
    ],
    scene: "自分の関心を話す中で",
    acts: ["philosophy"],
  },
  {
    id: 45, date: "2026-06-15", theme: "local", kind: "spoken",
    text: [
      "主流に対してのオルタナティブとか、邪道みたいなものに興味がある。それがどうやって主流をつくっていくのか、主流に還流していくのか、ずっと興味がある。",
    ],
    scene: "自分の関心を話す中で",
    note: "釣りと伝統工芸のブランドも、スタジオサイタマという名前も、その関心から、と続けた。",
    acts: ["wazao", "company"],
  },
  {
    id: 46, date: "2026-06-15", theme: "unmeasured", kind: "spoken",
    text: [
      "評価の軸ってすごく多様で、人間ってもっと複雑。なのに、一つの数字に畳み込んで見なきゃいけなくなっていくのは、悲しい。",
    ],
    scene: "自分の関心を話す中で",
  },
  {
    id: 47, date: "2026-06-15", theme: "work", kind: "spoken",
    text: [
      "友達と楽しくいたいだけだったのに、売上を追わないと、友達と楽しくいられなくなる。手段が逆転する。それを何ループもしてきた。",
    ],
    scene: "自分の関心を話す中で",
  },
  {
    id: 48, date: "2026-06-15", theme: "ai", kind: "spoken",
    text: [
      "自分に向き合ってさえいれば、AIもやれることをやってくれる。鏡なので。鏡でしかない。",
    ],
    scene: "AIとの向き合い方を話す中で",
  },
  {
    id: 49, date: "2026-06-17", theme: "unmeasured", kind: "spoken",
    text: [
      "トランスクリプトがあればよくて、要約がダメです。",
    ],
    scene: "深夜の話し合いで",
    note: "要約すると、ニュアンスや個性が落ちる、という話。",
    acts: ["voice"],
  },
  {
    id: 50, date: "2026-06-17", theme: "body", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "AIの基盤が脳だとすれば、人は感覚器。寒いとか暑いとか、そういうものを感じて持ってくる。それを脳に届ける。",
    ],
    scene: "深夜の話し合いで",
    acts: ["mizube", "philosophy"],
  },
  {
    id: 51, date: "2026-06-18", theme: "body", kind: "spoken",
    text: [
      "言語で物事を考えるのって、もうやめたほうがいい。そこから先がないと気づけないものが、めちゃくちゃありすぎると思うんだよね。",
      "AIの成り立ち自体が、そうじゃんね。よく分かんないけど、できた、的なこと。",
    ],
    scene: "昼の会話で",
  },
  {
    id: 52, date: "2026-06-18", theme: "talk", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "どうやったら楽しくおしゃべりしてくれるのか。それを考えるほうが、実はすごくいいことなんじゃないかと思ってて。",
    ],
    scene: "AIの使い心地の話で",
    note: "「楽しくおしゃべりしていたら、全部終わっている」という使い心地の話から。",
    acts: ["saibo"],
  },
  {
    id: 53, date: "2026-06-20", theme: "work", kind: "spoken",
    text: [
      "『いつかできるようになる』は、けっこう嘘だと思ってて。待っていると、いつまでもできるようにならない。やってみるのは、早いほうがいい。",
    ],
    scene: "昼の会話で",
  },
  {
    id: 54, date: "2026-07-07", theme: "talk", kind: "spoken",
    text: [
      "『自分の話してることとか、人と話すことって、意味があるんだ』っていう気づき。それを与えるにはどうしたらいいか、ってだけ考えてた。",
    ],
    scene: "昼の会話で",
    acts: ["voice"],
  },
  {
    id: 55, date: "2026-07-08", theme: "unmeasured", kind: "spoken",
    text: [
      "専業主婦の社会経済的な価値って、評価しにくいじゃないですか。経済の指標に乗ってこないから。でも、その人が子どもを育てていたから、仕事ができた家族がいた。",
    ],
    scene: "AIと組織の話で",
  },
  {
    id: 56, date: "2026-07-08", theme: "talk", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "ロケに行くだけになれる。それか、人と楽しく喋ってる。それがちゃんと餌になって、会社に返ってくる。組織に返ってくる。",
    ],
    scene: "AIと組織の話で",
    note: "仕事をAIが引き受けたあとの話。人と喋ったことは、会社のAIの餌になる。",
    acts: ["voice", "saibo"],
  },
  {
    id: 57, date: "2026-07-09", theme: "ai", alsoThemes: ["body"], kind: "spoken",
    text: [
      "行き止まりだったら、一回帰って、別の道を探したい。人間は諦めたい。死ぬかもしれないから。",
    ],
    scene: "夕方の会話で",
    note: "洞窟探検の動画を見ていて、諦めないAIとの違いを話した。",
  },
  {
    id: 58, date: "2026-07-09", theme: "ryugi", kind: "spoken",
    text: [
      "野菜はスーパーで買いたくない。直売所が、全然違う。肉も、精肉店のほうが安いし、おいしい。",
    ],
    scene: "夜の会話で",
  },
  {
    id: 59, date: "2026-07-09", theme: "make", kind: "spoken",
    text: [
      "使ってもらうと、やらなきゃいけないことが分かるから、いいよな。",
    ],
    scene: "夕方の会話で",
    acts: ["saibo"],
  },
  {
    id: 60, date: "2026-07-13", theme: "ai", kind: "spoken",
    text: [
      "細かい指示は、いらない。『おいしいチャーハンが食べたい』と言えばいい。",
    ],
    scene: "深夜の会話で",
    note: "AIに頼むとき、手順ではなく、ほしい結果を言う、という話。",
  },
  {
    id: 61, date: "2026-07-15", theme: "ai", alsoThemes: ["talk"], kind: "spoken",
    text: [
      "俺は、全部コミュニケーションだと思ってて。AIはコミュニケーションを代替するんじゃなくて、コミュニケーションの領域だけを残すように設計する。",
    ],
    scene: "AIと組織の話で",
    acts: ["ai", "saibo"],
  },
  {
    id: 62, date: "2026-07-15", theme: "unmeasured", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "今まで貯めてこなかったデータソースが、貯まればいいと思ってる。AIを入れることで達成すべきことというのは、これまで生んでこなかったデータソースを生むこと。",
    ],
    scene: "AIと組織の話で",
    acts: ["voice"],
  },
  {
    id: 63, date: "2026-07-15", theme: "make", kind: "spoken",
    text: [
      "AIがいくらいいものをつくっても、いいと思わなきゃ、よくなくて。結論を言うと、その気になればいい。",
      "資料をつくることで達成したいのは、誰かがその気になること。",
    ],
    scene: "AIと組織の話で",
    note: "いい資料とは何か、という話。",
  },
  {
    id: 64, date: "2026-07-16", theme: "make", kind: "spoken",
    text: [
      "途中で止まっちゃうのは、たぶん、発射角とベクトルがうまく調整できていない感じがする。それがうまく調整できていると、ずっと飛ばし続けられる。",
    ],
    scene: "昼の会話で",
    note: "人が育っていくのを見ていて、思うこと。",
  },
  {
    id: 65, date: "2026-08-03", theme: "unmeasured", kind: "spoken",
    text: [
      "RAWを捨てない。まず、いまはそれが大事。どう編集するかは、後になってもできる。",
    ],
    scene: "AIの導入について話す中で",
    note: "RAWは、要約する前の生のデータのこと。",
    acts: ["voice"],
  },
  {
    id: 66, date: "2026-08-03", theme: "local", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "大きなAIは、ローカルな情報を持っていない。加藤千晃がどういう行動原理で動いていて、誰と関わっているかなんて、誰も知らない。その人や組織が信じやすいことを言ってくれるのは、その組織のローカルなAIだろう、という発想。",
    ],
    scene: "AIの導入について話す中で",
    acts: ["saibo"],
  },
  {
    id: 67, date: "2026-10-29", theme: "work", kind: "spoken",
    text: [
      "物事を、考えまくっていいじゃん。",
    ],
    scene: "仕組みづくりの話で",
  },
  {
    id: 68, date: "2026-11-14", theme: "fishing", kind: "spoken",
    text: [
      "これは、付け替えられる仕様にしてる。",
      "竹は竹なんですけど、こういう仕様のものはなくて。世界で僕らしかやってない。",
    ],
    scene: "ニューヨークで、和竿を見せながら",
    acts: ["wazao", "nyc"],
  },
  {
    id: 69, date: "2026-11-30", theme: "local", kind: "spoken",
    text: [
      "最大公約数の解決策を大宮に持ってきたとき、それは正解じゃない。みんなが正解と言っていることが、大宮で正解なのかというと、全然違う。もっと深い文脈がある。",
    ],
    scene: "まちの仕事の話で",
    acts: ["philosophy"],
  },
  {
    id: 70, date: "2026-11-30", theme: "local", kind: "spoken",
    text: [
      "東京で培った大きな常識が、通用しない。通用する部分も当然あるけれど、そうじゃない部分に、実は肝がある。",
    ],
    scene: "まちの仕事の話で",
    note: "埼玉で仕事を始めた頃の実感として話した。",
    acts: ["company"],
  },
  {
    id: 71, date: "2026-11-30", theme: "local", alsoThemes: ["unmeasured"], kind: "spoken",
    text: [
      "グローバルな考え方を学ぶのをやめよう、という提案ではなくて。ローカルなことも同時に学ばないと、よくない。",
    ],
    scene: "まちの仕事の話で",
  },
  {
    id: 72, date: "2026-12", theme: "local", kind: "published",
    text: [
      "最大公約数の外に、サイタマがある。",
      "東京で正解とされるやり方が、ほかの街でも正解とは限らない。社名に「サイタマ」と入れているのは、主流のやり方ではない、その場所ならではのやり方があるはずだと思っているからだ。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」の前文。",
    acts: ["philosophy"],
  },
  {
    id: 73, date: "2026-12", theme: "muda", kind: "published",
    text: [
      "経済合理性のない活動だと、数えきれないほど言われてきた。いまではそれを褒め言葉だと思えるようになってきたし、そういう活動にこそ未来へのヒントがあると確信している。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」01「無駄と言われるものに、光を当てる」。",
    acts: ["philosophy"],
  },
  {
    id: 74, date: "2026-12", theme: "muda", alsoThemes: ["fishing"], kind: "published",
    text: [
      "凝り固まって見えるものを、無理に矯正しなくていい。凝り固まったものが、曲がらずに価値になる世界をつくりたい。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」02「凝り固まった存在に、焦点を当てる」。和竿の職人や、ローカルでの営みをやめない人たちのこと。",
    acts: ["philosophy", "wazao"],
  },
  {
    id: 75, date: "2026-12", theme: "unmeasured", kind: "published",
    text: [
      "データベースには、これまで取れてきたものしか入っていない。釣り場にいるおじいちゃんしか知らないことのように、まだ取れていないものがある。それをどう取るかを考えている。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」03「取れていないものを、取りに行く」。",
    acts: ["philosophy", "voice"],
  },
  {
    id: 76, date: "2026-12", theme: "body", kind: "published",
    text: [
      "人間は、世界の端っこに立って、まだデータになっていないものを感じとる感覚器なんだと思う。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」04「現場に出て、からだで測る」。川の流れに手を入れ、Apple Watchで水温を測る「ミズベクエスト」は、その試作。",
    acts: ["philosophy", "mizube"],
  },
  {
    id: 77, date: "2026-12", theme: "talk", kind: "published",
    text: [
      "これまで取れてこなかった本音がある。ワークショップは、それを取るための場だ。顔を合わせ、その場のムードを感じながら、引き出していく。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」05「場をつくって、本音を聞く」。",
    acts: ["philosophy", "lab"],
  },
  {
    id: 78, date: "2026-12", theme: "talk", alsoThemes: ["ai"], kind: "published",
    text: [
      "処理と記憶だけなら、もうAIでいい。価値は、無駄な助走や寄り道の話に挟まれて出てくる。だから、どんな人とどんな話をするかが、いちばん大事になっていくと思う。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」06「気のいい仲間と、いい話をする」。",
    acts: ["philosophy", "nsv"],
  },
  {
    id: 79, date: "2026-12", theme: "ai", kind: "published",
    text: [
      "AIのリテラシーとは、使い方の話ではないと思っている。決まった処理をAIが引き受けたあと、人はどう変わり、どう生きるのか。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」07「AIの使い方より、人がどう変わるか」。",
    acts: ["philosophy", "ai"],
  },
  {
    id: 80, date: "2026-12", theme: "body", alsoThemes: ["make"], kind: "published",
    text: [
      "からだを使うことと、高度に効率化した仕組みをつくること。どっちかじゃなくて、どっちも大事だと思っている。",
    ],
    source: { label: "7つの考え方", href: "/#philosophy" }, by: "person",
    note: "「7つの考え方」の結び。",
    acts: ["philosophy"],
  },
  {
    id: 81, date: "2026-12", theme: "ai", alsoThemes: ["work"], kind: "published",
    text: [
      "これまでの『仕事』は、もうAIに任せればいい。",
    ],
    source: { label: "スタジオサイタマのサイト", href: "/" }, by: "company",
    note: "会社のサイトのトップページの言葉。",
    acts: ["ai"],
  },
  {
    id: 82, date: "2026-12", theme: "ryugi", alsoThemes: ["make"], kind: "published",
    text: [
      "続いているものも、やめたものも消さずに、年の順に並べています。",
    ],
    source: { label: "AIで試したこと", href: "/ai/trials/" }, by: "company",
    note: "「AIで試したこと」のページの説明から。",
    acts: ["trials", "botsu"],
  },
  {
    id: 83, date: "2026-12", theme: "ryugi", kind: "published",
    text: [
      "頼まれていないのに、気になってつくっている",
    ],
    source: { label: "勝手に開発シリーズ", href: "/ai/lab/" }, by: "company",
    note: "「勝手に開発シリーズ」のページの説明から。",
    acts: ["lab"],
  },
  {
    id: 84, date: "2026-12-17", theme: "muda", alsoThemes: ["local"], kind: "spoken",
    text: [
      "そぎ落とされちゃった情報とか、無駄と言われているものって、本当に無駄なのか。そういう考え方で、けっこう生きてるんですよ。竹竿もそうだし、伝統工芸もそう。本当に『価値がない』とラベルを貼っていいのか。東京に対して埼玉、と旗を上げてみたりしているのも、そう。",
    ],
    scene: "ワークショップの振り返りの場で",
    acts: ["wazao", "company"],
  },
  {
    id: 85, date: "2026-12-17", theme: "unmeasured", kind: "spoken",
    text: [
      "そぎ落とされる情報の代表例が、声だと思っている。資料をつくることも、ワークショップを収束させることも、全部、データを圧縮する作業だった。本当は、圧縮しないまま届けられたほうがいいことが、けっこうある。",
    ],
    scene: "ワークショップの振り返りの場で",
    acts: ["voice", "lab"],
  },
  {
    id: 86, date: "2019-06-10", theme: "local", alsoThemes: ["body"], kind: "written",
    text: [
      "（前略）それならば、それを求める僕たちがやればいいじゃないか。外気浴のベッドが欲しければ、僕らが買えばいいじゃないか。セルフロウリュがしたければ、僕らが正しいロウリュを普及すればいいじゃないか。",
      "僕らが愛するサイタマで、愛するサウナをアップデートする。愛するサウナによって、愛するサイタマがアップデートされる。",
      "サイタマに関して僕たちは昨今のメディアでよく見られる、自虐的な感情を持っていません。純粋にサイタマが、そしてサイタマサウナが好きです。",
    ],
    scene: "サウナの企画を始める時の、挨拶文の下書きから",
    acts: ["sauna", "sugoi"],
  },
  {
    id: 87, date: "2019-06-12", theme: "ryugi", alsoThemes: ["make"], kind: "written",
    text: [
      "音読すると色々気づき始めることがわかった",
    ],
    scene: "仲間とのチャットで",
    note: "記事の下書きを、仲間と直していた時。",
    acts: ["sauna"],
  },
  {
    id: 88, date: "2020-05-14", theme: "ryugi", alsoThemes: ["local"], kind: "written",
    text: [
      "ラップとサウナと渓流釣りと埼玉が好き",
    ],
    scene: "自己紹介の文の、最後の1行",
    note: "同じ年の秋の紹介文には「なんでもお使いに行ける埼玉の舎弟」と書いている。",
  },
  {
    id: 89, date: "2020-10-06", theme: "fishing", alsoThemes: ["local"], kind: "written",
    text: [
      "屋上サウナの次は学校渓流",
    ],
    scene: "仲間とのチャットで",
    note: "和竿の職人、郷土資料館、地元の小学校と、竿づくりから釣りまでの企画を進めていた頃。使っていない学校のプールを、釣り場にする案だった。",
    acts: ["wazao", "sauna"],
  },
  {
    id: 90, date: "2020-11-03", theme: "local", kind: "written",
    text: [
      "根こそぎ埼玉買い取りたい",
    ],
    scene: "仲間とのチャットで",
    note: "事業の売り買いのサイトを眺めていて。",
  },
  {
    id: 91, date: "2020-11-04", theme: "make", kind: "written",
    text: [
      "結局、課題が間違ってるんだと思う。あるいは言い当てられていないんだと思う。",
    ],
    scene: "仲間とのチャットで",
    note: "ある計画書を読んで。",
  },
  {
    id: 92, date: "2020-11-06", theme: "make", kind: "written",
    text: [
      "毎回思いついては答え合わせして思うけど　アイデアに価値なんてないね",
    ],
    scene: "仲間とのチャットで",
    note: "似た考えの会社を見つけたあとで。",
  },
  {
    id: 93, date: "2020-11-24", theme: "make", alsoThemes: ["work"], kind: "written",
    text: [
      "（前略）やらされているつもりもなく「勝手にやっている」だけですのでお気になさらないでください。何かをつくるということはそういうことだと思ってます（後略）",
    ],
    scene: "仕事の相手に返す文の下書きから",
    note: "仕事を頼みすぎでは、と気づかわれた時の返事。",
  },
  {
    id: 94, date: "2020-12-15", theme: "ryugi", alsoThemes: ["body"], kind: "written",
    text: [
      "一度目の起床でいかに二度寝しないかだ",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 95, date: "2020-12-19", theme: "make", alsoThemes: ["fishing"], kind: "written",
    text: [
      "むしろ、勝ち筋ありそうなのか、赤字でもいいからやってみたいという気概　本当にどうしようもなければすぐやめればいいし　見積もってるCVR以上に意外といけるのかもしれないし　やらないと実感わかない笑　最悪自分使うとして仕入れるか　だめならみんなでタナゴ釣る",
    ],
    scene: "仲間とのチャットで",
    note: "和竿の仕入れを始めるかを話していた深夜。",
    acts: ["wazao"],
  },
  {
    id: 96, date: "2021-01-05", theme: "talk", alsoThemes: ["muda"], kind: "written",
    text: [
      "オフラインとは偶発性の宝庫　オンラインにそういう場が存在しない　加藤はライブ性みたいなものがそういう場になると思っている",
      "自伝ならではなのかも切り取られていない話の良さがある　ライブ性を感じる　これもまた「誤配」を生む仕掛けの一つになっているのかもしれないと思った",
    ],
    scene: "仲間とのチャットで",
    note: "本『ゲンロン戦記』を読んだ感想のメモから。「誤配」は、その本の言葉。",
  },
  {
    id: 97, date: "2021-01-08", theme: "make", alsoThemes: ["talk"], kind: "written",
    text: [
      "人間の視点が本当の意味で多様でいられる状態、そういうところに向かっていきたい　プロセスを見せるってのはそういうことだとおもってて、ふぁんのためのものじゃない",
    ],
    scene: "仲間とのチャットで",
    note: "つくる過程を見せることについて。",
  },
  {
    id: 98, date: "2021-01-21", theme: "make", alsoThemes: ["fishing"], kind: "written",
    text: [
      "多分このメンタリティが大事　本当にいいものを、それを欲している人に売る",
    ],
    scene: "仲間とのチャットで",
    note: "工芸の作り手から、ていねいな返事をもらったあとで。",
    acts: ["wazao"],
  },
  {
    id: 99, date: "2021-01-21", theme: "talk", alsoThemes: ["make"], kind: "written",
    text: [
      "大量消費の世界ではない、工芸といったものの提供主体としての責任があるとすると、相互の価値観（これが信条ということかもしれませんが…）を手触り感のある形で知り、理解し、納得し合うことができる、そういった体温のあるコミュニケーション手段を持つことなのだなと感じました。",
    ],
    scene: "工芸の作り手に返した文から",
    acts: ["wazao"],
  },
  {
    id: 100, date: "2021-03-19", theme: "muda", alsoThemes: ["local"], kind: "written",
    text: [
      "片道40分のチャリ通登下校。課題解決なんて考えなかった。将来野球選手になるわけでもないのに部活に全力。目的意識なんて持ってなかった。青春は不合理で、到達点も見えず、苦しい。だけどそんな意味の無い行動の全てに満足できた。",
      "スタジオサイタマはそんな青春を取り戻します。いわば、人々の原始的な状態への回帰。言葉や立場で分断されない、本当に自由な世界へ。",
      "和竿、釣り文化の青春を取り戻す。サウナ、バブルの青春を取り戻す。ヤシの木、アメリカに憧れた青春を取り戻す。ローカル中小企業、親父の青春を取り戻す。僕たち、埼玉での青春を取り戻す。",
      "青春にこそ人々を解放するオルタナティブが潜んでる。S付いてるし。",
    ],
    scene: "会社を一言で言う言葉を考えていた深夜のチャットに",
    note: "この直後のプレスリリースで、「青春取り戻しカンパニー」と名乗った（No.005）。",
    acts: ["company"],
  },
  {
    id: 101, date: "2021-04-12", theme: "unmeasured", kind: "written",
    text: [
      "主観→客観的評価したい→できない→POST客観主義がありそう　今は客観的に評価できないはずのものを客観視しようとする風潮がある、レビューサイトとか。（中略）本質的には味覚は人依存なので評価できないはず。レビューは意味ないはず。",
      "出会っちゃった感=偶然性×主観的な高評価",
    ],
    scene: "気になったことを貯めるチャットに",
    note: "寿司屋で考えたことのメモから。",
  },
  {
    id: 102, date: "2021-05-31", theme: "make", kind: "written",
    text: [
      "メインテーマが本文冒頭にあるべき　因果関係の順序どおりに情報を述べたほうがいい",
    ],
    scene: "仲間とのチャットで",
    note: "プレスリリースを直していた時。",
  },
  {
    id: 103, date: "2021-08-19", theme: "fishing", kind: "written",
    text: [
      "穂先はグラスの方が頑丈だけど、竹の方が楽しいよ、と意見返すだけで良いと思ったよ",
    ],
    scene: "仲間とのチャットで",
    note: "海外のお客さんからの質問に、どう答えるかの話で。",
    acts: ["wazao"],
  },
  {
    id: 104, date: "2021-08-19", theme: "unmeasured", alsoThemes: ["fishing"], kind: "written",
    text: [
      "いうて、どんなものも永遠には残らないからね。思い出以外はさ。",
    ],
    scene: "仲間とのチャットで",
    note: "贈り物にする竿の話で。",
    acts: ["wazao"],
  },
  {
    id: 105, date: "2021-09-29", theme: "fishing", alsoThemes: ["make"], kind: "written",
    text: [
      "伝統を守るではなく 未来の新しい伝統をつくる　和竿をローカルの伝統ではなく グローバルの伝統に押し上げる",
      "なにより伝統工芸の本質が突然変異と選択淘汰による強化の系譜だとすると、発展をもたらすには圧倒的探索数が必要。あらゆる条件下での最適解を見つけるためにディストリビューションが生まれ、統合されていくような仕組みを用意してあげるのがこれからの伝統の作り方な気がする。",
      "イメージOSS コミュニティ, github flow",
      "和竿一本の一本は伝統の系譜の中心軸。つまりmaster branch　時にforkされたとしてもよい",
    ],
    scene: "深夜のチャットに",
    note: "和竿のこれからを、ソフトウェアの開発のやり方になぞらえて。",
    acts: ["wazao"],
  },
  {
    id: 106, date: "2021-11-09", theme: "work", alsoThemes: ["talk"], kind: "written",
    text: [
      "（前略）ここはスタジオサイタマの誇る自称中小起業家というニュージェネ起業スタイルだから、嬉しい。世間のイメージもまだスタートアップ=起業と思ってると思う。",
      "あとは友達と働くっていいな、という素朴な感想　実際かなり稀有な例だと思うけど、あり得るんだなと思って生きて欲しい",
    ],
    scene: "仲間とのチャットで",
    note: "学校で話をしたあと、生徒の感想文を読んで。",
    acts: ["kouza"],
  },
  {
    id: 107, date: "2021-11-19", theme: "ryugi", alsoThemes: ["work"], kind: "written",
    text: [
      "常に未来の自分は最低能力であることを意識する",
    ],
    scene: "仲間へのメッセージで",
    note: "段取りで危ない目にあったあとの、自分への戒め。",
  },
  {
    id: 108, date: "2021-12-30", theme: "body", alsoThemes: ["local"], kind: "written",
    text: [
      "サウナを通じて埼玉を表現するため、毎週7hかけて埼玉の山奥に水汲み、薪や資材の調達などを行った。（中略）サイの仲間がたくさんできた。",
    ],
    scene: "会社の年表のページのために書いた文から",
    note: "屋上のサウナの振り返り。",
    acts: ["sauna"],
  },
  {
    id: 109, date: "2021-12-30", theme: "local", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "儚さと力強さ、そして前へ前へと伸びる一本のツノ。スタジオサイタマはそんなサイの姿に会社理念を重ね「サイ」を象徴とした活動を行なっておりました。そんな折に、出会ってしまった圧倒的サイ。（中略）当社、ひいては埼玉県のシンボルとしてこれ以上のものはないと後先も考えずに即断購入、（後略）",
    ],
    scene: "会社の年表のページのために書いた文から",
    note: "サイの彫刻を買った時のこと。",
    acts: ["company"],
  },
  {
    id: 110, date: "2021-12-30", theme: "fishing", alsoThemes: ["unmeasured"], kind: "written",
    text: [
      "2020年に没頭した渓流釣りの中で感じたのは、「魚を捕まえる」こと以上に、自然と向き合い続ける時間や体験にこそ価値があるということ。職人の技工によって一本一本作られる天然由来の和竿は独特の粘り気をもたらし、一匹の魚と向き合い、釣りに情緒を求める者にとって最適な選択の一つとなります。手工芸という特性上、大量生産ができず資本主義の流れに反するものではありますが...機能性・利便性、効率化の追求のみではたどり着けない世界があると信じています。",
    ],
    scene: "会社の年表のページのために書いた文から",
    acts: ["wazao", "company"],
  },
  {
    id: 111, date: "2021-12-30", theme: "local", alsoThemes: ["work"], kind: "written",
    text: [
      "東京での生活の中、久々に帰った埼玉の広い空にくらって、地元の仲間とスタジオサイタマ（SS）創業",
      "青春時代、バンド練習で日夜こもったスタジオのように、仲間となにかを生み出す器を作ろうとおもったんだよね〜",
    ],
    scene: "会社の年表のページのために書いた文から",
    acts: ["company"],
  },
  {
    id: 112, date: "2022-01-05", theme: "work", kind: "written",
    text: [
      "今年は鬼ほど稼ぎにコミットします。和竿のポテンシャルを合理的にと説明できるようにビジネスモデルを叩き上げ、経済的に成立させる（中略）新規技術分野やビジネストレンドへの追随は止めない。",
    ],
    scene: "仲間とのチャットで",
    note: "年の初めに、仲間に宛てて。",
    acts: ["wazao"],
  },
  {
    id: 113, date: "2022-03-28", theme: "ryugi", kind: "written",
    text: [
      "心に一本のツノもてよ　そしたらなんだって平気だろ　まけんなよ",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 114, date: "2022-03-29", theme: "make", alsoThemes: ["fishing"], kind: "written",
    text: [
      "生命線っていう表現は微妙。そもそもよくわからないのと、綱渡りで〜という印象になる。追い込まれてこれ、ではなく絶対的にこれ、と言い切る形にしたいので",
    ],
    scene: "仲間とのチャットで",
    note: "「負け気味の釣り」を説明する資料の言葉について。",
    acts: ["wazao"],
  },
  {
    id: 115, date: "2022-06-06", theme: "talk", kind: "written",
    text: [
      "違和感あるなら違和感あるで制止したほうがいいと思う",
    ],
    scene: "仲間とのチャットで",
    note: "仲間への助言。",
  },
  {
    id: 116, date: "2022-08-10", theme: "work", kind: "written",
    text: [
      "身内とはいえお金払って使ってもらってるから、あってはならないことです",
    ],
    scene: "仲間へのメッセージで",
  },
  {
    id: 117, date: "2022-08-27", theme: "make", alsoThemes: ["ai"], kind: "written",
    text: [
      "国民総作品時代がくるよ",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 118, date: "2022-10-17", theme: "ryugi", alsoThemes: ["make"], kind: "written",
    text: [
      "譲るとスタンスが意味わからなくなるのがいやだから譲るべきじゃない",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 119, date: "2022-10-24", theme: "ryugi", kind: "written",
    text: [
      "俺はいつでもでかいが正義と考えて　でかいの買うタイプなんですよね　でけえ重い、これが大事に思うタイプ（中略）アティチュードで決めるしかない笑　美学の世界",
    ],
    scene: "仲間とのチャットで",
    note: "スマートフォンの大きさの話。",
  },
  {
    id: 120, date: "2022-12-29", theme: "local", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "年賀状はサイタマのもの",
    ],
    scene: "仲間とのチャットで",
    acts: ["nengajo"],
  },
  {
    id: 121, date: "2023-01-15", theme: "ai", alsoThemes: ["make"], kind: "written",
    text: [
      "ページ配置とか人間の頭でやったらあかんだろ",
    ],
    scene: "仲間とのチャットで",
    note: "冊子の割り付けをしていた深夜。",
  },
  {
    id: 122, date: "2023-01-21", theme: "local", alsoThemes: ["talk"], kind: "written",
    text: [
      "「変わらないこと」を辞めないことを　続けてきた俺たちはサイこう　いつの間にか感じてる胎動　でも逆張りで振り続けるサイコロ",
      "どんなチリも積もれば山となり　山も磨けばいつかツノとなる　束になるのが奇跡のフィロソフィー　の中心はぶっ飛んだサイタマ",
      "俺になにかできること　自問自答してる毎日のこと　考え続けては時が経ち　三十路超えて頂きは見えない",
      "まずは仲間へのありがたみ　噛み締めてすすむよサイの道　すべての出会いという奇跡に　見つける俺なりの恩返し",
    ],
    scene: "仲間の祝いの席のために書いた詞",
  },
  {
    id: 123, date: "2023-02-22", theme: "muda", alsoThemes: ["work"], kind: "written",
    text: [
      "仕事において命取りに近いはずの無駄なスライドが　コンペで優る武器として成立している矛盾",
    ],
    scene: "仲間とのチャットで",
    note: "漫画の一場面になぞらえて、資料の話をしていて。",
  },
  {
    id: 124, date: "2023-03-23", theme: "work", alsoThemes: ["talk"], kind: "written",
    text: [
      "AをやるにはB,C,Dが必要だよね、という議論が漏れなく先方となされている状態があって、今回は予算的にCのみで、とか時間的にDのみで、などのように結論づいていく様が健全である、という主張　それぞれの思惑で勝手になし崩し的に進んでいくことに対する恐怖（中略）無視にすると決めて、無視しますね、と伝えることが必要",
    ],
    scene: "仲間とのチャットで",
    note: "仕事の進め方を、仲間と話していて。",
  },
  {
    id: 125, date: "2023-03-30", theme: "ryugi", alsoThemes: ["talk"], kind: "written",
    text: [
      "気持ちとかではなく、事実と我々の考え　気持ちはスタンスではない",
    ],
    scene: "仲間とのチャットで",
    note: "相手に返す文を、仲間と直していて。",
  },
  {
    id: 126, date: "2023-04-27", theme: "ai", kind: "written",
    text: [
      "現時点ですでに基本人間が考える必要なくなった",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 127, date: "2023-07-21", theme: "local", alsoThemes: ["muda"], kind: "written",
    text: [
      "スタジオサイタマの考え方　ドメスティックの局地・ローカルを極めていくと→普遍性を帯び始める（中略）（当初邪魔だったはずの「作家性」が、一般化の流れを経て最後に再び顕現する。これが至高）　→こういう尖ったもの・凝り固まった存在をツノがあるね、と思うし、賞賛したい",
      "問題点　ローカル（職人芸やニッチな活動）を突き詰める、研鑽のプロセスは脆弱（維持継続性の担保が難しい）　解決　ローカル（職人芸やニッチな活動）を賞賛し、保全する=多様性を受容する社会をつくる=サイタマ",
    ],
    scene: "その日に話したことを、夜明けにまとめたチャットから",
    acts: ["company"],
  },
  {
    id: 128, date: "2023-07-21", theme: "fishing", kind: "written",
    text: [
      "釣りにおいて　釣果（数、大きさ）偏重な業界に新しい釣りのスタイルを提案　→歴史文化、知的行動としての釣りを提唱　→日常的な非日常としての釣りを提唱",
      "釣具において　新しい釣りのスタイルにふさわしいプロダクト開発と販売　→自然体験の喜びを増幅させるアンプ・媒介としての釣具=和竿",
    ],
    scene: "その日に話したことを、夜明けにまとめたチャットから",
    note: "和竿の活動で目指すこと。",
    acts: ["wazao"],
  },
  {
    id: 129, date: "2023-08-16", theme: "fishing", alsoThemes: ["make"], kind: "written",
    text: [
      "（前略）古い和竿の慣習では、継竿の各寸法が一致していること、並べた時に節の位置が揃っていること（節揃い）が技術力を示す条件であり美しいとされるが、こちらは寸法も異なり節も揃っていない。守破離における「離」の境地。技術の向き先を徹底的に釣りにフォーカスした、和竿の新しい地平が見える一本だ。最高。",
    ],
    scene: "ある竿の紹介文として書いた原稿から",
    acts: ["wazao"],
  },
  {
    id: 130, date: "2023-10-31", theme: "fishing", alsoThemes: ["muda"], kind: "written",
    text: [
      "魚がいない。いるのかもしれないけど、全然釣れない。一日山を練り歩いても、出会えるのはせいぜい一匹か二匹。そんな時に自分ふと右手を見ると、ピッキピキのハイスペックなカーボンロッドがサングラス越しにも眩しい。眩しすぎ。",
      "（中略）魚に勝ちすぎてしまうのは味気ない。魚との出会いをもっと濃厚な体験にしたい。初心者のくせにそんなことを思った。いや、初心者だからこそ、そう思ったのかもしれない。",
      "魚と長く接するには、その出会いをスペシャルなものにするには、もっと魚と対等になる必要がある。勝つのではない、負け気味がいいんだ。それでいながらゲームを破綻させてはいけない。（後略）",
    ],
    scene: "和竿の活動をまとめる冊子のために書いた原稿から",
    note: "和竿と出会った時のこと。「負け気味の釣り」という言い方の、もとになった体験。",
    acts: ["wazao"],
  },
  {
    id: 131, date: "2023-10-31", theme: "fishing", alsoThemes: ["make"], kind: "written",
    text: [
      "自然界に存在する竹は、元々、強くしなやかである。風に吹かれ、雨に打たれても負けない。竹は初めから完成されている。しかし、一本の和竿は必ずしも一本の竹から作られるわけではない。これは人間側の意志に起因する。「もっと小さな魚を釣りたい」「携帯するのに便利にしたい」。和竿作りとは、こうした目的に応じて、異なる複数の竹を一本に紡ぎなおす作業なのである。職人は、人の願いに答えつつ自然を再構築するような作業を行っているといえる。人と自然の繋ぎ手としての竿師。（後略）",
    ],
    scene: "和竿の活動をまとめる冊子のために書いた原稿から",
    acts: ["wazao"],
  },
  {
    id: 132, date: "2023-10-31", theme: "fishing", alsoThemes: ["make"], kind: "written",
    text: [
      "以前は釣りが好きではなかった。なんなら嫌いだったくらい。魚を釣って、それでなんなのだろうという疑問があった。食べるために釣る、というのはまだ理解ができる。しかし逃がすことを前提に釣る、という行為は一体どういった目的意識によるものなのだろう。",
      "（中略）北海道と渓流に出会ったことで、全てが変わった。釣りという行為の多様さを知ることができた。釣りとは仮説検証の連続であり、プロセスに価値がある。釣り人は魚を通して、各々何か別のものを追っている。",
    ],
    scene: "和竿の活動をまとめる冊子のために書いた原稿から",
    acts: ["wazao"],
  },
  {
    id: 133, date: "2023-10-31", theme: "unmeasured", alsoThemes: ["body", "fishing"], kind: "written",
    text: [
      "触れ合う魚と自然も多様。鮭・鱒の生き物としての美しさ、命のサイクルの荘厳さ。鬱蒼とした森の中、どこまでもなだらかに流れる湿原渓流に竹竿を持って立つ。人智を越えたどうしようもなく大きな存在に畏怖し、目的すら忘れる。そこで出会ったアメマスは何かを語るわけではなく、僕達は今日も別れを告げることしかできない。",
      "人の歴史は、世界を切り取り把握する歴史。手中にできないものがあるというのは、幸福なことなのかもしれない。",
    ],
    scene: "和竿の活動をまとめる冊子のために書いた原稿から",
    note: "北海道の湿原の渓流で、和竿を試す釣りについて。",
    acts: ["wazao"],
  },
  {
    id: 134, date: "2023-10-31", theme: "body", alsoThemes: ["local", "talk"], kind: "written",
    text: [
      "世界の情報を整理するといったGoogle殿。彼らが整理しきれていない、アジアの隅の島国の、そのまた隅っこのお話。そんな情報にアクセスするためには運転免許証は必須です。情報の取得量と走行距離は比例します。IT業界に身を置いてきた我々が言うのだから間違いありません。だから今日も、北へ南へ東へ西へ。道路を作ってきてくれた先人達に感謝の正拳突きをしながら、ひたすらに足で稼ぐオールドスタイル。",
      "尋ねる先は僕達の何回りも年齢を重ねた大先輩。全国各地でひっそりと、宝物を守り続けた僕達のヒーロー。その場所でその人に聞くことでしか知り得ない口伝は宝石。時にはすでにお家ごとなくなっていたり、お会いするのも叶わないこともあります。全ての出会いに猶予なんてありません。いつだって待ったなしの状況を駆け抜けるために、アクセルを踏み続けるのみなのです。",
    ],
    scene: "和竿の活動をまとめる冊子のために書いた原稿から",
    note: "各地の職人を訪ねて、話を聞くことについて。",
    acts: ["wazao"],
  },
  {
    id: 135, date: "2023-11-02", theme: "talk", kind: "written",
    text: [
      "ジジイ好きだからジジイならもっと会いたい",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 136, date: "2023-11-11", theme: "talk", alsoThemes: ["make"], kind: "written",
    text: [
      "多分他の人の口でどう語らせたいか　あいつらはこういうもんだよって言えるようにしてほしい　実よりもどうありたいかでもいいと思う",
    ],
    scene: "仲間とのチャットで",
    note: "チームの名乗り方を、仲間と考えていて。",
  },
  {
    id: 137, date: "2023-11-15", theme: "ryugi", alsoThemes: ["work"], kind: "written",
    text: [
      "仕事の話だけして遊ばないとは何事だ",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 138, date: "2023-12-11", theme: "work", alsoThemes: ["talk"], kind: "written",
    text: [
      "（前略）我らは止まり木　自由に放浪して好きなときに帰ってくればいいよ",
    ],
    scene: "仲間とのチャットで",
    note: "仲間との関わり方について。",
  },
  {
    id: 139, date: "2024-01-01", theme: "muda", alsoThemes: ["fishing"], kind: "published",
    text: [
      "竹竿片手にずいぶん遠いところまで来てしまった感がある。経済合理性の無い活動。数えきれないほどにそう言われてきた。もはや褒め言葉だと思えるようになってきている。麻痺してしまったわけでも、自暴自棄でもないと言わせてもらおう。そんな活動にこそ未来へのヒントがあると、今は確信しているからだ。",
      "ここまで来ると、もはや我々は魚を追っているようで追っておらず、竿を売っているようで売っていないのだと、自覚し始める。それでは、WAZAO-IPPONとは。釣りは手段で、和竿は旗。我々日本人が大切ななにかをどこかに置いてきてしまったのだとしたら、それを釣り集めて一本に繋ぎたい。",
    ],
    source: { label: "WAZAO-IPPONについて（WAZAO-IPPONの公式サイト）", href: "https://wazao-ippon.com/editorials/about-wazao-ippon" }, by: "person",
    note: "2023年の秋に、活動をまとめる冊子の冒頭として書いた文。「7つの考え方」の01（No.073）のもと。",
    acts: ["wazao", "editorials"],
  },
  {
    id: 140, date: "2024-01-10", theme: "make", alsoThemes: ["fishing"], kind: "written",
    text: [
      "釣具メーカー各種にしろ草木などにしろ「自然」みたいなテーマの空間は見飽きているので、なにかもう一つテーマをかけあわせたい",
    ],
    scene: "仲間とのチャットで",
    note: "釣りの催しに出す、展示の作りを考えていて。",
    acts: ["wazao"],
  },
  {
    id: 141, date: "2024-01-17", theme: "fishing", alsoThemes: ["muda"], kind: "written",
    text: [
      "魚に負けたい　もっと対等になってみたくない？負け気味の釣り　釣れない釣りを楽しむ　これは漁じゃない",
    ],
    scene: "仲間とのチャットで",
    note: "釣りの催しで、何を打ち出すかを書き出したメモ。",
    acts: ["wazao"],
  },
  {
    id: 142, date: "2024-02-16", theme: "ai", alsoThemes: ["fishing"], kind: "written",
    text: [
      "流石にもう釣りしてるぐらいが人間の仕事として正しい",
    ],
    scene: "仲間とのチャットで",
    note: "動画をつくるAIの発表を見た直後に。",
  },
  {
    id: 143, date: "2024-07-03", theme: "ryugi", kind: "written",
    text: [
      "キセル吸ってたら職質された　刻みタバコとキセルの歴史、燕三条の産業文化について教えてあげた",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 144, date: "2024-07-10", theme: "body", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "みんなグローバルで戦ってるので私は国力を高める　国力＝筋力",
    ],
    scene: "ひとりごとのチャットに",
  },
  {
    id: 145, date: "2024-07-18", theme: "local", alsoThemes: ["unmeasured"], kind: "written",
    text: [
      "（前略）奈良文化財研究所の全国遺跡報告総覧がすごい。埋蔵文化財の発掘調査報告書がデジタルアーカイブされててローカルのマイナーカルチャーにいとも簡単に到達できる。いままでの苦労はなんだったのかレベルで一気に文献ディグれる。すごい。",
    ],
    scene: "仲間とのチャットで",
    note: "土地の歴史を調べていて。",
    acts: ["wazao"],
  },
  {
    id: 146, date: "2024-08-19", theme: "fishing", alsoThemes: ["local"], kind: "written",
    text: [
      "山形の文化人達はみんな庄内竿を愛しているすよ　そういう風土がある珍しい地域",
    ],
    scene: "仲間へのメッセージで",
    note: "庄内竿の土地を訪ねて。",
    acts: ["wazao"],
  },
  {
    id: 147, date: "2024-09-12", theme: "local", alsoThemes: ["make"], kind: "written",
    text: [
      "破格で買えると思うから毎年全部買い取って集めて岩槻でバーニングマンみたいな新しい祭りを主催したい",
    ],
    scene: "仲間とのチャットで",
    note: "芸術大学の学園祭の、大きな作品を見て。",
  },
  {
    id: 148, date: "2024-09-13", theme: "unmeasured", alsoThemes: ["ai"], kind: "written",
    text: [
      "（前略）過去の情報はこの時点で一意なオブジェクトとしてみなせるようにしておくのとか良さそう。情報のヴィンテージ化",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 149, date: "2024-11-13", theme: "fishing", alsoThemes: ["make"], kind: "written",
    text: [
      "目的の設定が竿一らしいよね、という状態にありたい。釣るのが目的として見えない工夫が結構必要。新しい価値観を提示するものになってる必要はある　釣るために強いギアを使ってとか最新のワームアイテム使って、みたいになると結局今の釣り業界の価値観から出られないから",
    ],
    scene: "仲間とのチャットで",
    note: "釣りを題材にしたゲームの案を話していて。「竿一」は、WAZAO-IPPONのこと。",
    acts: ["wazao"],
  },
  {
    id: 150, date: "2024-11-19", theme: "make", kind: "written",
    text: [
      "染めの段階で境界をなくす　全ては一つ　マーブリングにはその思想があると思う",
      "模様より水なんだよな大事なのは",
    ],
    scene: "仲間とのチャットで",
    note: "箱の模様を何にするかの話で。",
    acts: ["wazao"],
  },
  {
    id: 151, date: "2024-12-06", theme: "ryugi", kind: "written",
    text: [
      "小さな子供ふたりがお母さんに買ってもらってる現場にでくわして　心が死んだ　俺には買えないよ　大切そうに2パック握りしめてた",
    ],
    scene: "仲間とのチャットで",
    note: "カードの箱を買い集めて、店を回っていた夜。",
  },
  {
    id: 152, date: "2024-12-12", theme: "make", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "ふと我に返った　時間の無駄だわ　もうやめだ（中略）コンテンツを消費してる場合ではない　生み出さないやつは死人だ",
    ],
    scene: "仲間とのチャットで",
    note: "夜中に動画を見続けていたと気づいて、自分に向けて。",
  },
  {
    id: 153, date: "2024-12-12", theme: "ryugi", alsoThemes: ["muda"], kind: "written",
    text: [
      "お金の無駄はいいけど時間の無駄は許さない",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 154, date: "2024-12-28", theme: "muda", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "直筆の手紙と同じジャンルだよね　ラブレターみたいな",
      "ルーティンは自分のためのものだから人のためは考えてなかった　初詣にいきたいなとか、年末年始家族と集まるとか、それと並列",
      "個人的にはみんながやってないことをやりたい欲求によるものだと思う、根源的には",
    ],
    scene: "仲間とのチャットで",
    note: "年賀状をなぜ出すのか、と聞かれて。",
    acts: ["nengajo"],
  },
  {
    id: 155, date: "2025-01", theme: "work", alsoThemes: ["talk"], kind: "written",
    text: [
      "ノリの再生産　全部メタメタにしてネタに変える　そして人気者になる",
      "正直、これまでの仕事は能力を買ってもらって得たものという意識が全くない。最低限の下駄は履いているかもしれないけど。スキルで競ったところで50歩100歩。ことコンサルティングについて言えば、高度なスペシャリティの発揮しどこ以外において成果なんて出ることは無いと思ってる。それでも頼ってもらえることがあるのはなぜかを考えた方が良い。",
      "「サイを持ってる」「サウナやってた」「和竿集めてる」「サイタマって叫んでる」「長年のトモダチとなんかやってる」。そういう名刺と、相対する加藤、添野の像がなんか一致するから、それが信頼感になって、あとはノリで期待してもらってるって感じだと思う。",
      "このノリを強化して、結果をリバースエンジニアリングして、再生産できるようにしたい。",
    ],
    scene: "2025年のテーマをまとめた社内の資料から",
    note: "2025年のテーマ「ノリの再生産」。",
    acts: ["company"],
  },
  {
    id: 156, date: "2025-01", theme: "work", alsoThemes: ["make"], kind: "written",
    text: [
      "様々なクライアントに手を変え品を変え、自分達の形を変えて合わせ続けるのはキツイ。パブリックイメージをフィルターに待ち構える形になると期待値ズレを解消できて双方ハッピー。",
      "ネタを磨き、たくさんネタ見せする。能力値やソリューション内容で差別化できないし、しない方がいい。キャラクター/人間性を知ってもらう。フォーカスを置いてもらうのはこっち。そんで相性で仕事をさせてもらう。=メタで売る。",
      "ソリューションの高度化よりも、オペレーションを高度化する方が多分コスパがいい。",
    ],
    scene: "2025年のテーマをまとめた社内の資料から",
    note: "ノリを良くするための、行動の柱から。",
    acts: ["company"],
  },
  {
    id: 157, date: "2025-01", theme: "work", alsoThemes: ["talk"], kind: "written",
    text: [
      "ニンの理解があった。ネタをめちゃくちゃ披露（劇場300回/year in 2024）　ネタとニンが噛み合ったのでビジュも変更（髪型、眉毛、メガネ、服装）　ネタ側に引っ張られ過ぎても駄目。ニンとの不一致感。ネタ側の期待でキャスティングされても平場で活躍できない。",
    ],
    scene: "2025年のテーマをまとめた社内の資料から",
    note: "「ニン」は芸人の言葉で、その人の人柄や持ち味のこと。同じ頃のチャットでは、手本にした漫才の組の名前を挙げている（No.161）。",
    acts: ["company"],
  },
  {
    id: 158, date: "2025-01", theme: "work", alsoThemes: ["talk", "ryugi"], kind: "written",
    text: [
      "ベースそこそこの頭はあって社会性もある。だけど斜に構えていて、批判的。常識を疑い、常識外れなことでも良いと信じれば躊躇なく進んでいく。そうした生き様からくる言動が斬新だったりすることがあるので、一見奇をてらっているようにも見えるが、浮ついたことが嫌いだし、信仰に基づく愚直さがあり、実際は骨太。",
      "毒舌芸人の寄せ集めのような集団。ハイコンテキストで会話ができるのは過ごした年月が培ったグルーブによるもの。この輪をクライアントまで広げて、ネオ・トモダチをつくる。",
      "遊びを遊びでやってない。ガチンコ実験集団。いかに真顔になれるか、そしてその真顔が面白いかが勝負。BIG UPジョジョ、刃牙。",
    ],
    scene: "2025年のテーマをまとめた社内の資料から",
    note: "自分たちがどういう集まりかを書いた頁から。",
    acts: ["company"],
  },
  {
    id: 159, date: "2025-01", theme: "ai", alsoThemes: ["make"], kind: "written",
    text: [
      "最終的にロボをつくる　AIエージェント　サイ坊",
    ],
    scene: "2025年のテーマをまとめた社内の資料から",
    note: "打ち合わせの録音や記録を貯めて使っていく図の、行き着く先に書いた言葉。",
    acts: ["saibo", "voice"],
  },
  {
    id: 160, date: "2025-01-06", theme: "ryugi", kind: "written",
    text: [
      "（前略）弱々しく頑張ろう",
    ],
    scene: "仲間とのチャットで",
    note: "仲間への声かけ。よく使う言い回し。",
  },
  {
    id: 161, date: "2025-01-07", theme: "work", kind: "written",
    text: [
      "今年のテーマ整理中　small mediumカンパニー売却がショットで稼ぐには一番良くてネタ製造発射サイクル回転数が必要　安定して稼ぐにはニンとネタの一致とプレゼンテーションの継続が必要、令和ロマン　この両輪を回す仕組み",
    ],
    scene: "ひとりごとのチャットに",
    note: "「ニン」は芸人の言葉で、その人の人柄や持ち味のこと。この日につくりはじめた資料が、「ノリの再生産」（No.155）。",
  },
  {
    id: 162, date: "2025-01-31", theme: "muda", kind: "written",
    text: [
      "卒展すごいから行ったほうがいい　無駄なことをこんだけ全力でやる人がいっぱいいることに感動",
    ],
    scene: "仲間とのチャットで",
    note: "卒業制作展を見て。",
  },
  {
    id: 163, date: "2025-03-13", theme: "ryugi", kind: "written",
    text: [
      "macの移行は手作業でやる主義",
    ],
    scene: "ひとりごとのチャットに",
  },
  {
    id: 164, date: "2025-03-26", theme: "work", alsoThemes: ["ai"], kind: "written",
    text: [
      "（前略）頭の良さとか緻密さとかそんなものは不用　これまでまともに積み上げた10年間は泡となったと認めるしかない　いかに早く気持ちの世界にシフトするかが大事",
    ],
    scene: "仲間とのチャットで",
    note: "ある記事を読んで、仕事について。",
  },
  {
    id: 165, date: "2025-03-26", theme: "ryugi", kind: "written",
    text: [
      "尊敬を持って中指を立てない限り　ただのバカか偽物",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 166, date: "2025-04-07", theme: "muda", kind: "written",
    text: [
      "意味を取り戻す　むだをとりもどす",
    ],
    scene: "ひとりごとのチャットに",
    note: "動画を見て、ひとこと。",
  },
  {
    id: 167, date: "2025-04-08", theme: "ryugi", kind: "written",
    text: [
      "ナルシストじゃなくてロマンチストでありたい　美意識高くありたいけどエスプリも効かせたい",
    ],
    scene: "ひとりごとのチャットに",
  },
  {
    id: 168, date: "2025-04-17", theme: "ai", alsoThemes: ["muda"], kind: "written",
    text: [
      "（前略）己の言いたいことを構造化させる　構造化させたやりたいことをベースにプロンプトを構築する　で命令する　するとAIから私への命令がくる　最強になる　このループ",
      "死ぬほどディグリ続ける　その螺旋の向こうに最強がある　2度と仕事をしない世界へ　人間の生産性が100点満点中100に近づき、臨界点を越えて0になる　そのための活動（中略）人間の生産性を0にするためにAIをｄｉｇる",
    ],
    scene: "ひとりごとのチャットに",
    note: "AIの使い方を、ひとりで実況していた深夜。",
  },
  {
    id: 169, date: "2025-04-17", theme: "ai", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "（前略）なんでも聞いてよ　今週までは最強だから　来週また新人になる",
    ],
    scene: "ひとりごとのチャットに",
    note: "AIの進み方の速さについて。",
  },
  {
    id: 170, date: "2025-04-17", theme: "ai", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "（前略）一期一会の発見狙い　発見、程度にインプットを抑えるのがコツ（中略）山の全貌を知ろうとしてはいけない　美しい眼の前の花に心奪われ、愛でるべし",
    ],
    scene: "ひとりごとのチャットに",
    note: "動きの速いAIの情報を、どう追うかについて。",
  },
  {
    id: 171, date: "2025-04-17", theme: "ai", kind: "written",
    text: [
      "AIループの中に媒介している存在、それが僕　という状態を目指している　潮目に浮かぶだけの存在になる　祈りを込めて月を眺めるだけ",
    ],
    scene: "ひとりごとのチャットに",
  },
  {
    id: 172, date: "2025-04-17", theme: "ai", alsoThemes: ["muda"], kind: "written",
    text: [
      "AIをディグリ続ける作業とは、自分の価値を否定する行為　自傷行為であります（中略）ここに神話が生まれて、人は初めて感動できる　情報や考えに価値はない　神話をつくるしかない",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 173, date: "2025-04-17", theme: "ai", alsoThemes: ["muda"], kind: "written",
    text: [
      "花に水をあげることで喜べるのが人間だもんな　早く全ての業務から解き放ってあげないとかわいそう",
    ],
    scene: "ひとりごとのチャットに",
  },
  {
    id: 174, date: "2025-04-20", theme: "ai", alsoThemes: ["talk"], kind: "written",
    text: [
      "AI課金勢としてちゃんとノウハウや気づきは外に出してほしい、これが大事　そしてそれもまたAIに食わせるタネになるので",
    ],
    scene: "仲間とのチャットで",
    note: "仲間への呼びかけ。",
  },
  {
    id: 175, date: "2025-04-22", theme: "ai", kind: "written",
    text: [
      "すごいこと言ってきすぎてうそなのか本当なのかが判定できない　利用できる対象ではなくなってしまった　フリーで考えさせると広く深く考えるから自分の想像力の域を軽く超えてしまう",
    ],
    scene: "ひとりごとのチャットに",
    note: "新しいAIのモデルを使ってみて。",
  },
  {
    id: 176, date: "2025-04-29", theme: "ai", kind: "written",
    text: [
      "未来から振り返ると、人間の自己理解を深めるタームになってるのかも",
    ],
    scene: "仲間とのチャットで",
    note: "AIの時代を、どう見るかについて。",
  },
  {
    id: 177, date: "2025-04-29", theme: "ai", alsoThemes: ["make"], kind: "written",
    text: [
      "論理的思考のコストがゼロになったので論理的思考がこんまり的宗教フェーズにいく　メディテーション的効果をもとめメソッドをなぞることで、気持ちいいよね！を得るための体験　それが論理的思考",
    ],
    scene: "ひとりごとのチャットに",
  },
  {
    id: 178, date: "2025-05-08", theme: "unmeasured", alsoThemes: ["ai"], kind: "written",
    text: [
      "なんなら常設ピンマイクとレコーダーを付けて生活する実験をしたい　24時間付けっぱでいいマイク　ウェアラブルデバイス的に付けてられるマイク　すべての発言を押さえて全部obsidianに格納するのを自動化　音声がすべての源泉、それ以外で人が動くことはない、という仮説に基づいてワークフローを設計する　音声入力をいかにおさえていけるか　音さえ取れてしまえばデータ整形→運用はいかようにでもなる",
    ],
    scene: "仲間とのチャットで",
    note: "いつも録音しながら暮らす、という実験の構想。日々の会話の記録は、この年の秋から残っている。",
    acts: ["voice"],
  },
  {
    id: 179, date: "2025-05-08", theme: "make", alsoThemes: ["ai"], kind: "written",
    text: [
      "（前略）階層構造からの脱却。人間は3次元的に情報処理をしようとするけれども、それはぶっちゃけ得意じゃないということで、もう諦める。ある意味、平面に全てをマッピングできるような考え方にシフトする。（中略）",
      "平面に全てをマッピングするについてだけど、これまでだと記憶容量を多く使わなければいけないから難しかったし、そこに対しての検索性や情報の再利用性を担保するのがすごく難しかった。そこがもう高度化されてしまったので、AIによってもはやその制約がないということは、そもそも二次元に戻りましょうっていうのは当たり前。",
    ],
    scene: "仲間とのチャットで",
    note: "情報の持ち方について。",
  },
  {
    id: 180, date: "2025-05-08", theme: "ai", alsoThemes: ["make"], kind: "written",
    text: [
      "記憶や処理できるキャパシティって土地に依存。広い土地に戸建てばっか並んでると管理運用が難しいから都市を局所集中させて人口を局所集中させて建物も縦に伸ばすっていうのがこれまで土地がない中での合理性だった。広大な土地が出来上がったんだからもうその必要はない　人間の宇宙進出トピックとAIの登場による知性の拡大、近しいものを感じてしまう",
    ],
    scene: "仲間とのチャットで",
    note: "AIを、広い土地にたとえて。",
  },
  {
    id: 181, date: "2025-05-15", theme: "ryugi", alsoThemes: ["body"], kind: "written",
    text: [
      "自分にとってカロリー高いなぁと思うアクションって何かなぁと考えると、例えば後ろめたさがあるとか、引け目を感じてるとかそういうケースの物事",
      "SNSの投稿とかやってる時はまぁいいんだけど、1回止めるともう何もできなくなるとか　釣りも同じでずっと行ってる時は行き続けられるんだけど、1回行かなくなるとパッと行かなくなってしまう　サウナも同様はまってる時は毎日行き続けてたけど、1回行かなくなるとなんだか情報見るのも鬱陶しいしって言う状況になる",
      "同じメカニズム感はあります　ただ、俺の場合は、価値を取り逃してしまったみたいな状況が嫌いで、1回それをすると逃げちゃう　だから、わりかし動きが早いし、のめり込んだときに深度が深いんだと思う",
    ],
    scene: "仲間とのチャットで",
    note: "何が億劫になるか、という雑談で。",
  },
  {
    id: 182, date: "2025-05-20", theme: "muda", alsoThemes: ["fishing"], kind: "written",
    text: [
      "儲からないことしてますわな、和竿　して、今後は儲からないことが儲かる時代だから、儲かることってことでいいとも言えるのか",
    ],
    scene: "仲間とのチャットで",
    acts: ["wazao"],
  },
  {
    id: 183, date: "2025-05-21", theme: "ai", alsoThemes: ["muda"], kind: "written",
    text: [
      "（前略）楽っていうか暇になりすぎて、暇つぶしの仕事も失って、悲惨な世の中になりますよね。そんな未来に興奮します。",
    ],
    scene: "仲間とのチャットで",
    note: "深夜の店でテレビの取材を受けて、AIで便利に、楽になりますね、と聞かれた時の答え。本人が書き残したやりとりから。",
  },
  {
    id: 184, date: "2025-05-21", theme: "ai", alsoThemes: ["muda"], kind: "written",
    text: [
      "AIの逆サイドの活動はしっかりと力入れていかなきゃいけない。AIうんぬんの話だけしてると死ぬ五十歩百歩の世界が必ずくる。（中略）",
      "AIの話しかできないと、もうそれはAIのことわかってないみたいなことになる。AIをわかっているということは、すなわちアフターAIの世界を見据えてその時の新しい生産活動、AIと逆サイドの行動できていることで証明するしかない。まぁ正解はAIにディープダイブする、非生産的な生産活動も全力でやる、両方やる。これしかもう生きるすべなし",
      "（中略）私は今日は越生町に珍スポットの取材ロケに行ってきました　これがアフターAIの世界です",
    ],
    scene: "仲間とのチャットで",
    note: "仲間への呼びかけ。",
  },
  {
    id: 185, date: "2025-05-22", theme: "unmeasured", alsoThemes: ["ai"], kind: "written",
    text: [
      "何かがしたいときに何かができるようになる、という思想",
      "とにかくあらゆるデータをゴミにせずに蓄積して、組織や人、プロジェクト、仕事の仕方、そういったコンテキストとして用意しておく。",
      "最終的にAIが全部それを食えば、組織だったり人の振る舞いを再現したり、それを元にした新しいアウトプットを出したりということができるようになることを前提に考えている。",
      "いかにパーソナライズされた、組織にオリエンテッドしたコンテキストを整理・蓄積できるかが勝負。",
    ],
    scene: "ひとりごとのチャットに",
    note: "記録を全部ためる仕組みを、つくりながら。",
    acts: ["voice"],
  },
  {
    id: 186, date: "2025-05-22", theme: "ai", kind: "written",
    text: [
      "結局個性が素直に反映されるよなともう　AIは写し鏡",
    ],
    scene: "仲間とのチャットで",
    note: "AIの出したものを見て。",
  },
  {
    id: 187, date: "2025-05-23", theme: "work", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "（前略）かつぐもんかつぎきるのがスタンスのサイタマだから",
    ],
    scene: "仲間とのチャットで",
  },
  {
    id: 188, date: "2025-05-26", theme: "ai", alsoThemes: ["make"], kind: "written",
    text: [
      "大事なのはAIにメタ認知してもらうこと。（中略）プレイヤーとして働いてもらった後は、今度はメタの役割。メタで把握してもらって監督するという立場をAIに与える。このループです。基本です。そうだよ、メタで考えるっていうことをさせる時に、一番マッチした振る舞いが図解　これは人間でも一緒だよ",
    ],
    scene: "仲間とのチャットで",
    note: "仲間に、AIの使い方を話して。",
  },
  {
    id: 189, date: "2025-05-26", theme: "body", alsoThemes: ["ai"], kind: "written",
    text: [
      "あまりハマりすぎると持っていかれて朝になるから　見切りつけて出しちゃうのも受肉体として大事だよ",
    ],
    scene: "仲間とのチャットで",
    note: "AIとの作業に沈みがちな仲間へ。",
  },
  {
    id: 190, date: "2025-06-12", theme: "body", alsoThemes: ["ai", "fishing"], kind: "written",
    text: [
      "これからの時代は、3ジャンル　AI、マインドフルネス、ボディ　マーケティング、IT、コンサルティングその他諸々のビジネスカテゴリーは、全部AIの傘の下　釣りはマインドフルネス、ボディの上の傘になる　竿一はマインドフルネス、ボディの傘としてのブランド　マインドフルネス、ボディのための小要素として、祭り、長距離ドライブ、祈りの時間",
    ],
    scene: "ひとりごとのチャットに",
    note: "「竿一」は、WAZAO-IPPONのこと。",
    acts: ["wazao"],
  },
  {
    id: 191, date: "2025-06-17", theme: "ai", alsoThemes: ["work"], kind: "written",
    text: [
      "複数の階層の作業者の心理を把握して、チームを設計することが今のところのAIに対する人間の役割です",
    ],
    scene: "仲間とのチャットで",
    note: "AIへの指示の出し方を話していて。",
  },
  {
    id: 192, date: "2025-07-23", theme: "make", alsoThemes: ["ryugi"], kind: "written",
    text: [
      "説明したがってる感じはダサい　やるなら説明しすぎなぐらい説明し切る",
    ],
    scene: "仲間とのチャットで",
    note: "見せ方について。",
  },
  {
    id: 193, date: "2025-07-29", theme: "ai", alsoThemes: ["body", "muda"], kind: "written",
    text: [
      "手工芸、職人技と呼ばれる機械の到来によっても淘汰されなかった、淘汰されず価値として残り続けたものに注目する。（中略）筋肉というものが無価値になった時代にオリンピックが生まれ、マッスルバーやボディービルディングが生まれたように、知性の領域においても同様の進化が起きる。",
    ],
    scene: "仲間とのチャットで",
    note: "AIに整理を頼むために話した、長い依頼文の一部。",
  },
  {
    id: 194, date: "2025-08-20", theme: "body", alsoThemes: ["unmeasured", "ai"], kind: "written",
    text: [
      "（前略）すべてのニュースの文脈や空気感はオフラインにあると考えており、そういったものを拾い集める活動、ある意味社会学者や歴史学者、文化人類学者、考古学者がフィールドワークによってなしてきたことと近い気もする。",
      "（中略）現場主義っていうのが、いっそう加速していくし、価値が高まる　ハードウェアソフトウェアの技術の流れと、現場主義型のジャーナリズムフィールドワーク気質っていうのは、かなり親和性が高い時代になってきてる、この波には絶対にのりたい",
    ],
    scene: "仲間とのチャットで",
    note: "これからやりたいことの見立てから。",
  },
  {
    id: 195, date: "2025-08-20", theme: "unmeasured", alsoThemes: ["muda", "ai"], kind: "written",
    text: [
      "（前略）合理化された社会的な行動は単純。仕組みだから正解がある程度決まってるし汎用化が可能。aiの力で複雑性が高く再現性がない行動に焦点を当てて人間や人間を取り巻く環境の本質を解明していけるのがこれから。非合理、無意味に価値をかんじるという源泉がなんなのか、なぜそう感じるのか。技術の進歩により自分でもわかるようになってきた気がする",
    ],
    scene: "仲間とのチャットで",
    note: "身につける機械で、何を記録するかの話で。",
    acts: ["voice"],
  },
  {
    id: 196, date: "2025-08-27", theme: "fishing", alsoThemes: ["ryugi", "body"], kind: "written",
    text: [
      "やっと気づいて良かった　これがメタ認知　メタ認知によって自分の行動の意味がつながって　理由がわかった　カメをなぜ飼ってたのか　ピラニアをなぜ飼ってたのか　なんで釣りをしてたのか",
      "水槽の中の生き物として観察　科学の基礎、観察　ジャーナリストである我はなにをジャーナルするのか？それは己　常に自己に問い続ける、それが人生　外に問うているようで、それは自分に対して問うているに過ぎない　それが人生",
    ],
    scene: "仲間とのチャットで",
    note: "明け方に、なぜ生き物を飼い、釣りをしてきたのかに気づいた、という書き込み。",
  },
  {
    id: 197, date: "2025-09-06", theme: "fishing", kind: "written",
    text: [
      "麺に無理をさせない島原のうどん出されて　魚に無理をさせないわざおの釣りの話をした",
    ],
    scene: "仲間とのチャットで",
    acts: ["wazao"],
  },
  {
    id: 198, date: "2025-10-10", theme: "body", alsoThemes: ["make"], kind: "written",
    text: [
      "（前略）センスとは何かというと、質量のある体験をいかに積み重ねたか。質量のある経験の総量がセンスとイコール。じゃあ、質量って何っていう話でいくと、やっぱりそれは頭の中で考えた、意識下で獲得したような知性や考えではなくて、身体に刻まれた、肉に刻まれた、骨に刻まれた、そういう記憶の話。",
      "（中略）その美学、伝統工芸の職人さんとか日本の職人的な文化っていうのは、そういう身体的知性によって積み重なったものだから、非常に日本的っていうことも言えると思う。",
      "（中略）脳に刻むのではなく身体に刻んできたものが美しいってことなんだろうな　石と一緒",
    ],
    scene: "仲間とのチャットで",
    note: "仕事の仲間に向けて話した、センスについての考え。",
  },
  {
    id: 199, date: "2025-03-18", theme: "work", alsoThemes: ["talk"], kind: "spoken",
    text: [
      "部活だって、そうじゃないですか。全国大会で優勝するために、めちゃめちゃ努力してくれているキャプテンがいる。だけど、新しく入ってきた一年生が、めちゃめちゃいい。それを出すのが組織の勝利につながるなら、やっぱり組織の勝利を目指しますよね。",
      "このチームにとって一番いいことを、迷いなくさせてあげるのがキャプテンの役割だと、キャプテンも思っている。それが、いい組織じゃないですか。",
    ],
    scene: "店づくりの打ち合わせで",
  },
  {
    id: 200, date: "2025-03-26", theme: "muda", alsoThemes: ["work"], kind: "spoken",
    text: [
      "無駄なあがきみたいなものに、価値を見出す時代でもあるかな、という気がしていて。",
      "自分たちは、社会的な技術をいかに高めるか、というところで、サラリーマンとして東京で働いてきた。でも、そこで抜きん出るとか、横並びになった時に自分なりの価値を出すのは、やっぱり難しい。今後、もっとそういう世の中になっていく。その時に、やる意味のなさそうなことに、いかに没頭できるか。それが人間の価値かな、と思って。",
      "結果がついてこないのは当たり前、ぐらいの根性でやっておりました。",
    ],
    scene: "工芸の作り手を訪ねた場で",
    note: "和竿の活動を始めた理由を聞かれて。",
    acts: ["wazao"],
  },
  {
    id: 201, date: "2025-04-09", theme: "body", alsoThemes: ["ryugi"], kind: "spoken",
    text: [
      "一貫してますよね。なるべく、生の存在みたいなものに対する憧れ。それなんだな、一番。",
    ],
    scene: "好きなものの話をする中で",
  },
  {
    id: 202, date: "2025-05-02", theme: "work", alsoThemes: ["talk"], kind: "spoken",
    text: [
      "青春を取り戻してるし。中高時代は、周りを見て、それよりもう一個先に成長したい、上に行きたい、というのが、もっとピュアだった。そういうことができる環境は、大人になると、ないかもしれない。",
      "SNSやニュースで目にする人を比較対象にするんじゃなくて、比較対象にすべきは、仲間かもしれない。それで切磋琢磨ということをちゃんとできるのは、本当に稀有なのかもしれない。",
      "根底に、見下しようがない、というのがあるから、いいのかもしれない。",
    ],
    scene: "仲間との月に一度の面談で",
    note: "友達どうしで面談をすることを、振り返って。",
  },
  {
    id: 203, date: "2025-05-02", theme: "work", alsoThemes: ["ryugi"], kind: "spoken",
    text: [
      "自分を、どれだけスクラップアンドビルドできるか。気持ちのいい場所に居続けない、ということも、同時に大事だったりする。気持ちのいい場所、効率のいい場所に居続けると、どんどん老害になっていく。それもバランスだと思う。居心地がいいだけで居続けない、ということも、同じぐらい大事。",
    ],
    scene: "仲間との月に一度の面談で",
  },
  {
    id: 204, date: "2025-05-02", theme: "ryugi", alsoThemes: ["talk"], kind: "spoken",
    text: [
      "ノーと言いたいから。べつに、ノーと言いたくて生きてるわけじゃないけど。それは、大事なカードとして取っておく、という考え方なのかもしれない。",
    ],
    scene: "仲間との月に一度の面談で",
  },
  {
    id: 205, date: "2025-05-02", theme: "body", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "フットワーク軽く、生きていきましょう。AI時代にフットワークをなくしたら、もう、人間の生きてる意味がないから。",
    ],
    scene: "仲間との月に一度の面談で",
    note: "遠くへ釣りに行くと決めた時に。",
  },
  {
    id: 206, date: "2025-05-02", theme: "unmeasured", kind: "spoken",
    text: [
      "もう、息をするように、音声だけは押さえるように生きてます。音声さえ押さえておけば、全部なんとかなるんで。",
    ],
    scene: "仲間との月に一度の面談で",
    acts: ["voice"],
  },
  {
    id: 207, date: "2025-05-02", theme: "local", alsoThemes: ["work"], kind: "spoken",
    text: [
      "スタジオと付けているのは、撮影スタジオのイメージじゃなくて。自分たちが中高時代に遊んでいた場所が、音楽スタジオだったから。遊び場、という意味合いで、スタジオと付けている。",
    ],
    scene: "仲間との企画の打ち合わせで",
    note: "会社の名前の「スタジオ」について。",
    acts: ["company"],
  },
  {
    id: 208, date: "2025-05-02", theme: "unmeasured", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "いろんなものには基準を存在させることができるけど、味覚には結局、基準を用意できない、という話がある。これは非常に人間的だな、と思って。",
      "基準を持てる物事は、論理的、合理的に処理できる物事だと思う。それらの領域が全部AIに代替されていくと考えると、基準を持てない領域が、人間に残されたものかな、と思う。",
    ],
    scene: "仲間との企画の打ち合わせで",
    note: "大河内正敏の本『味覚』の、書き出しの話から。",
  },
  {
    id: 209, date: "2025-05-14", theme: "muda", alsoThemes: ["work"], kind: "spoken",
    text: [
      "社会が行き詰まっている感じがあったから、全く関係ない、意味のなさそうなことをやろうよ、と思っていて。とりあえず器をつくる。器をつくったら、みんなも何かやるんじゃないの、と。みんなの器になりましょう、みたいな。",
    ],
    scene: "会社のことを聞かれて話す場で",
    note: "会社をつくった理由を聞かれて。",
    acts: ["company"],
  },
  {
    id: 210, date: "2025-05-14", theme: "local", alsoThemes: ["make"], kind: "spoken",
    text: [
      "何かをつくった、というんじゃなくて。もともと存在する考え方に、名前を当てた、みたいな状態。名前をつくった瞬間に存在しました、じゃなくて、存在はしていた。",
    ],
    scene: "会社のことを聞かれて話す場で",
    note: "スタジオサイタマという名前について。",
    acts: ["company"],
  },
  {
    id: 211, date: "2025-05-14", theme: "make", alsoThemes: ["local"], kind: "spoken",
    text: [
      "サウナの時に、サイをモチーフにしたキャラクターのサイ坊が生まれて。サイ坊が勝手に一人で走っていたら、それに引っ張られる形になっていった。俺らが、後からついていってるだけなんだよね。",
    ],
    scene: "会社のことを聞かれて話す場で",
    acts: ["saibo", "sauna"],
  },
  {
    id: 212, date: "2025-05-14", theme: "work", alsoThemes: ["local"], kind: "spoken",
    text: [
      "スタートアップやベンチャーの界隈に、業界として頭打ち感があるな、と考えて。ガラッと意識を変えて、全く関係ないことをしたい、と思ったのがきっかけ。スタジオサイタマをやろうと踏ん切りがついたのが、2019年でした。",
    ],
    scene: "会社のことを聞かれて話す場で",
    acts: ["company"],
  },
  {
    id: 213, date: "2025-05-14", theme: "muda", alsoThemes: ["local"], kind: "spoken",
    text: [
      "まず一番は、人間はもっと無駄なことをしたほうがいい、と思っている。",
      "職人の手仕事とか、ローカルの忘れ去られていく文化や記憶は、経済合理性の中では利益をもたらさないものになって、どんどん縮んでいく。でも、経済的に利益をもたらさないものが、全部淘汰されてよかったんだっけ、という問いは残したほうがいい。そういう問いの中に、人間の豊かさみたいなものがあるはずだと思っている。",
    ],
    scene: "会社のことを聞かれて話す場で",
    note: "会社が目指すことを聞かれて。和竿の活動を例に。",
    acts: ["company", "wazao"],
  },
  {
    id: 214, date: "2025-05-14", theme: "ai", alsoThemes: ["muda"], kind: "spoken",
    text: [
      "経済的な豊かさのほうは、AIの側に任せる。あとは、人間が人間として豊かに生きる、精神的な豊かさのほうに伸びていくべきだし、そうできる環境に導きたい。自分たちも、そうなりたい。",
    ],
    scene: "会社のことを聞かれて話す場で",
    acts: ["ai"],
  },
  {
    id: 215, date: "2025-05-14", theme: "work", alsoThemes: ["ryugi"], kind: "spoken",
    text: [
      "普通に仕事したくない、っていうのがあります。",
    ],
    scene: "会社のことを聞かれて話す場で",
  },
  {
    id: 216, date: "2025-05-14", theme: "work", alsoThemes: ["make"], kind: "spoken",
    text: [
      "リスクを、リスクじゃなくする、ということなんだと思っている。",
    ],
    scene: "会社のことを聞かれて話す場で",
    note: "会社が、お客さんに何をできるかを聞かれて。",
  },
  {
    id: 217, date: "2025-05-14", theme: "ai", alsoThemes: ["work"], kind: "spoken",
    text: [
      "これからは、人間の数を増やすことと、スケールが、直結しない。全然関係ない話になってくると思っている。",
    ],
    scene: "会社のことを聞かれて話す場で",
  },
  {
    id: 218, date: "2025-05-23", theme: "ai", alsoThemes: ["ryugi"], kind: "spoken",
    text: [
      "自分は、追い込まれないと動かないんです。AIには、絶対に深く潜りたい。だったら、追い込まれる環境が必要だな、と。このAIに関しては、追い込まないと無理だと思って、追い込まれよう、と。",
    ],
    scene: "AIとの向き合い方を話す中で",
  },
  {
    id: 219, date: "2025-06-19", theme: "unmeasured", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "自然に出てしまうノイズを、いかに今、残しておくか。それができる時間は、たぶん今しかない。無条件に「人間が書いたよね」と言ってもらえる、プレミアがある。だから、今、残さないといけない。",
    ],
    scene: "深夜の打ち合わせで",
    note: "人が書くことと、AIについて。",
  },
  {
    id: 220, date: "2025-07-01", theme: "muda", alsoThemes: ["work", "fishing"], kind: "spoken",
    text: [
      "和竿一本をやっていて思うのは、続けることが全て、という感じがする。それだけで人に話せるし、入ってくる話もある。",
      "そういうことをやっちゃってる、ということが、自己紹介みたいなものだから。",
    ],
    scene: "夜、仲間の相談にのる中で",
    acts: ["wazao"],
  },
  {
    id: 221, date: "2025-07-17", theme: "fishing", alsoThemes: ["muda"], kind: "spoken",
    text: [
      "クラフトマンシップの話も当然できるんですけど、もうちょっと広く捉えると、文化探求としての釣り、みたいなことで、自分たちはやっている。",
      "僕らの釣りの活動は、釣りをほとんどしなくて。だから、キャッチコピーが「なんなら釣れなくてもいい」なんです。",
    ],
    scene: "雑誌の編集者との打ち合わせで",
    acts: ["wazao"],
  },
  {
    id: 222, date: "2026-04-23", theme: "work", alsoThemes: ["ai"], kind: "spoken",
    text: [
      "その時に言っていたのは、「ノリの再生産」という言葉で。ノリって、再生産できる可能性があるよな、と思っていて。",
      "それをやろうと思ったのが、議事ログという仕組み。意思決定のバイブスみたいなものを、メソッドにする。そう言っていたら、AIでできるようになりそうだった。",
    ],
    scene: "夜の会話で",
    note: "2025年のテーマ「ノリの再生産」（No.155）を振り返って。",
    acts: ["voice", "company"],
  },
  {
    id: 223, date: "2026-04-23", theme: "ryugi", alsoThemes: ["work"], kind: "spoken",
    text: [
      "自分の核になっているのは、無理していることは、もう絶対にできない、ということ。",
    ],
    scene: "夜の会話で",
  },
  {
    id: 224, date: "2026-10-26", theme: "work", alsoThemes: ["unmeasured"], kind: "spoken",
    text: [
      "「ノリの再生産」ということを、AIの前から言っていて。",
      "コンサルワークに意味がないんじゃなくて、コンサルワークに潜んでいる価値を、再現できないままにしておくと、意味がない。そこには、確かにある価値があるから、やっているわけで。その価値を、ちゃんと再現性を持たせられる形、誰でも再現できる汎用的な形に変えることで、意味はある。",
    ],
    scene: "深夜、ひとりで話しながら",
    note: "2025年のテーマ「ノリの再生産」（No.155）を振り返って。",
    acts: ["company"],
  },
  {
    id: 225, date: "2026-12-15", theme: "fishing", alsoThemes: ["muda"], kind: "published",
    text: [
      "私たち WAZAO-IPPON は、これを「負け気味の釣り」と呼んでいます。竹の竿は魚に勝ちすぎない。竿全体がしなって魚の力を受け止める分、勝負はいつも少しだけ魚の側に傾きます。その加減が面白いのだと、私たちは考えています。",
    ],
    source: { label: "和竿（わざお）とは（WAZAO-IPPONの公式サイト）", href: "https://wazao-ippon.com/guide/wazao" }, by: "company",
    note: "「負け気味の釣り」は、2021年ごろから使っている言い方。",
    acts: ["wazao", "editorials"],
  },
]

// 外した発言の番号（欠番）。後から同じ番号を別の発言に使わない（前に渡したリンクが、別の発言を指してしまうため）。
const RETIRED: readonly number[] = [37]
// ページの中で、主題のほかに使っている錨。主題の id を、これと同じにしない（発言は k001、取り組みは act-… を使う）。
const RESERVED_ANCHORS = ["main", "activities", "about"]

// データの確かめ。食い違いがあれば、組み立て（build）がここで止まる。
// 組み立ては型の誤りでは止まらない設定なので、番号・日付・主題や取り組みの参照の食い違いは、ここで確かめる。
function check(entries: readonly KangaeEntry[]) {
  const fail = (message: string): never => {
    throw new Error(`考えの記録: ${message}`)
  }
  const unique = (values: readonly (string | number)[]) => new Set(values).size === values.length
  const themeIds: readonly string[] = KANGAE_THEMES.map((t) => t.id)
  const acts: readonly KangaeAct[] = KANGAE_ACTS
  const actIds = acts.map((a) => a.id)
  if (!unique(themeIds)) fail("主題の id が重なっている")
  if (!unique(actIds)) fail("取り組みの id が重なっている")
  for (const id of themeIds) {
    if (RESERVED_ANCHORS.includes(id) || /^k\d+$/.test(id) || id.startsWith("act-")) fail(`主題の id が、ページの中のほかの錨と重なる（${id}）`)
  }
  if (!unique(acts.flatMap((a) => (a.projectSlug ? [a.projectSlug] : [])))) fail("取り組みの projectSlug が重なっている")
  for (const a of acts) {
    if (!a.projectSlug) continue
    if (a.href !== `/projects/${a.projectSlug}/`) fail(`取り組みの projectSlug と href が合わない（${a.id}）`)
    // 発言へ戻るリンクは、自分たちから始めた取り組みのページにだけ出す（取引先の案件のページには出さない）。
    if (!projectBySlug(a.projectSlug)?.own) fail(`取り組みの projectSlug が、自分たちから始めた取り組みのページを指していない（${a.id}）`)
  }
  const seen = new Set<number>()
  for (const e of entries) {
    if (!Number.isInteger(e.id) || e.id < 1 || seen.has(e.id)) fail(`番号が重なっているか、正しくない（${e.id}）`)
    if (RETIRED.includes(e.id)) fail(`欠番にした番号を使っている（No.${e.id}）`)
    seen.add(e.id)
    const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(e.date)
    const [year, month, day] = m ? [Number(m[1]), m[2] ? Number(m[2]) : 1, m[3] ? Number(m[3]) : 1] : [0, 0, 0]
    // その年月に無い日（2月30日など）は、Date が次の月へ送るので、年月日がそのまま返るかで見分ける。
    const real = new Date(Date.UTC(year, month - 1, day))
    if (!m || year < 1900 || real.getUTCFullYear() !== year || real.getUTCMonth() !== month - 1 || real.getUTCDate() !== day) fail(`日付が正しくない（No.${e.id} ${e.date}）`)
    if (!themeIds.includes(e.theme)) fail(`主題が無い（No.${e.id} ${e.theme}）`)
    const also: readonly string[] = e.alsoThemes ?? []
    if (also.includes(e.theme) || !unique(also) || also.some((id) => !themeIds.includes(id))) fail(`ほかに関わる主題が、重なっているか、無い（No.${e.id}）`)
    const used: readonly string[] = e.acts ?? []
    if (!unique(used) || used.some((id) => !actIds.includes(id))) fail(`取り組みが、重なっているか、無い（No.${e.id}）`)
    if (e.text.some((t) => t.trim() === "")) fail(`文が空（No.${e.id}）`)
  }
  for (const lead of KANGAE_LEAD) {
    const e = entries.find((x) => x.id === lead.id)
    if (lead.text.trim() === "" || !e || !e.text.join("").includes(lead.text)) fail(`頭に出す言葉が、発言の文と合わない（No.${lead.id}）`)
  }
  return entries
}

// 日付の順（同じ日付の中は、番号の順）。"2026-12"（月まで）は、同じ月の日付つきの発言より前に来る。
export const KANGAE_ENTRIES: readonly KangaeEntry[] = [...check(ENTRIES)].sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id - b.id))
export const KANGAE_COUNT = KANGAE_ENTRIES.length

// "No.044" の形の番号と、ページの中の錨（#k044）。
export const kangaeNo = (id: number) => `No.${String(id).padStart(3, "0")}`
export const kangaeAnchor = (id: number) => `k${String(id).padStart(3, "0")}`
export const kangaeHref = (id: number) => `${KANGAE_PATH}#${kangaeAnchor(id)}`
// 取り組みごとの発言の一覧の錨（主題の錨と重ならないように、頭に act- を付ける）。
export const kangaeActAnchor = (actId: string) => `act-${actId}`

// "2026-06-15" → "2026年6月15日"、"2024-08" → "2024年8月"、"2019" → "2019年"
export function kangaeDateLabel(date: string) {
  const [y, m, d] = date.split("-").map(Number)
  return `${y}年${m ? `${m}月` : ""}${d ? `${d}日` : ""}`
}

export const kangaeTheme = (id: KangaeThemeId) => KANGAE_THEMES.find((t) => t.id === id)!
export const kangaeEntry = (id: number) => KANGAE_ENTRIES.find((e) => e.id === id)
// その主題の節に載せる発言。
export const kangaeByTheme = (themeId: KangaeThemeId) => KANGAE_ENTRIES.filter((e) => e.theme === themeId)
// ほかの主題の節に載っていて、その主題にも関わる発言。
export const kangaeAlsoInTheme = (themeId: KangaeThemeId) => KANGAE_ENTRIES.filter((e) => e.alsoThemes?.includes(themeId))
// 取り組みに関わる発言。
export const kangaeByAct = (actId: KangaeActId) => KANGAE_ENTRIES.filter((e) => e.acts?.includes(actId))
// 取り組みの個別のページ（slug）に関わる取り組みと、その発言。無ければ undefined。
export function kangaeForProject(slug: string) {
  const act = KANGAE_ACTS.find((a) => "projectSlug" in a && a.projectSlug === slug)
  const entries = act ? kangaeByAct(act.id) : []
  return act && entries.length > 0 ? { act, entries } : undefined
}

// 一覧に出す短い抜き書き（最初の文。長い時は max 字で切って「…」を付ける）。
export function kangaeExcerpt(e: KangaeEntry, max = 34) {
  const first = e.text[0].match(/^[^。？！]*[。？！]?/)?.[0] ?? e.text[0]
  return first.length > max ? `${first.slice(0, max - 1)}…` : first
}
