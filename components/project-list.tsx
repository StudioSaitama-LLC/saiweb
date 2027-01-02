"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import ExternalLink from "@/components/external-link"
import ProjectVisual, { PHONE_SIZES } from "@/components/project-visual"
import type { ProjectVisual as Visual } from "@/lib/visuals"

// 一覧の 1 行ぶん。ページ（サーバー側）で lib/projects.ts から作って渡す。
// areas の label は絞り込みの判定に使う名前（英語）、labelJa は画面に出す名前。
export type ProjectListItem = {
  slug: string
  name: string
  start: number
  period: string
  summary: string
  family?: string
  visual?: Visual
  areas: { label: string; labelJa: string; tags: string[] }[]
  href?: string // 個別のページ
  url?: string // 外のサイト
  urlLabel?: string
}

export type ProjectListArea = { label: string; labelJa: string; items: readonly string[] }

const VIEWS = [
  { key: "cards", label: "カード" },
  { key: "table", label: "表" },
  { key: "years", label: "年ごと" },
] as const
type View = (typeof VIEWS)[number]["key"]
const isView = (value: string | null): value is View => VIEWS.some((v) => v.key === value)

// 選んだ見せ方と、一覧を離れた時の位置を、同じタブの中でだけ覚えておく（sessionStorage）。個別のページから戻った時に、同じ見せ方の同じ位置へ戻すため。
// 見せ方ごとに URL は分けない（同じ中身のページが増えるのを避ける）。
const VIEW_KEY = "projects-view"
const Y_KEY = "projects-y"
const stored = (key: string) => {
  try {
    return window.sessionStorage.getItem(key)
  } catch {
    return null
  }
}
const store = (key: string, value: string) => {
  try {
    window.sessionStorage.setItem(key, value)
  } catch {
    // 覚えられない設定のブラウザーでは、何もしない（一覧はカードから始まる）。
  }
}

// 絞り込み。area は 4 つの領域、tag は事業内容の 1 語。画面に絞り込みのボタンは置かず、# つきのリンク（人に送るリンクなど）で開いたときだけ効く。
type Filter = { kind: "area" | "tag"; value: string } | null

