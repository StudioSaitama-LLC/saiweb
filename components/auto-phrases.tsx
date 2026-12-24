import { Fragment } from "react"

// 短い文（年表の題、図の中の言葉、絵の下の説明など）を、言葉のまとまりに分けて出す。
// 言葉の切れ目が分からないブラウザー（Safari・Firefox）で、まとまりの途中では折らない（app/globals.css の .phrase）。
// 分かるブラウザー（Chrome の仲間）では何も変わらず、ブラウザーの折り方のまま。
// 切れ目を手で書いたデータ（lib/projects.ts の titleBreak など。components/project-card.tsx の KeepWords）と違い、
// 下の決まった規則で切れ目を見つける（辞書は使わない）。数が多い文、あとから増える文に使う。
//
// 折ってよい所:
//   ・読点・句点・「｜」などの後ろ、開きかっこの前、空白の所
//   ・ひらがなの後ろに、ひらがな以外（漢字・カタカナ・英数字）が来る所（「水温を｜測る｜アプリ」）
// そのうち、次の所では折らない:
//   ・漢字 + 送りがな 1 字 + 漢字（取り組み・持ち帰る・考え方・引っ越し）
//   ・かな + 送りがな + 漢字 + かな（つくり直す・向かい合う）
//   ・「お」「ご」+ 漢字（お知らせ・ご相談。「お」「ご」の前で折る）
//   ・数字 +「か」「つ」+ 漢字（3か月・1つ目）
//   ・漢字 1 字の言葉の前（つくり方 の「方」、文の終わりの「旅。」など）
//   ・「・」の後ろで、前後がどちらもカタカナの所（ザ・リッツ・カールトン）
const isHira = (c?: string) => c !== undefined && /[ぁ-ゖ]/.test(c)
const isKata = (c?: string) => c !== undefined && /[ァ-ヶー]/.test(c)
const isKanji = (c?: string) => c !== undefined && /[\u3400-\u9fff々〆]/.test(c)
const isDigit = (c?: string) => c !== undefined && /[0-9０-９]/.test(c)
const OPEN = "「『（(〈《【［"
const CLOSE = "」』）)〉》】］"
const STOP = "、。｜，．！？!?…：；"
// 行の頭に置かない字。
const NO_START = STOP + CLOSE + "・ー〜~ゝゞ々"
// 漢字と漢字の間にあっても、助詞として読む字（「竿を構える」の「を」）。これ以外の 1 字は、送りがなとして読む。
const PARTICLE = "をのにがはでともへや"
const OKURI = "いきぎしじちびみりえけげせぜてねべめれっ"
const OKURI_KANA = "いきぎしちびみりえけげせねべめれ"
// この字の後ろの「お」「ご」+ 漢字は、ていねいな言い方の頭として読む（「〜のお知らせ」）。
const BEFORE_HONORIFIC = PARTICLE + "らてりなば"
// 前の言葉に付く、漢字 1 字の言葉。
const SUFFIX = "方手物事所時先側目中内外上下前後間者家屋店場会用化的性式型風版分気"
const SPACE = " \u3000\u00a0"

type Piece = { text: string; keep: boolean }

// p と c の間で折ってよいか（pp は p の前の字、n は c の後ろの字）。
function canBreak(pp: string | undefined, p: string | undefined, c: string, n: string | undefined) {
  if (p === undefined || SPACE.includes(p)) return false
  if (NO_START.includes(c) || OPEN.includes(p)) return false
  if (OPEN.includes(c) || STOP.includes(p)) return true
  if (p === "・") return !(isKata(pp) && isKata(c))
  if (CLOSE.includes(p)) return !isHira(c)
  if ((c === "お" || c === "ご") && isKanji(n) && BEFORE_HONORIFIC.includes(p)) return true
  if (!isHira(p) || isHira(c)) return false
  if (!isKanji(c)) return true
  if (isKanji(pp) && OKURI.includes(p)) return false
  if (isHira(pp) && OKURI_KANA.includes(p) && isHira(n)) return false
  if (isDigit(pp) && (p === "か" || p === "つ")) return false
  if ((p === "お" || p === "ご") && (pp === undefined || !isHira(pp) || BEFORE_HONORIFIC.includes(pp))) return false
  const alone = n === undefined || STOP.includes(n) || CLOSE.includes(n)
  if (alone || (SUFFIX.includes(c) && !isKanji(n))) return false
  return true
}

