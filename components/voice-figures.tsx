import { ArrowRight, Check, Mic, Play } from "lucide-react"
import AutoPhrases from "@/components/auto-phrases"
import { ArrowHead } from "@/components/diagram"
import PlayInView from "@/components/play-in-view"
import { KeepWords } from "@/components/project-card"

// 「声の記録」のページ（/ai/voice/）の図。色は、ほかの図（components/diagram.tsx）にそろえる。
const BLUE = "#2563eb"
const MID = "#81a4ff"
const SOFT = "#a4c1ff"
const PALE = "#dbe7ff"
const INK = "#1f2937"
const SUB = "#475569"
const LINE = "#5b7fc7"

const CAPTION = "japanese-text text-[17px] md:text-[18px] text-slate-800"
// 図の中の、欄の狭い短い文。どのブラウザーでも、言葉のまとまりで折り、行の長さをそろえる
// （言葉の切れ目が分からないブラウザーでは、まとまりを app/globals.css の .phrase が守る）。
// 欄より長いまとまりを、その中で折れるのは（overflow-wrap: anywhere）、Chrome の仲間と、幅 375px に満たない画面だけ。
// Safari・Firefox の .phrase は途中で折れず、欄のほうが広がって、図の並びがずれる。breaks の 1 つのまとまりは、その図の欄より短く書く（欄の幅は図ごとに違い、いちばん狭い所で 9 字半ほど）。
const SHORT = "[word-break:auto-phrase] [overflow-wrap:anywhere] [text-wrap:balance]"
const NOTE = "mt-4 font-japanese font-normal text-[13px] md:text-[14px] leading-[1.7] text-slate-600"

// 音の波の 15 本。頭の図では、この 15 本が、文字の行 → 話題の札 → つながった点 → 印の付いた仕事へと形を変える。
const WAVE = [16, 34, 58, 30, 72, 96, 54, 80, 40, 66, 92, 48, 26, 44, 18]
const TEXT_W = [34, 52, 26, 44, 30, 58, 38, 24, 50, 32, 46, 28, 56, 36, 42]
const DOTS: [number, number][] = [[100, 60], [62, 34], [138, 30], [150, 74], [58, 84], [102, 100], [100, 18], [26, 56], [174, 50], [30, 18], [172, 100], [24, 100], [134, 106], [178, 18], [68, 112]]
const LINKS = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 7], [1, 9], [2, 13], [3, 8], [3, 10], [4, 11], [5, 14], [5, 12]]

// 頭の図は、左の段から順に動く。at は段の始まる時、n は段の中の順番、step は 1 つずつのずれ（ミリ秒）。
const delay = (at: number, n: number, step: number) => ({ animationDelay: `${at + n * step}ms` })

function Wave() {
  return <>{WAVE.map((h, i) => <rect key={i} className="voice-move voice-rise" style={delay(0, i, 35)} x={20 + i * 11.4} y={60 - h / 2} width="5" height={h} rx="2.5" fill={i % 3 === 1 ? MID : BLUE} />)}</>
}
function Lines() {
  return <>{TEXT_W.map((w, i) => <rect key={i} className="voice-move voice-write" style={delay(600, i, 40)} x={[22, 22 + TEXT_W[i - 1] + 8, 22 + (TEXT_W[i - 2] ?? 0) + (TEXT_W[i - 1] ?? 0) + 16][i % 3]} y={20 + Math.floor(i / 3) * 18} width={w} height="6" rx="3" fill={i % 4 === 1 ? BLUE : MID} />)}</>
}
function Topics() {
  return (
    <>
      {[[20, 14, 74, 56], [106, 14, 74, 56], [62, 78, 76, 34]].map(([x, y, w, h], n) => (
        <g key={n} className="voice-move voice-settle" style={delay(1250, n, 160)}>
          <rect x={x} y={y} width={w} height={h} rx="9" fill="#fff" stroke={BLUE} strokeWidth="1.5" />
          <rect x={x + 9} y={y + 9} width={n === 2 ? 34 : 40} height="7" rx="3.5" fill={BLUE} />
          {(n === 2 ? [52] : [52, 36, 46]).map((lw, i) => <rect key={i} x={x + 9} y={y + 22 + i * 10} width={lw} height="4" rx="2" fill={SOFT} />)}
        </g>
      ))}
    </>
  )
}
function Links() {
  return (
    <>
      {LINKS.map(([a, b], i) => <path key={`${a}-${b}`} pathLength={1} className="voice-move voice-draw" style={delay(1950, i, 45)} d={`M${DOTS[a][0]} ${DOTS[a][1]} L${DOTS[b][0]} ${DOTS[b][1]}`} stroke={SOFT} strokeWidth="1.5" />)}
      {DOTS.map(([x, y], i) => <circle key={i} className="voice-move voice-pop" style={delay(1850, i, 50)} cx={x} cy={y} r={i === 0 ? 13 : i < 7 ? 7 : 4.5} fill={i === 0 ? BLUE : i < 7 ? PALE : "#fff"} stroke={BLUE} strokeWidth="1.5" />)}
    </>
  )
}
function Done() {
  return (
    <>
      {[70, 92, 56].map((w, i) => (
        <g key={i} className="voice-move voice-slide" style={delay(2750, i, 180)}>
          <rect x="26" y={12 + i * 34} width="148" height="28" rx="9" fill={BLUE} />
          <circle cx="43" cy={26 + i * 34} r="7.5" fill="#fff" />
          <path pathLength={1} className="voice-move voice-draw" style={delay(3100, i, 180)} d={`M39.6 ${26 + i * 34} l2.5 2.6 l4.6 -5`} fill="none" stroke={BLUE} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="59" y={23 + i * 34} width={w} height="6" rx="3" fill="#fff" fillOpacity="0.85" />
        </g>
      ))}
    </>
  )
}

