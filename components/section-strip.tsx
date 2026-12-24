"use client"

import { useEffect, useRef, useState, type FocusEvent } from "react"

// 長い一覧のページで、固定メニューの下に残る 1 段の帯。年や種類の節へ 1 回で移れて、いまどの節にいるかが分かる。
// 中身は、ふつうのページ内リンク（#…）の並び。スクリプトが動かない時も、リンクとしてそのまま働く。
// 狭い幅では、横に送れる 1 列にする（折り返すと、固定メニューと合わせて画面の上を取りすぎるため）。
// 札が入りきらない時は、続きのある側の端の札を薄くして、まだ札があることを示す（薄くする指定は app/globals.css）。
// 丸い枠と地の色は外の箱に、横に送る並びは中に置く（札を薄くしても、枠の形はそのまま残る）。
// 貼り付く位置は、固定メニューの下の端から 7px ほど空けた所（メニューの高さは、狭い幅で約 60px、広い幅で約 74px）。
// 飛び先の上の余白は、帯の高さぶん要る。帯と飛び先を strip-scope の箱で囲むと、中の id に余白が付く（app/globals.css）。
//
// label: 読み上げ用の、この並びの名前。
// items: id＝飛び先の id、name＝札の文字、label＝文字だけでは分かりにくい札（年だけの札など）の読み上げ用の名前。
//        head＝まとまりの頭の札（一覧が 2 つあるページで、まとまりの境に細い線を引く）。
// current / onSelect: 絞り込みのように、呼ぶ側が「いま」を決める時に渡す。渡さない時は、画面の位置から自分で決める。
// stick: "narrow" にすると、広い幅では貼り付けない（左に残る見出しのあるページで、帯と見出しが重なるため）。
export type StripItem = { id: string; name: string; label?: string; head?: boolean }

// 帯の端を薄くする幅（px）。app/globals.css の .section-strip-list の指定と同じ値にする。
const FADE = 44

export default function SectionStrip({ label, items, current, onSelect, stick = "always", className = "" }: { label: string; items: readonly StripItem[]; current?: string; onSelect?: (id: string) => void; stick?: "always" | "narrow"; className?: string }) {
  const bar = useRef<HTMLElement>(null)
  const list = useRef<HTMLUListElement>(null)
  const [seen, setSeen] = useState<string | null>(null)
  const [more, setMore] = useState({ left: false, right: false })
  const controlled = current !== undefined
  const active = controlled ? current : seen

  // 画面の位置から、いまいる節を決める。帯のすぐ下の線を越えた節のうち、いちばん後ろの物。
  useEffect(() => {
    if (controlled) return
    let frame = 0
    const measure = () => {
      frame = 0
      if (!bar.current) return
      const line = bar.current.getBoundingClientRect().bottom + 48
      let now: string | null = null
      for (const item of items) {
        const target = document.getElementById(item.id)
        if (target && target.getBoundingClientRect().top <= line) now = item.id
      }
      setSeen(now)
    }
    const request = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }
    measure()
    window.addEventListener("scroll", request, { passive: true })
    window.addEventListener("resize", request)
    return () => {
      if (frame) cancelAnimationFrame(frame)
      window.removeEventListener("scroll", request)
      window.removeEventListener("resize", request)
    }
  }, [controlled, items])

  // いまの札が帯の外に隠れている時は、帯の中だけを横に送って見える所へ出す（ページは動かさない）。
  // どの節にもいない時（ページの頭へ戻った時）は、帯も頭へ戻す。
  useEffect(() => {
    const row = list.current
    if (!row || row.scrollWidth <= row.clientWidth) return
    const here = row.querySelector<HTMLElement>("[aria-current]")?.parentElement
    row.scrollLeft = here ? here.offsetLeft - (row.clientWidth - here.offsetWidth) / 2 : 0
  }, [active])

  // 帯の中を横に送れる時に、札が続いている側を調べる。
  const count = items.length
  useEffect(() => {
    const row = list.current
    if (!row) return
    const measure = () => {
      const left = row.scrollLeft > 2
      const right = row.scrollLeft + row.clientWidth < row.scrollWidth - 2
      setMore((before) => (before.left === left && before.right === right ? before : { left, right }))
    }
    measure()
    row.addEventListener("scroll", measure, { passive: true })
    window.addEventListener("resize", measure)
    // 字の形（フォント）が後から届くと札の幅が変わるので、届いた後にもう一度測る。
    document.fonts?.ready.then(measure)
    return () => {
      row.removeEventListener("scroll", measure)
      window.removeEventListener("resize", measure)
    }
  }, [count])

  // キーボードで札に移った時、その札が端の薄い所に掛かっていたら、帯の中だけを横に送って、濃い所へ出す
  // （ブラウザーは、一部でも見えている札は送らないことがある）。帯より広い札は、頭を見せる。
  // 指やマウスで押した時は送らない（押している途中で札が動くと、押した先がずれるため）。
  const reveal = (event: FocusEvent<HTMLUListElement>) => {
    const row = event.currentTarget
    const link = event.target as HTMLElement
    const tag = link.closest("li")
    if (!tag || row.scrollWidth <= row.clientWidth || !link.matches(":focus-visible")) return
    const pad = FADE + 2 // 位置は整数に丸めて返るので、そのぶん少し余分に取る
    const start = tag.offsetLeft - pad // 札の左の端が、左の薄い所のすぐ内側に来る送り
    const end = tag.offsetLeft + tag.offsetWidth + pad - row.clientWidth // 札の右の端が、右の薄い所のすぐ内側に来る送り
    if (row.scrollLeft > start || end > start) row.scrollLeft = Math.max(0, start)
    else if (row.scrollLeft < end) row.scrollLeft = Math.min(row.scrollWidth - row.clientWidth, end)
  }

  return (
    <nav ref={bar} aria-label={label} className={`pointer-events-none sticky top-[92px] lg:top-[106px] z-30 ${stick === "narrow" ? "xl:static" : ""} ${className}`}>
      <div className="mx-auto max-w-7xl px-3 md:px-6">
        <div className="pointer-events-auto w-fit max-w-full rounded-full border border-blue-500/25 bg-white/95 px-1 shadow-sm backdrop-blur-sm">
          <ul ref={list} role="list" onFocus={reveal} data-more-left={more.left ? "" : undefined} data-more-right={more.right ? "" : undefined} className="section-strip-list relative flex items-center overflow-x-auto rounded-full">
            {items.map((item, i) => {
              const here = item.id === active
              return (
                <li key={item.id} className={`shrink-0 ${item.head && i > 0 ? "relative ml-1.5 pl-1.5 before:absolute before:left-0 before:top-1/2 before:h-5 before:w-px before:-translate-y-1/2 before:bg-blue-500/30 before:content-['']" : ""}`}>
                  {/* 押せる高さは 44px。色の付く所は、帯の枠に触れないように少し小さくする。 */}
                  <a
                    href={`#${item.id}`}
                    aria-label={item.label}
                    aria-current={here ? (controlled ? "true" : "location") : undefined}
                    onClick={onSelect ? () => onSelect(item.id) : undefined}
                    className="group inline-flex h-11 items-center rounded-full px-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-700"
                  >
                    <span className={`inline-flex h-9 items-center whitespace-nowrap rounded-full px-3.5 lg:px-2.5 xl:px-3.5 japanese-text text-[14px] md:text-[15px] leading-none transition-colors ${here ? "bg-blue-600 text-white" : "text-blue-700 group-hover:bg-blue-50 group-hover:text-blue-800"}`}>
                      {item.name}
                    </span>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </nav>
  )
}