// 文を、言葉のまとまりに分ける。空白は、まとまりの外に出す。
export function splitPhrases(text: string): Piece[] {
  const chars = Array.from(text)
  const pieces: Piece[] = []
  let current = ""
  const push = () => {
    if (current) pieces.push({ text: current, keep: true })
    current = ""
  }
  chars.forEach((c, i) => {
    if (SPACE.includes(c)) {
      push()
      pieces.push({ text: c, keep: false })
      return
    }
    if (canBreak(chars[i - 2], chars[i - 1], c, chars[i + 1])) push()
    current += c
  })
  push()
  return pieces
}

// 全角を 1、半角（英字・数字）を 0.6 と数えた、おおよその幅。
const width = (text: string) => Array.from(text).reduce((sum, char) => sum + (char.charCodeAt(0) < 0x2000 ? 0.6 : 1), 0)

// サイトに出てくる、カタカナだけの長い名前（自社の物と、催しの名前）。上限より長い時は、「/」の所で分ける。
const LONG_NAMES = ["スタジオサイタマ/シンブン", "スゴイ/サイタマ", "ツカノマノ/スゴイ/サウナ", "ハンドクラフト/エキシビション"]

// 名前の切れ目の位置（文の頭から数えた字の番号）。
function nameBreaks(text: string) {
  return LONG_NAMES.flatMap((name) => {
    const words = name.split("/")
    const start = text.indexOf(words.join(""))
    return start < 0 ? [] : words.slice(1).map((_, i) => start + words.slice(0, i + 1).join("").length)
  })
}

// at に当たる所で分ける。分けた切れ端が 3 字に満たない時は、隣とつなぐ（「AI」だけの行を作らない）。
function cut(text: string, at: (p: string, c: string, i: number) => boolean) {
  const parts: string[] = []
  let start = 0
  for (let i = 1; i <= text.length; i++) {
    if (i < text.length && !at(text[i - 1], text[i], i)) continue
    const part = text.slice(start, i)
    const last = parts.length - 1
    if (last >= 0 && (width(parts[last]) < 3 || width(part) < 3)) parts[last] += part
    else parts.push(part)
    start = i
  }
  return parts
}

// 上限より長いまとまりは、カタカナの言葉の前でも分ける（「第13回｜ハンドクラフトエキシビションに」）。
// まだ長い時は、カタカナの言葉の後ろのひらがなの前（「AIエージェント｜になった」）と、上の名前の切れ目でも分ける。
// それでも上限より長い物は、折れるままにする（欄からはみ出させない）。
export function fitPhrases(pieces: Piece[], max: number): Piece[] {
  return pieces.flatMap((piece) => {
    if (!piece.keep || width(piece.text) <= max) return [piece]
    return cut(piece.text, (p, c) => c !== "ー" && isKata(c) && !isKata(p) && !OPEN.includes(p))
      .flatMap((part) => {
        if (width(part) <= max) return [part]
        const names = nameBreaks(part)
        return cut(part, (p, c, i) => (isKata(p) && isHira(c)) || names.includes(i))
      })
      .map((part) => ({ text: part, keep: width(part) <= max }))
  })
}

// max: まとまりの長さの上限（全角の字数）。欄がいちばん狭い時（画面の幅 375px から上で）に 1 行に入る字数より、
//   1 割ほど小さい数を渡す（まとまりは途中で折れないので、欄より長いと、はみ出すため）。
export default function AutoPhrases({ text, max }: { text: string; max: number }) {
  const pieces = fitPhrases(splitPhrases(text), max)
  // 分かれなかった文と、まとまりが 1 つも無い文は、そのまま出す。
  if (pieces.length < 2 || !pieces.some((piece) => piece.keep)) return <>{text}</>
  return (
    <>
      {pieces.map((piece, i) => (piece.keep ? <span key={i} className="phrase">{piece.text}</span> : <Fragment key={i}>{piece.text}</Fragment>))}
    </>
  )
}