const STAGES = [
  { head: "取る", text: "声を録る", Art: Wave },
  { head: "貯める", text: "文字にして残す", Art: Lines },
  { head: "整える", text: "話題ごとにまとめる", Art: Topics },
  { head: "つなぐ", text: "AIの手がかりにする", Art: Links },
  { head: "進む", text: "仕事が動きだす", Art: Done },
] as const

// 頭の図。広い画面では横に 5 つ、狭い画面では縦に並べる。
export function VoiceStages() {
  return (
    <PlayInView aria-label="声が仕事になるまでの 5 つの段" className="grid grid-cols-1 gap-y-1 md:grid-cols-5 md:gap-y-0">
      {STAGES.map(({ head, text, Art }, i) => (
        <li key={head} className="relative grid grid-cols-[8.5rem_1fr] items-center gap-5 md:block">
          <svg viewBox="0 0 200 120" aria-hidden="true" className="h-auto w-full">
            <Art />
          </svg>
          {i < STAGES.length - 1 ? (
            <svg viewBox="0 0 12 20" aria-hidden="true" className="absolute -right-1.5 top-[30%] z-10 hidden h-5 w-3 md:block">
              <path d="M3 4 9 10 3 16" fill="none" stroke={LINE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : null}
          <p className="md:mt-4 md:text-center">
            <span className="block japanese-text text-[20px] md:text-[22px] leading-[1.4] text-blue-600">{head}</span>
            <span className="mt-0.5 block font-japanese text-[14px] md:text-[15px] leading-[1.6] text-slate-700">{text}</span>
          </p>
        </li>
      ))}
    </PlayInView>
  )
}

// breaks: 文を、言葉の切れ目ごとに「/」で区切った物。図の中の欄は狭いので、言葉の切れ目が分からないブラウザー（Safari・Firefox）でも、
// まとまりの途中で折れないようにする（components/project-card.tsx の KeepWords。切れ目が元の文と合わない時は、使われない）。
const SPOKEN: { text: string; breaks?: string; tag?: string }[] = [
  { text: "あのチラシ、" },
  { text: "地図が小さくて、駅から迷う人がいるらしいんだよね。", breaks: "地図が/小さくて、/駅から/迷う/人が/いるらしいんだよね。", tag: "理由" },
  { text: "色も変えたほうがいいのかなあ。", breaks: "色も/変えたほうが/いいのかなあ。", tag: "迷い" },
  { text: "前に頼んだ人がいちばん分かってるから、", breaks: "前に/頼んだ人が/いちばん/分かってるから、", tag: "頼む相手" },
  { text: "金曜までに直せるか、聞いてみようかな。", breaks: "金曜までに/直せるか、/聞いてみようかな。" },
]

// 同じ用件を、打った場合と、話した場合。
export function TypedAndSpoken() {
  return (
    <figure className="mt-12 max-w-4xl">
      <figcaption className={CAPTION}>同じ用件を、打つと、話すと</figcaption>
      <div className="mt-5 grid grid-cols-1 items-start gap-4 md:grid-cols-[17rem_1fr] md:gap-6">
        <div>
          <p className="japanese-text text-[14px] text-slate-600">打つと</p>
          <p className="mt-2 rounded-lg border-[1.5px] border-slate-300 bg-white px-4 py-3 font-japanese text-[16px] leading-[1.8] text-slate-800">
            チラシ、金曜までに直し<span aria-hidden="true" className="ml-0.5 inline-block h-[1.1em] w-[1.5px] translate-y-[0.2em] bg-slate-500" />
          </p>
        </div>
        <div>
          <p className="japanese-text text-[14px] text-blue-700">話すと</p>
          {/* 1 文ごとに並べ、打つと消える所に、右で札を付ける。 */}
          <div className="mt-2 space-y-1.5 rounded-2xl rounded-tl-sm border-[1.5px] border-blue-600 bg-white px-5 py-4 font-japanese text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            {SPOKEN.map(({ text, breaks, tag }) => (
              <p key={text} className="grid grid-cols-[1fr_4.75rem] items-start gap-x-3">
                <span className={SHORT}>
                  <span className={tag ? "bg-[linear-gradient(transparent_62%,#c7d9ff_62%)]" : ""}><KeepWords text={text} breaks={breaks} soft /></span>
                </span>
                {tag ? <span className="mt-[0.4em] justify-self-start whitespace-nowrap rounded-full bg-blue-600 px-2.5 py-[2px] text-[12px] font-bold leading-[1.5] text-white">{tag}</span> : null}
              </p>
            ))}
          </div>
        </div>
      </div>
      <p className={NOTE}>例文はつくりものです。</p>
    </figure>
  )
}

