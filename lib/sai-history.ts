import { DOODLES } from "@/lib/doodles"

// うちのサイのうつりかわり（/zukan/ の後半）。id は lib/doodles.ts の絵、src は、ここだけに出す絵。年の順。
type Step = { when: string; text: string } & ({ id: string } | { src: string; alt: string; ratio: number })
const Z = "/images/zukan/"

const YEARS: { year: string; lead: string; steps: Step[] }[] = [
  { year: "2019", lead: "会社をつくった月から、しるしはサイでした。夏には、サイのツノをかぶった少年が生まれます。", steps: [
    { when: "5月ごろ", id: "rhino-2019", text: "会社を紹介する資料にいた、いちばん古いサイ" },
    { when: "8月", id: "saibo-sun", text: "サイのツノをかぶった少年。初代の「サイ坊」" },
    { when: "10月", id: "sauna-poster", text: "ツカノマノスゴイサウナのポスター" },
    { when: "この年", id: "hats-five", text: "サイの形のサウナハット" },
  ] },
  { year: "2020", lead: "いちばん手で描いた年です。下描きも、蛍光色も、青い線も、どれもその時の「うちのサイ」でした。", steps: [
    { when: "2月", id: "goma-poster", text: "不動明王にも、ツノが生える" },
    { when: "そのころ", src: Z + "evo-xicon.webp", alt: "黄色い丸の中の、サイのツノをかぶった少年", ratio: 1.017, text: "X（当時はTwitter）で使っていた、サイ坊の顔" },
    { when: "4月ごろ", id: "draft-boy", text: "サイの帽子の人の下描き" },
    { when: "4月ごろ", src: Z + "evo-sketch.webp", alt: "白い地に、細い線で描いた「SAUNA SUGOI SAITAMA」の文字と小さなサイの下描き", ratio: 1.333, text: "サウナのロゴの下描き。文字の下に、小さなサイ" },
    { when: "4月ごろ", id: "sai-mezame", text: "太いペンで「サイの目覚め」" },
    { when: "4月", id: "rhino-neon", text: "蛍光色の、太い線のサイ" },
    { when: "4月", id: "overview-2020", text: "会社紹介の表紙に、大きく" },
    { when: "4月", id: "iine-sai", text: "「イイね」の数だけ増えるサイ" },
    { when: "4月", id: "iine-sudan", text: "「押さないと、サイは消滅します」" },
    { when: "5月", id: "rhino-blue", text: "青い線を重ねた、正面のサイ" },
    { when: "5月", id: "site-2020", text: "青いサイが、サイトの表紙に" },
    { when: "5月", id: "logo-2020", text: "2頭のサイが、社名をはさむロゴ" },
    { when: "10月", src: Z + "evo-pink.webp", alt: "ピンクの光の中で、ロッカーの番号札を3つ背負ったサイの人形", ratio: 1.333, text: "番号札を背負った、サウナのサイ" },
  ] },
  { year: "2021", lead: "丸いしるしになり、年の暮れには、会社の歩みを描いたすごろくに群れで登場しました。", steps: [
    { when: "2月", id: "sauna-sugoi", text: "サウナの、丸いしるし" },
    { when: "12月", id: "rhino-herd", text: "すごろくの中の、サイの群れ" },
    { when: "12月", id: "statue-touch", text: "サイの像に、さわる人" },
  ] },
  { year: "2022", lead: "帽子のサイのとなりに、AIに描かせたサイが並びはじめます。", steps: [
    { when: "1月", id: "hats-color", text: "サイのツノの帽子" },
    { when: "11月", id: "rhino-psyche-1", text: "AIに描かせた、うずまきのサイ" },
    { when: "11月", id: "rhino-psyche-3", text: "うずまき、その2" },
    { when: "11月", id: "rhino-psyche-2", text: "うずまき、その3" },
    { when: "11月", id: "rhino-psyche-4", text: "うずまき、その4" },
  ] },
  { year: "2023", lead: "辰年の年賀状のために、サイと竜を何度も向かい合わせました。間にあるのは、たいてい釣り竿です。", steps: [
    { when: "12月", id: "dragon-rods-2", text: "竿を持ち寄る、竜とサイ" },
    { when: "12月", id: "rhino-pop", text: "竿と魚に囲まれる" },
    { when: "12月", id: "dragon-redblue", text: "赤い竜と、青いサイ" },
    { when: "12月", id: "dragon-bold", text: "黒一色の、にらみ合い" },
    { when: "12月", id: "dragon-rods-1", text: "竿を交える" },
    { when: "12月", id: "dragon-duel", text: "海の上の決闘" },
  ] },
  { year: "2024", lead: "名刺に、毛糸のような青緑のサイが入りました。年賀状では、ヘビと釣りをしています。", steps: [
    { when: "11月", src: "/images/suigetsu/ritz-face.webp", alt: "水を飲もうと頭を下げる、サイの彫刻「水月〜シロサイ〜」の顔", ratio: 0.668, text: "2021年に迎えた彫刻「水月〜シロサイ〜」が、東京のホテルに立つ" },
    { when: "11月", id: "rhino-card", text: "名刺のサイ" },
    { when: "12月", id: "newyear-flat", text: "巳年の年賀状" },
    { when: "12月", id: "newyear-toy", text: "金色の服で、魚を釣る" },
    { when: "12月", id: "newyear-salmon", text: "大物がかかる" },
    { when: "12月", id: "newyear-blue", text: "青いヘビと、向かい合う" },
    { when: "12月", id: "newyear-pink", text: "ヘビに乗って、釣る" },
    { when: "12月", id: "logo-spiral", text: "うずまきとサイの、ロゴの案" },
  ] },
  { year: "2025", lead: "ロゴを考え直した年です。三日月のツノ、線だけのサイ、透明なおもちゃ。夏に、いまのしるしができました。", steps: [
    { when: "4月", id: "logo-crescent", text: "ツノを三日月に見立てた、ロゴの案" },
    { when: "4月", id: "rhino-line", text: "黒い線と、オレンジのツノ。のちに、AIエージェントのサイ坊の最初のアイコンになる" },
    { when: "5月", id: "toy-orange", text: "透明なおもちゃ。オレンジ" },
    { when: "5月", id: "toy-blue", text: "青" },
    { when: "5月", id: "toy-purple", text: "紫" },
    { when: "5月", id: "toy-lime", text: "黄緑" },
    { when: "5月", id: "toy-pink", text: "ピンク" },
    { when: "5月", id: "toy-white", text: "白" },
    { when: "5月", id: "horn-sunset", text: "夕日とサイ" },
    { when: "6月", id: "owner-of-rhino", text: "文字だけの「OWNER OF RHINO」" },
    { when: "8月", src: Z + "evo-logo.webp", alt: "黒い地に、白い勾玉を2つずつ組み合わせた2つのS", ratio: 1.116, text: "勾玉を組んだ「S」。サイの姿が、しるしから消える" },
    { when: "12月", id: "newyear-horse", text: "午年は、競馬場を駆ける" },
    { when: "この年", id: "rhino-friends", text: "肩を組むサイ" },
    { when: "この年", id: "rhino-orange", text: "オレンジのサイ" },
  ] },
  { year: "2026", lead: "サイ坊が、AIエージェントとして戻ってきました。1日のうちに表情ができ、走り出します。そのあと、ドット絵になりました。", steps: [
    { when: "6月12日", src: Z + "evo-first.webp", alt: "青い地に立つ、サイの着ぐるみを着て両手を口元に上げたサイ坊", ratio: 0.922, text: "AIエージェントになった、サイ坊の最初の姿" },
    { when: "6月12日", src: Z + "evo-faces.webp", alt: "サイ坊の6つの表情を横に並べた絵", ratio: 2.998, text: "6つの表情" },
    { when: "6月12日", src: Z + "evo-walk.webp", alt: "横を向いて走るサイ坊の、8つのコマ", ratio: 2.998, text: "走り方" },
    { when: "6月", id: "saibo-hero", text: "ドット絵のサイ坊" },
    { when: "6月", src: Z + "evo-battle.webp", alt: "パンチやキックをするドット絵のサイ坊の、16のコマ", ratio: 1, text: "たたかうサイ坊" },
    { when: "6月", src: Z + "evo-charge.webp", alt: "力をためて土ぼこりを上げて突進するドット絵のサイ坊の、16のコマ", ratio: 1, text: "突進するサイ坊" },
    { when: "6月", id: "card-saibo-orange", text: "遊びのカードになる" },
    { when: "6月", id: "rhino-yellow", text: "黄色い地の、子サイ" },
    { when: "9月", id: "saibo-table", text: "人の話に混ざる" },
  ] },
]

export const SAI_HISTORY = YEARS.map(({ year, lead, steps }) => ({
  year,
  lead,
  steps: steps.map((step) => {
    if ("src" in step) return step
    const d = DOODLES.find((x) => x.id === step.id)
    if (!d) throw new Error(`lib/sai-history.ts: lib/doodles.ts に無い絵です（${step.id}）`)
    return { when: step.when, text: step.text, src: d.src, alt: d.alt, ratio: d.ratio }
  }),
}))
export const SAI_HISTORY_COUNT = SAI_HISTORY.reduce((n, y) => n + y.steps.length, 0)