// 取り組みの一覧（1 つの並び）。中身は最初から 1 つの HTML に全部入っていて、カード・表・年ごとは見せ方（CSS）だけを切り替える。
// 見せ方ごとに URL や HTML を分けない（同じ中身のページが増えるのを避ける）。絞り込みも、同じページの中で行を隠すだけ。
// 絞り込みは # の後ろに残す（例 /projects/#tag=DX）。個別のページから戻ったときや、人に送ったときに、同じ絞り込みで開く。
// 個別のページがある取り組みは、カード（表と年ごとでは行）のどこを押しても、そのページへ移る。
export default function ProjectList({ items, areas, children }: { items: ProjectListItem[]; areas: ProjectListArea[]; children?: ReactNode }) {
  const [view, setView] = useState<View>("cards")
  const [filter, setFilter] = useState<Filter>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  // 見せ方を戻した後に送る先（# で指された行か、戻ってきた時の、離れる前の位置）と、その見せ方。
  // 見せ方が画面に反映される前に送ると、カードの並びで測った位置になるので、見せ方も一緒に覚えておく。
  const target = useRef<{ row?: string; y?: number; view: View } | null>(null)

  useEffect(() => {
    const read = () => {
      const params = new URLSearchParams(window.location.hash.slice(1))
      const tag = params.get("tag")
      const area = params.get("area")
      if (tag && areas.some((a) => a.items.includes(tag))) setFilter({ kind: "tag", value: tag })
      else if (area && areas.some((a) => a.label === area)) setFilter({ kind: "area", value: area })
      else return setFilter(null)
      return true
    }
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]
    const filtered = read()

    // 前に選んだ見せ方に戻す。見せ方が変わると行の位置も変わるので、その後で、見ていた行へ送り直す。
    const before = stored(VIEW_KEY)
    const restored = isView(before) && before !== "cards" ? before : null
    if (restored) setView(restored)
    const hash = window.location.hash.slice(1)
    const left = stored(Y_KEY)
    if (restored && left !== null && (entry?.type === "back_forward" || entry?.type === "reload")) {
      // 「戻る」と読み直しで帰ってきた時。ブラウザが戻す位置はカードの並びで測った位置なので、離れる前の位置へ送り直す。
      // # で行を指して開いた一覧でも、戻ってきた時は、指された行ではなく、見ていた位置を優先する。
      target.current = { y: Number(left), view: restored }
    } else if (items.some((item) => item.slug === hash)) {
      // 個別のページの「一覧へ」などから、行を指して開いた時（/projects/#<slug>）。
      if (restored) target.current = { row: hash, view: restored }
    } else if (filtered && entry?.type === "navigate") {
      // 絞り込みのリンクから来たときは、結果の見出しまで送る（スマホでは、頭の文で 1 画面ほど下になる）。
      // 「戻る」と読み直しでは、ブラウザが元の位置に戻すので送らない。
      requestAnimationFrame(() => document.getElementById("all-heading")?.scrollIntoView({ block: "start" }))
    }

    // 一覧を離れる時に、見ていた位置を覚える。
    const leave = () => store(Y_KEY, String(Math.round(window.scrollY)))
    window.addEventListener("pagehide", leave)
    window.addEventListener("hashchange", read)
    return () => {
      window.removeEventListener("pagehide", leave)
      window.removeEventListener("hashchange", read)
    }
  }, [areas, items])

  // 見せ方が画面に反映された後で、覚えていた先へ送る。
  useEffect(() => {
    if (!target.current || target.current.view !== view) return
    const { row, y } = target.current
    target.current = null
    const el = row ? document.getElementById(row) : null
    if (row && !el) return
    const go = () => (el ? el.scrollIntoView({ block: "start" }) : window.scrollTo(0, y ?? 0))
    go()
    // 「戻る」の時は、ブラウザが後から元の位置へ戻すことがあるので、ページを読み終えた後にもう一度送る。
    if (document.readyState !== "complete") window.addEventListener("load", () => requestAnimationFrame(go), { once: true })
  }, [view])

  const choose = (next: View) => {
    setView(next)
    store(VIEW_KEY, next)
  }

  const select = (next: Filter) => {
    setFilter(next)
    const { pathname, search } = window.location
    window.history.replaceState(null, "", `${pathname}${search}${next ? `#${next.kind}=${encodeURIComponent(next.value)}` : ""}`)
    // 絞り込みをやめた後も、キーボードの位置が見出しから続くようにする。
    if (next === null) headingRef.current?.focus()
  }

  const inArea = (item: ProjectListItem, label: string) => item.areas.some((a) => a.label === label)
  const matches = (item: ProjectListItem) =>
    filter === null || (filter.kind === "area" ? inArea(item, filter.value) : item.areas.some((a) => a.tags.includes(filter.value)))
  const visibleCount = items.filter(matches).length
  const area = filter?.kind === "area" ? filter.value : null
  const heading = filter === null ? "主な取り組み" : `「${areas.find((a) => a.label === area)?.labelJa ?? filter.value}」の取り組み`

  // 「年ごと」では、始めた年の新しい順に並べ替える（同じ年の中は、もとの順のまま）。カードと表は、もとの順（自分たちで始めたことが先）。
  const ordered = view === "years" ? [...items].sort((a, b) => b.start - a.start) : items

  // 年ごとの見せ方で、その年の最初の行にだけ年を大きく出す（絞り込みで隠れた行は数えない）。
  let lastYear: number | null = null
  const rows = ordered.map((item) => {
    const visible = matches(item)
    const yearFirst = visible && item.start !== lastYear
    if (visible) lastYear = item.start
    return { item, visible, yearFirst }
  })

  return (
    <>
      <section aria-labelledby="all-heading" className="max-w-7xl mx-auto px-6 mt-12">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 id="all-heading" ref={headingRef} tabIndex={-1} className="scroll-mt-28 japanese-text text-[26px] md:text-[34px] leading-[1.4] text-blue-600 focus:outline-none">
            {heading}<span className="whitespace-nowrap">（{visibleCount}件）</span>
          </h2>
          <div className="flex items-center gap-3">
            <span id="project-view-label" className="japanese-text text-sm text-blue-700">表示</span>
            <div role="group" aria-labelledby="project-view-label" className="inline-flex rounded-full border-2 border-blue-600 bg-white/80 p-1">
              {VIEWS.map((v) => (
                <button
                  key={v.key}
                  type="button"
                  aria-pressed={view === v.key}
                  onClick={() => choose(v.key)}
                  className={`japanese-text text-sm min-h-[40px] px-5 rounded-full transition-colors ${view === v.key ? "bg-blue-600 text-white" : "text-blue-600 hover:bg-blue-50"}`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        {/* # つきのリンクで絞り込んだときと、絞り込みをやめたときに、件数を読み上げに伝える。 */}
        <p role="status" className="sr-only">{filter === null ? "" : `${heading}、${visibleCount}件を表示しています`}</p>
        <p className="mt-4 max-w-[52em] font-japanese font-normal text-[15px] leading-[1.75] text-slate-600">
          {view === "years" ? "始めた年の新しい順に並べています。" : "自分たちで始めたことを先に、あとは新しい順に並べています。"}
          「2020年〜」のように終わりの年が無いものは、いまも続いている取り組みです。
          {filter !== null ? (
            <button type="button" onClick={() => select(null)} className="ml-2 min-h-[24px] font-bold text-blue-700 underline underline-offset-4 hover:text-blue-800">
              絞り込みをやめる
            </button>
          ) : null}
        </p>

        <div className="pj-head japanese-text" data-view={view} aria-hidden="true">
          <span>写真</span>
          <span>年</span>
          <span>取り組み</span>
          <span>内容</span>
          <span>領域</span>
        </div>

        <ol className="pj-list mt-8" data-view={view}>
          {rows.map(({ item, visible, yearFirst }, index) => (
            <li key={item.slug} id={item.slug} hidden={!visible} data-year-first={yearFirst} className="scroll-mt-28">
              <div className="pj-year" aria-hidden="true">{item.start}</div>
              {/* 個別のページがある行（pj-linked）は、題のリンクを行いっぱいに広げて、どこを押しても移れるようにする。 */}
              <article className={`pj-card${item.href ? " pj-linked group" : ""}`}>
                <div className="pj-visual">{item.visual ? <ProjectVisual visual={item.visual} sizes={`(min-width: 1280px) 390px, (min-width: 1100px) 32vw, (min-width: 768px) 48vw, ${PHONE_SIZES}`} eager={index < 3} zoom={Boolean(item.href)} /> : null}</div>
                <p className="pj-period">{item.period}</p>
                <div className="pj-title">
                  <h3>{item.href ? <a href={item.href} className="pj-main">{item.name}</a> : item.name}</h3>
                  {item.family ? <p className="pj-family">{item.family}</p> : null}
                </div>
                <div className="pj-body">
                  <p>{item.summary}</p>
                  {item.href || item.url ? (
                    <p className="pj-links">
                      {/* 「くわしく見る」は、押せることを示す飾り（行き先は題のリンクと同じなので、リンクを 2 本にしない）。 */}
                      {item.href ? <span aria-hidden="true" className="pj-more">くわしく見る</span> : null}
                      {item.url ? (
                        <ExternalLink href={item.url} className="pj-out">{item.urlLabel}</ExternalLink>
                      ) : null}
                    </p>
                  ) : null}
                </div>
                <dl className="pj-areas">
                  {item.areas.map((a) => (
                    <div key={a.label}>
                      <dt>{a.labelJa}</dt>
                      <dd>{a.tags.join("・")}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            </li>
          ))}
        </ol>
        {children}
      </section>
    </>
  )
}
