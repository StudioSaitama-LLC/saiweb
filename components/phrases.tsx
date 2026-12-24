import { Fragment } from "react"
import AutoPhrases from "@/components/auto-phrases"

// 文を、行を折ってよい所で分けて出す（相談の一文、ページの頭の題、年や月のまとまりの題のような、短い文に使う）。
// まとまりを 1 つずつ箱（inline-block）にして、どのブラウザーでも、まとまりの途中では折らない
// （1 行に入らないまとまりは、その中で折れる）。言葉の切れ目で折る指定（word-break: auto-phrase）は
// 効くブラウザーと効かないブラウザーがあり、任せると「段階か／ら、」「話した／ことを、」のように折れ方が分かれる。
//
// 大きな切れ目: 読点・句点・「｜」の後ろと、かぎかっこの前後（かぎかっこの後ろに続く「、」「！」「）」などは、かぎかっこと同じまとまりに入れる）。
// after: 小さな切れ目。渡した言葉の後ろでも折ってよい（大きなまとまりが 1 行に入らない時にだけ、ここで折れる）。
// fallback: 箱を、言葉の切れ目が分からないブラウザー（Safari・Firefox）でだけ効かせる（app/globals.css の .phrase-box）。
//   分かるブラウザーでは、ブラウザーの折り方のまま。一覧の題のように、数が多くて、長さがまちまちな文に使う。
// max: まとまりの長さの上限（全角の字数）。欄がいちばん狭い時に、1 行に入る字数を渡す。
//   これより長いまとまりのある文と、大きな切れ目が 1 つも無い文は、箱にせず、小さな言葉のまとまりで分ける（components/auto-phrases.tsx）
//   （箱は、欄に入らないと中で折れて、後ろのまとまりが次の行へ送られ、行が増えるため）。
//   かぎかっこのすぐ後ろがひらがなの文も、同じ（「…」をつくる の「を」が、行の頭に来るため）。
const BIG = /「[^」]*」[、。｜・！？!?）』…]*|[^、。｜「]+[、。｜]*/g
const escape = (word: string) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
// 全角を 1、半角（英字・数字・空白）を 0.6 と数えた、おおよその幅。
const width = (text: string) => Array.from(text).reduce((sum, char) => sum + (char.charCodeAt(0) < 0x2000 ? 0.6 : 1), 0)

export default function Phrases({ text, after = [], fallback = false, max }: { text: string; after?: readonly string[]; fallback?: boolean; max?: number }) {
  const big = text.match(BIG) ?? []
  // 分けた物をつなげても元の文に戻らない時（考えていない並びの文）は、分けずにそのまま出す。
  if (big.join("") !== text) return <>{text}</>
  if (max !== undefined && (big.length < 2 || /」[ぁ-ん]/.test(text) || big.some((chunk) => width(chunk.trim()) > max))) return <AutoPhrases text={text} max={max * 0.9} />
  // 長い言葉を先に当てる（「〜の」まで渡した時に、「の」の前で切れないように）。
  const words = [...after].sort((a, b) => b.length - a.length).map(escape)
  const small = words.length ? new RegExp(`(${words.join("|")})`) : null
  const box = fallback ? "phrase-box" : "inline-block"
  return (
    <>
      {big.map((chunk, i) => {
        // まとまりの前後の空白は、箱の外に出す（箱の端の空白は、画面に出ないため）。
        const body = chunk.trim()
        if (!body) return <Fragment key={i}>{chunk}</Fragment>
        const start = chunk.indexOf(body)
        // split の結果は「前・言葉・後ろ・言葉…」の順に並ぶので、言葉を、その前の切れに付ける。
        const parts = small
          ? body
              .split(small)
              .reduce<string[]>((all, piece, j) => {
                if (j % 2) all[all.length - 1] += piece
                else all.push(piece)
                return all
              }, [])
              .filter(Boolean)
          : [body]
        return (
          <Fragment key={i}>
            {start > 0 ? chunk.slice(0, start) : null}
            <span className={box}>
              {parts.length > 1 ? parts.map((part, j) => <span key={j} className={box}>{part}</span>) : body}
            </span>
            {start + body.length < chunk.length ? chunk.slice(start + body.length) : null}
          </Fragment>
        )
      })}
    </>
  )
}