function TraceWave() {
  return (
    <svg viewBox="0 0 300 48" aria-hidden="true" className="h-12 w-full max-w-[300px]">
      {Array.from({ length: 34 }, (_, i) => WAVE[(i * 4 + (i % 5)) % WAVE.length] * 0.46).map((h, i) => (
        <rect key={i} x={2 + i * 8.8} y={24 - h / 2} width="4" height={h} rx="2" fill={i % 3 === 1 ? MID : BLUE} />
      ))}
    </svg>
  )
}

const chip = "inline-block rounded-full border-[1.5px] border-blue-600 bg-white px-3 py-1 font-japanese text-[14px] leading-[1.5] text-slate-800"
const exampleHead = "japanese-text text-[13px] leading-[1.6] text-slate-500"

const TRACE = [
  {
    head: "取る",
    text: "身につけた録音機やスマートウォッチ、会議の録音で、声を取ります。",
    example: (
      <div className="flex items-center gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
          <Mic aria-hidden="true" className="h-4 w-4" strokeWidth={2.2} />
        </span>
        <TraceWave />
      </div>
    ),
  },
  {
    head: "貯める",
    text: "音声と文字起こしを、削らずに残します。",
    example: (
      <div className="flex items-start gap-3">
        {/* 音声があることを示す印。塗りの丸に入れると再生のボタンに見えるので、線だけの印にする。 */}
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-blue-600">
          <Play aria-hidden="true" className="h-5 w-5" strokeWidth={1.8} />
        </span>
        <p className={`font-japanese text-[15px] leading-[1.8] text-slate-700 ${SHORT}`}>
          <KeepWords text="「あのチラシ、地図が小さくて、駅から迷う人がいるらしいんだよね。色も変えたほうが…」" breaks="「あのチラシ、/地図が/小さくて、/駅から/迷う/人が/いるらしいんだよね。/色も/変えたほうが…」" soft />
        </p>
      </div>
    ),
  },
  {
    head: "整える",
    text: "AIが話題ごとに区切り、短くまとめます。",
    example: (
      <div className="rounded-xl border-[1.5px] border-blue-600 bg-white px-4 py-3">
        <p className="japanese-text text-[15px] text-blue-700">チラシの直し</p>
        <dl className="mt-1.5 grid grid-cols-[4.5em_1fr] gap-x-3 gap-y-0.5 font-japanese text-[14px] leading-[1.7] text-slate-800">
          {[["理由", "地図が小さく、駅から迷う人がいる", "地図が/小さく、/駅から/迷う/人がいる"], ["迷い", "色も変えるか"], ["頼む相手", "前に頼んだ人"], ["期限", "金曜"]].map(([label, value, breaks]) => (
            <div key={label} className="contents">
              <dt className="text-slate-500">{label}</dt>
              <dd className={SHORT}><KeepWords text={value} breaks={breaks} soft /></dd>
            </div>
          ))}
        </dl>
      </div>
    ),
  },
  {
    head: "つなぐ",
    text: "前の記録と合わせて、AIの手がかりにします。",
    example: (
      <div>
        <p className={exampleHead}>前の記録から</p>
        <ul className="mt-1.5 flex flex-wrap gap-2">
          {["前に頼んだ人の連絡先", "前回の原稿", "金曜の予定"].map((label) => (
            <li key={label} className={chip}>{label}</li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    head: "進む",
    text: "AIが下ごしらえをして、人が確かめます。",
    example: (
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
        <div className="rounded-xl border-[1.5px] border-blue-600 bg-[#dbe7ff] px-4 py-3">
          <p className="japanese-text text-[13px] leading-[1.6] text-blue-800">AIの下ごしらえ</p>
          <ul className="mt-1 font-japanese text-[15px] leading-[1.75] text-slate-800">
            {["依頼文の下書き", "地図を大きくした案", "日程の候補"].map((label) => (
              <li key={label}>{label}</li>
            ))}
          </ul>
        </div>
        <ArrowRight aria-hidden="true" className="h-5 w-5 rotate-90 justify-self-center text-blue-500 sm:rotate-0" strokeWidth={2} />
        <div className="rounded-xl bg-blue-600 px-4 py-3 text-white">
          <p className="japanese-text text-[13px] leading-[1.6] text-[#eaf1ff]">人が決める</p>
          <p className="mt-1 flex items-center gap-2 font-japanese text-[15px] leading-[1.75]">
            <Check aria-hidden="true" className="h-4 w-4 shrink-0" strokeWidth={2.6} />
            読んで、直して、送る
          </p>
        </div>
      </div>
    ),
  },
]

// 1 つの話が、仕事になるまで。上の例文の続きを、5 つの段で追う。
export function VoiceTrace() {
  return (
    <figure className="max-w-4xl">
      <ol role="list">
        {TRACE.map((step, i) => (
          <li key={step.head} className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-9 last:pb-0 md:grid-cols-[3.5rem_14rem_1fr] md:gap-x-6">
            {i < TRACE.length - 1 ? <span aria-hidden="true" className="absolute bottom-0 left-[calc(1.5rem-1px)] top-12 w-[2px] bg-blue-200 md:left-[calc(1.75rem-1px)] md:top-14" /> : null}
            <span aria-hidden="true" className={`flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-blue-600 text-[18px] font-bold md:h-14 md:w-14 md:text-[20px] ${i === TRACE.length - 1 ? "bg-blue-600 text-white" : "bg-white text-blue-600"}`}>
              {i + 1}
            </span>
            <div className="pt-1.5 md:pt-[11px]">
              <h3 className="japanese-text text-[19px] md:text-[21px] leading-[1.5] text-blue-600">{step.head}</h3>
              {/* 広い幅では、欄が 14 字ほどと狭い。言葉のまとまりで折り、行の長さをそろえる。 */}
              <p className={`mt-1 font-japanese text-[15px] leading-[1.75] text-slate-800 ${SHORT}`}><AutoPhrases text={step.text} max={13} /></p>
            </div>
            <div className="col-start-2 mt-4 md:col-start-3 md:mt-0 md:pt-2">{step.example}</div>
          </li>
        ))}
      </ol>
      <p className={NOTE}>例は、上の例文の続きです。どれもつくりものです。</p>
    </figure>
  )
}

const LAYERS = ["1日のまとめ", "話題ごとのまとめ", "文字起こし", "音声"]

// 1 日の記録の重なり。上の段ほど短く、下の段ほど生に近い。
function Strata({ narrow = false }: { narrow?: boolean }) {
  const id = narrow ? "strata-narrow" : "strata-wide"
  const w = narrow ? 342 : 900
  const x0 = narrow ? 34 : 250
  const full = narrow ? 274 : 560
  const rowH = narrow ? 92 : 78
  const top = (i: number) => (narrow ? 26 : 8) + i * rowH
  const mid = x0 + full / 2
  const widths = (narrow ? [0.64, 0.86, 0.94, 1] : [0.4, 0.7, 0.88, 1]).map((r) => r * full)
  const topics: [string, number][] = narrow ? [["チラシ", 0.34], ["昼ごはん", 0.36], ["来週", 0.3]] : [["チラシの直し", 0.3], ["昼ごはん", 0.2], ["新しい企画", 0.26], ["来週の予定", 0.24]]
  const h = narrow ? 400 : 318
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={`h-auto w-full font-japanese ${narrow ? "max-w-[26rem] lg:hidden" : "hidden lg:block"}`} aria-hidden="true">
      <defs><ArrowHead id={id} /></defs>
      {LAYERS.map((label, i) => (
        <text key={label} x={narrow ? mid : 0} y={narrow ? top(i) - 8 : top(i) + 33} textAnchor={narrow ? "middle" : "start"} fontSize={narrow ? 14 : 16} fontWeight="700" fill={INK}>{label}</text>
      ))}
      {LAYERS.map((label, i) => {
        const lw = widths[i]
        const x = mid - lw / 2
        const y = top(i)
        const cells = Math.round(lw / (narrow ? 9 : 10))
        return (
          <g key={label}>
            {narrow ? null : <path d={`M${label.length * 16 + 14} ${y + 27} H${x - 12}`} stroke={PALE} strokeWidth="1.5" />}
            {i === 0 ? <rect x={x} y={y} width={lw} height="54" rx="12" fill={BLUE} /> : null}
            {i === 0 ? <text x={mid} y={y + 32} textAnchor="middle" fontSize={narrow ? 13 : 15} fontWeight="700" fill="#fff">チラシを直すと決めた日</text> : null}
            {i === 1
              ? topics.map(([topic, r], n) => {
                  const before = topics.slice(0, n).reduce((sum, [, size]) => sum + size, 0)
                  return (
                    <g key={topic}>
                      <rect x={x + before * lw + 2} y={y} width={r * lw - 4} height="54" rx="10" fill={PALE} stroke={BLUE} strokeWidth="1.5" />
                      <text x={x + (before + r / 2) * lw} y={y + 32} textAnchor="middle" fontSize={narrow ? 12.5 : 14} fontWeight="700" fill={INK}>{topic}</text>
                    </g>
                  )
                })
              : null}
            {i === 2
              ? [0, 1, 2, 3].map((row) => {
                  let at = x
                  return Array.from({ length: 12 }, (_, n) => {
                    const len = TEXT_W[(n * 5 + row * 4) % TEXT_W.length] * (narrow ? 0.7 : 1.05)
                    const start = at
                    at += len + 8
                    const end = Math.min(start + len, x + lw)
                    return end - start > 8 ? <rect key={`${row}-${n}`} x={start} y={y + 4 + row * 13} width={end - start} height="5.5" rx="2.75" fill={MID} /> : null
                  })
                })
              : null}
            {i === 3 ? Array.from({ length: cells }, (_, n) => {
              const bar = 8 + WAVE[(n * 4 + (n % 7)) % WAVE.length] * 0.5
              return <rect key={n} x={x + (n * lw) / cells} y={y + 27 - bar / 2} width="4.4" height={bar} rx="2.2" fill={n % 3 === 1 ? MID : BLUE} />
            }) : null}
          </g>
        )
      })}
      {narrow ? (
        <>
          <path d={`M14 ${top(0) + 4} V${top(3) + 50}`} stroke={LINE} strokeWidth="1.6" markerEnd={`url(#${id})`} />
          <text x="0" y="392" fontSize="12.5" fontWeight="500" fill={SUB}>思い出すときは上から。正確な言葉は下へ。</text>
        </>
      ) : (
        <>
          <path d={`M852 ${top(0) + 6} V${top(3) + 50}`} stroke={LINE} strokeWidth="1.6" markerEnd={`url(#${id})`} />
          <text x="900" y={top(0) - 0 + 14} fontSize="13" fontWeight="500" textAnchor="end" fill={SUB} transform={`translate(-62 0)`}>思い出すときは、上から</text>
          <text x="838" y="314" fontSize="13" fontWeight="500" textAnchor="end" fill={SUB}>正確な言葉を確かめるときは、下へ</text>
        </>
      )}
    </svg>
  )
}

export function VoiceStrata() {
  return (
    <figure className="mt-10 max-w-4xl">
      <figcaption className={CAPTION}>1日の記録の重なり</figcaption>
      <div role="img" aria-label="1日の記録は、上から順に、1日のまとめ、話題ごとのまとめ、文字起こし、音声の4つの段でできている。上の段ほど短く、下の段ほど生に近い。思い出すときは上から見て、正確な言葉を確かめるときは下の段へ降りる。" className="mt-6">
        <Strata />
        <Strata narrow />
      </div>
    </figure>
  )
}

// Limitless Pendant の分だけ。月ごとの音声の長さ（時間・日本時間の月）。出どころは書き出しの照合の記録。
const HOURS: [string, number][] = [
  ["2025年9月", 6.9], ["2025年10月", 204.7], ["2025年11月", 206.7], ["2025年12月", 310.2],
  ["2026年1月", 102.7], ["2026年2月", 261.8], ["2026年3月", 292.9], ["2026年4月", 285.4],
  ["2026年5月", 290.7], ["2026年6月", 216.7], ["2026年7月", 221.7], ["2026年8月", 223.9],
  ["2026年9月", 277.1], ["2026年10月", 205.0], ["2026年11月", 290.8], ["2026年12月", 13.8],
]

function HoursChart({ narrow = false }: { narrow?: boolean }) {
  const w = narrow ? 342 : 900
  const plot = narrow ? { x: 32, y: 32, w: 310, h: 170 } : { x: 44, y: 34, w: 856, h: 220 }
  const band = plot.w / HOURS.length
  const bar = narrow ? 12 : 24
  const y = (v: number) => plot.y + plot.h - (v / 320) * plot.h
  const peak = Math.max(...HOURS.map(([, v]) => v))
  const small = narrow ? 12.5 : 13
  return (
    <svg viewBox={`0 0 ${w} ${plot.y + plot.h + 46}`} className={`h-auto w-full font-japanese ${narrow ? "max-w-[26rem] lg:hidden" : "hidden lg:block"}`} aria-hidden="true">
      {[0, 100, 200, 300].map((v) => (
        <g key={v}>
          <path d={`M${plot.x} ${y(v)} H${w}`} stroke={v === 0 ? "#94a3b8" : "#dde5f0"} strokeWidth="1" />
          <text x={plot.x - 6} y={y(v) + 4} fontSize={small} textAnchor="end" fill={SUB}>{v}</text>
        </g>
      ))}
      <text x="0" y="17" fontSize={small} fill={SUB}>時間</text>
      {HOURS.map(([label, v], i) => {
        const cx = plot.x + band * (i + 0.5)
        const r = Math.min(4, (plot.y + plot.h - y(v)) / 2)
        const base = plot.y + plot.h
        const month = label.slice(5, -1)
        return (
          <g key={label} className="group">
            <g>
              <rect x={plot.x + band * i} y={plot.y} width={band} height={plot.h} fill="transparent" />
            </g>
            <path d={`M${cx - bar / 2} ${base} V${y(v) + r} Q${cx - bar / 2} ${y(v)} ${cx - bar / 2 + r} ${y(v)} H${cx + bar / 2 - r} Q${cx + bar / 2} ${y(v)} ${cx + bar / 2} ${y(v) + r} V${base} Z`} fill={BLUE} className="transition-colors group-hover:fill-[#1d4ed8]" />
            <text x={cx} y={y(v) - 7} fontSize={narrow ? 12.5 : 14} fontWeight="700" textAnchor="middle" fill={INK} className={v === peak ? "" : "opacity-0 transition-opacity group-hover:opacity-100"}>{Math.round(v)}</text>
            <text x={cx} y={base + 18} fontSize={small} textAnchor="middle" fill={SUB}>{month}</text>
            {narrow || (i > 0 && i < HOURS.length - 1) ? null : <text x={cx} y={y(v) - 7} fontSize="12.5" textAnchor="middle" fill={SUB} className="group-hover:opacity-0">{i === 0 ? "27日から" : "1日まで"}</text>}
            {i === 0 || month === "1" ? <text x={cx - (narrow ? 6 : 12)} y={base + 38} fontSize={small} fontWeight="700" fill={SUB}>{label.slice(0, 5)}</text> : null}
          </g>
        )
      })}
    </svg>
  )
}

export function VoiceVolume() {
  return (
    <figure className="mt-14 max-w-4xl">
      <figcaption className={CAPTION}>貯まった声の記録</figcaption>
      <dl className="mt-5 flex flex-wrap gap-x-12 gap-y-4">
        {[["会話", "14,577", "件"], ["音声", "3,411", "時間"]].map(([label, value, unit]) => (
          <div key={label}>
            <dt className="japanese-text text-[14px] text-blue-700">{label}</dt>
            <dd className="mt-1 text-slate-800">
              <span className="text-[34px] md:text-[48px] font-semibold leading-none tracking-[-0.01em]">{value}</span>
              <span className="ml-1.5 japanese-text text-[16px]">{unit}</span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 japanese-text text-[14px] text-slate-600">月ごとの音声の長さ</p>
      <div role="img" aria-label="月ごとの音声の長さの棒グラフ。2025年10月以降、多くの月で200時間を超え、いちばん多い2025年12月は約310時間。" className="mt-3">
        <HoursChart />
        <HoursChart narrow />
      </div>
      <p className={NOTE}>身につける小さな録音機「Limitless Pendant」で記録した、2025年9月27日から2026年12月1日までの分です。最初の月は途中から、最後の月は途中までの記録です。会議の録音など、ほかの方法で残した記録は含みません。</p>
      <details className="mt-3 font-japanese text-[14px] text-slate-700">
        {/* 棒の上の数字は、マウスを重ねた時にしか出ない。指でも読めるように、同じ数字を表でも置く。 */}
        <summary className="min-h-[44px] w-fit cursor-pointer py-[11px] leading-[22px] text-blue-700 underline underline-offset-4">数字を表で見る</summary>
        <table className="mt-1 border-collapse">
          <thead>
            <tr className="border-b border-blue-500/25 text-left">
              <th scope="col" className="py-1.5 pr-8 font-bold">月</th>
              <th scope="col" className="py-1.5 text-right font-bold">音声の長さ</th>
            </tr>
          </thead>
          <tbody>
            {HOURS.map(([label, v], i) => (
              <tr key={label} className="border-b border-blue-500/15">
                <th scope="row" className="py-1.5 pr-8 text-left font-normal">{label}{i === 0 ? "（27日から）" : i === HOURS.length - 1 ? "（1日まで）" : ""}</th>
                <td className="py-1.5 text-right tabular-nums">約{Math.round(v)}時間</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}

// 関連するページへの 1 行。
export function RelatedRow({ href, name, text }: { href: string; name: string; text: string }) {
  return (
    <li className="relative border-b border-blue-500/25 py-5 transition-colors hover:bg-blue-50/60 md:grid md:grid-cols-[17rem_1fr] md:gap-8">
      <a href={href} className="japanese-text text-[16px] md:text-[17px] leading-[1.7] text-blue-600 underline underline-offset-4 after:absolute after:inset-0">{name}</a>
      <p className="mt-1 font-japanese font-normal text-[15px] md:mt-0 md:text-[16px] leading-[1.75] text-slate-800">{text}</p>
    </li>
  )
}

const TALK: { who: "仲間" | "自分"; text: string; tag: string; note?: string }[] = [
  { who: "仲間", text: "チラシの色、変えるの？ いまのもきれいなのに。", tag: "雑談のひとこと" },
  { who: "自分", text: "駅の掲示板だと、まわりが白い紙ばかりで埋もれちゃうんだよね。", tag: "暗黙知", note: "まだ言葉にしていなかった理由" },
  { who: "仲間", text: "じゃあ、遠くからでも目にとまる色がいいね。", tag: "別の見方" },
  { who: "自分", text: "それだ。地図を大きくするのと一緒に、色も変えよう。", tag: "新しい案" },
]

// 仲間との会話の流れで、本人も言葉にしていなかったことが出てくる例。左が仲間、右が自分。
export function DrawnOut() {
  return (
    <figure className="max-w-2xl pt-4">
      <figcaption className={CAPTION}>仲間と話していると、ふと言葉になる</figcaption>
      <ol role="list" className="mt-5 space-y-4">
        {TALK.map(({ who, text, tag, note }) => {
          const me = who === "自分"
          const key = tag === "暗黙知"
          return (
            <li key={text} className={`flex flex-col ${me ? "items-end" : "items-start"}`}>
              <p className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${me ? "justify-end" : ""} font-japanese text-[13px] leading-[1.6] text-slate-600`}>
                <span>{who}</span>
                <span className={`rounded-full px-2.5 py-[2px] text-[12px] font-bold leading-[1.5] ${key ? "bg-blue-600 text-white" : "border border-blue-600 text-blue-700"}`}>{tag}</span>
                {note ? <span>{note}</span> : null}
              </p>
              <p className={`mt-1.5 max-w-[92%] rounded-2xl border-[1.5px] px-5 py-3 font-japanese text-[16px] md:text-[17px] leading-[1.75] text-slate-800 ${me ? "rounded-tr-sm" : "rounded-tl-sm"} ${key ? "border-blue-600 bg-[#dbe7ff]" : me ? "border-blue-600 bg-white" : "border-slate-300 bg-white"}`}>
                {text}
              </p>
            </li>
          )
        })}
      </ol>
      <p className={NOTE}>例は、前のチラシの話の続きです。つくりものです。</p>
    </figure>
  )
}

const TALKS = [
  { head: "ひとつの会話", text: "話すなかで、気づいていなかったことが言葉になる。", breaks: "話すなかで、/気づいて/いなかった/ことが/言葉になる。", d: 88 },
  { head: "次の会話", text: "記録とAIの支えがあるので、前の気づきから話が深まる。", breaks: "記録と/AIの/支えが/あるので、/前の/気づきから/話が/深まる。", d: 66 },
  { head: "その次の会話", text: "思いがけない発見や、次の仕事が生まれていく。", breaks: "思いがけない/発見や、/次の/仕事が/生まれていく。", d: 45 },
] as const

// 2 つの円は自分と仲間。会話を重ねるほど、言葉になったこと（重なり）が大きくなる。
export function GrowingTalk() {
  const r = 48
  const cy = 70
  return (
    <figure className="pt-4">
      <figcaption className={CAPTION}>いい会話が、いい会話を生む</figcaption>
      <ol role="list" className="mt-5 grid grid-cols-1 gap-y-5 md:grid-cols-3 md:gap-x-8">
        {TALKS.map(({ head, text, breaks, d }, i) => {
          const left = 100 - d / 2
          const right = 100 + d / 2
          return (
            <li key={head} className="relative grid grid-cols-[11rem_1fr] items-center gap-4 md:block">
              <svg viewBox="0 0 200 126" aria-hidden="true" className="h-auto w-full font-japanese">
                <defs>
                  <clipPath id={`talk-${i}`}><circle cx={left} cy={cy} r={r} /></clipPath>
                </defs>
                <circle cx={left} cy={cy} r={r} fill={PALE} />
                <circle cx={right} cy={cy} r={r} fill={PALE} />
                <circle cx={right} cy={cy} r={r} fill={BLUE} clipPath={`url(#talk-${i})`} />
                <circle cx={left} cy={cy} r={r} fill="none" stroke={BLUE} strokeWidth="1.5" />
                <circle cx={right} cy={cy} r={r} fill="none" stroke={BLUE} strokeWidth="1.5" />
                <text x={left - r + d / 2} y={cy + 5} fontSize="14.5" fontWeight="700" textAnchor="middle" fill={INK}>自分</text>
                <text x={right + r - d / 2} y={cy + 5} fontSize="14.5" fontWeight="700" textAnchor="middle" fill={INK}>仲間</text>
                {i === 2 ? (
                  <g fill={BLUE}>
                    <path d="M100 20 V6 M84 22 L77 10 M116 22 L123 10" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
                  </g>
                ) : null}
              </svg>
              {i < TALKS.length - 1 ? (
                <svg viewBox="0 0 12 20" aria-hidden="true" className="absolute -right-[1.35rem] top-[30%] z-10 hidden h-5 w-3 md:block">
                  <path d="M3 4 9 10 3 16" fill="none" stroke={LINE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : null}
              <p className="md:mt-3">
                <span className="block japanese-text text-[16px] md:text-[17px] leading-[1.5] text-blue-600">{head}</span>
                <span className={`mt-0.5 block font-japanese text-[14px] md:text-[15px] leading-[1.7] text-slate-700 ${SHORT}`}><KeepWords text={text} breaks={breaks} soft /></span>
              </p>
            </li>
          )
        })}
      </ol>
      <p className={NOTE}>青い重なりは、2人のあいだで言葉になったことです。</p>
    </figure>
  )
}
