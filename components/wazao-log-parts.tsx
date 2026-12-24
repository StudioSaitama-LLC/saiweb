import { Fragment } from "react"
import { KeepWords } from "@/components/project-card"
import { WAZAO_LOG, WAZAO_LOG_PATH, WAZAO_PLACES } from "@/lib/wazao-log"

// 年ごとの写真カード。押すと、活動の記録のその年へ移る（WAZAO-IPPON のページと、活動の記録の頭で使う）。
// 題の後ろの印は、ほかのページへ移る時は「→」、同じページの下へ移る時（onLog。活動の記録の頭）は「↓」。
export function WazaoYearCards({ onLog = false }: { onLog?: boolean }) {
  return (
    <ol role="list" className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {WAZAO_LOG.map((y) => (
        <li key={y.year} className={`group relative overflow-hidden rounded-2xl bg-slate-900 ${y.year === WAZAO_LOG[WAZAO_LOG.length - 1].year ? "col-span-2 md:col-span-3 lg:col-span-2" : ""}`}>
          <img src={y.cover.src} alt="" width={y.cover.width} height={y.cover.height} loading={onLog ? "eager" : "lazy"} decoding="async" className="h-[190px] w-full object-cover opacity-80 transition-transform duration-300 motion-safe:group-hover:scale-[1.03] sm:h-[230px]" />
          {/* 明るい写真の上でも白い文字が読めるように、文字の後ろの暗い重ねを、まん中まで濃いめにする。 */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-[28px] font-extrabold leading-none sm:text-[34px]">{y.year}</p>
            {/* 題は、言葉の切れ目で折る。行の長さをそろえるのは、言葉の切れ目が分かるブラウザー（Chrome の仲間）でだけ
                （分からないブラウザーでそろえると、「注／文」のように、言葉の途中で折れる）。
                分からないブラウザーでは、切れ目のデータ（headBreak）のまとまりの途中では折らない。 */}
            <p className="mt-1.5 japanese-text text-[14px] leading-[1.5] sm:text-[16px] [word-break:auto-phrase] supports-[word-break:auto-phrase]:[text-wrap:balance]">
              <a href={`${onLog ? "" : WAZAO_LOG_PATH}#y${y.year}`} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"><KeepWords text={y.head} breaks={y.headBreak} /></a>
              {/* 印は、折れない空白で題の終わりの言葉につなぐ（印だけが、次の行に落ちない）。暗い写真の上なので、白にする。 */}
              <span aria-hidden="true" className="text-white">{"\u00a0"}{onLog ? "↓" : "→"}</span>
            </p>
            <p className="mt-1 font-japanese text-[12px] text-white/85">{y.items.length}件</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

// 日本の、おおよその形（緯度・経度）。点の地図にするための枠で、正確な海岸線ではない。
const LANDS: [number, number][][] = [
  [[45.5, 141.9], [45, 142.6], [44.4, 143.3], [44, 144.4], [44.35, 145.3], [43.85, 145.1], [43.4, 145.3], [43.35, 145.8], [43.05, 145.1], [42.95, 144.4], [42.6, 143.7], [41.95, 143.2], [42.3, 142.5], [42.6, 141.6], [42.3, 141], [42.5, 140.5], [42.1, 140.7], [41.75, 141.15], [41.75, 140.7], [41.4, 140.2], [41.9, 140.1], [42.5, 139.85], [42.8, 140.3], [43.35, 140.35], [43.2, 141], [43.3, 141.35], [43.9, 141.6], [44.9, 141.7]],
  [[41.5, 140.9], [41.4, 141.45], [40.55, 141.55], [39.65, 142], [39, 141.75], [38.3, 141.5], [38.2, 141], [36.9, 140.85], [36.3, 140.6], [35.72, 140.85], [35.35, 140.4], [34.9, 139.85], [35.3, 139.8], [35.65, 139.9], [35.15, 139.65], [35.3, 139.3], [34.62, 138.85], [35.1, 138.85], [34.6, 138.2], [34.6, 137.05], [35.05, 136.85], [34.6, 136.6], [34.3, 136.9], [33.95, 136.2], [33.45, 135.77], [33.7, 135.35], [34.25, 135.1], [34.65, 135.4], [34.65, 135], [34.75, 134.3], [34.5, 133.8], [34.35, 133.1], [34.2, 132.5], [33.95, 131.9], [33.95, 130.95], [34.4, 130.9], [34.45, 131.4], [34.9, 132.1], [35.45, 132.65], [35.6, 133.1], [35.5, 133.9], [35.65, 134.9], [35.75, 135.25], [35.5, 135.5], [35.65, 136.05], [36.25, 136.15], [36.8, 136.7], [37.4, 136.75], [37.5, 137.3], [37.1, 137], [36.75, 137.1], [37.05, 137.9], [37.2, 138.3], [37.6, 138.75], [38, 139.2], [38.5, 139.55], [39.2, 139.9], [39.9, 139.75], [40.65, 139.9], [41.2, 140.35], [40.9, 140.7], [40.9, 141.1], [41.15, 141.25], [41.2, 140.85]],
  [[34.35, 134.1], [34.2, 134.6], [33.8, 134.75], [33.25, 134.18], [33.5, 133.6], [32.75, 133], [33.2, 132.5], [33.35, 132.05], [33.9, 132.7], [34, 133.3], [34.3, 133.7]],
  [[33.95, 130.95], [33.65, 131.2], [33.6, 131.7], [33.25, 131.95], [32.7, 132], [31.9, 131.45], [31.35, 131.35], [31, 130.7], [31.2, 130.3], [31.9, 130.2], [32.5, 130.4], [32.6, 129.8], [33.2, 129.5], [33.5, 129.9], [33.9, 130.6]],
]
const inside = (la: number, lo: number, poly: [number, number][]) => {
  let hit = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [a, b] = poly[i], [c, d] = poly[j]
    if (a > la !== c > la && lo < ((d - b) * (la - a)) / (c - a) + b) hit = !hit
  }
  return hit
}
const K = 40
const X = (lo: number) => (lo - 129) * K * 0.82
const Y = (la: number) => (45.9 - la) * K
const DOTS = (() => {
  const dots: [number, number][] = []
  for (let la = 30.8; la < 45.8; la += 0.27) for (let lo = 129.1; lo < 146.2; lo += 0.33) if (LANDS.some((poly) => inside(la, lo, poly))) dots.push([Math.round(X(lo)), Math.round(Y(la))])
  return dots
})()
// 沖縄の島々は、左上の空いた所に離して描く。
const INSET = { x: 60, y: 120 }
const place = ([la, lo]: [number, number]) => (la < 30 ? [INSET.x + 44, INSET.y + 34] : [X(lo), Y(la)])

// 「2023・2026年」のような年の文字のうち、記録のある年（log）を、その年の記録へのリンクにする。
function PlaceYears({ years, log }: { years: string; log: string[] }) {
  return (
    <>
      {years.split(/(\d{4})/).map((part, i) =>
        log.includes(part) ? (
          <a key={i} href={`#y${part}`} className="-my-2 inline-block py-2 text-blue-700 underline underline-offset-4 hover:text-blue-800">{part}</a>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  )
}

// 土地の一覧は、活動の記録のページの中だけで使う（年のリンクは、同じページの年の節へ移る）。
export function WazaoMap() {
  return (
    <figure className="grid gap-x-12 gap-y-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
      <svg viewBox="0 0 570 606" role="img" aria-label={`日本の地図。北海道から沖縄まで、和竿を持って訪ねた${WAZAO_PLACES.length}の土地に番号の印がある`} className="h-auto w-full">
        {DOTS.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.1" fill="#a4c1ff" />)}
        <path d={`M${INSET.x - 34} ${INSET.y + 74}h130l34 -34v-70`} fill="none" stroke="#a4c1ff" strokeWidth="1.5" />
        {[[0, 52], [8, 47], [16, 50], [74, 22], [82, 18], [80, 28], [108, -6]].map(([x, y]) => <circle key={x} cx={INSET.x - 14 + x} cy={INSET.y + y} r="4.1" fill="#a4c1ff" />)}
        {WAZAO_PLACES.map((p, i) => {
          const [x, y] = place(p.at)
          return (
            <g key={p.name}>
              <circle cx={x} cy={y} r="14.5" fill="#fff" />
              <circle cx={x} cy={y} r="12.5" fill="#1d4ed8" />
              <text x={x} y={y + 5.5} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">{i + 1}</text>
            </g>
          )
        })}
      </svg>
      <figcaption>
        <ol role="list" className="grid grid-cols-1 gap-x-8 sm:grid-cols-2">
          {WAZAO_PLACES.map((p, i) => (
            <li key={p.name} className="flex gap-3 border-b border-blue-500/20 py-2.5">
              <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-700 text-[12px] font-extrabold text-white">{i + 1}</span>
              <span>
                {/* 土地の名前は押せないので、本文の色にする（押せるのは年）。 */}
                <span className="block japanese-text text-[15px] leading-[1.6] text-slate-800">{p.name}</span>
                <span className="block font-japanese font-normal text-[13px] leading-[1.6] text-slate-700">{p.what}（<PlaceYears years={p.years} log={p.log} />）</span>
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 font-japanese font-normal text-[14px] leading-[1.8] text-slate-700">海外では、ハワイ（2023年）とニューヨーク（2026年）へ。</p>
      </figcaption>
    </figure>
  )
}
