// 代表・加藤千晃の「考えの記録」の正本。ページ（/company/chiaki-kato/kangae/）、取り組みのページから発言へ戻るリンク（components/related-kangae.tsx）、
// 検索向けの項目（lib/seo.ts の kangae… の関数）が、ここから読む。
// 載せるのは、本人が書いた文、代表として出してきた会社の言葉、本人が話した言葉だけ。
// ・kind "published": 会社のサイト、note、プレスリリースなどに載せた文。source に元のページを書く。
//   by は書き手。"person"＝本人の文（本人のnote、本人の言葉から組んだ「7つの考え方」）。"company"＝会社の言葉として出した文。
// ・kind "spoken": 日々の会話の録音の文字起こしから拾った発言。文字起こしと照らして、本人の発言だと確かめたものだけを載せる。
//   言いよどみと繰り返しは省いて整え、長い話は短くする。意味は変えない。scene は「打ち合わせで」のように大まかに書く。
// 相手の名前と発言、取引先の名前と案件、金額、個人の事情は書かない。文字起こしそのものは、このリポに置かない。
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
export type KangaeEntry = KangaePublished | KangaeSpoken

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
