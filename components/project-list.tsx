"use client"

import { useEffect, useState, type ReactNode } from "react"
import ProjectVisual from "@/components/project-visual"
import type { ProjectVisual as Visual } from "@/lib/visuals"

// 一覧の 1 行ぶん。ページ（サーバー側）で lib/projects.ts から作って渡す。
export type ProjectListItem = {
  slug: string
  name: string
  start: number
  period: string
  summary: string
  family?: string
  visual?: Visual
  areas: { label: string; tags: string[] }[]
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

// 絞り込み。area は 4 つの領域、tag は事業内容の 1 語（トップの SPECIALITY のリンクは area で来る。tag は、人に送るリンクなどで使える）。
type Filter = { kind: "area" | "tag"; value: string } | null

// 取り組みの一覧（1 つの並び）。中身は最初から 1 つの HTML に全部入っていて、カード・表・年ごとは見せ方（CSS）だけを切り替える。
// 見せ方ごとに URL や HTML を分けない（同じ中身のページが増えるのを避ける）。絞り込みも、同じページの中で行を隠すだけ。
// 絞り込みは # の後ろに残す（例 /projects/#tag=DX）。個別のページから戻ったときや、人に送ったときに、同じ絞り込みで開く。
export default function ProjectList({ items, areas, children }: { items: ProjectListItem[]; areas: ProjectListArea[]; children?: ReactNode }) {
  const [view, setView] = useState<View>("cards")
  const [filter, setFilter] = useState<Filter>(null)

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
    // 絞り込みのリンクから来たときは、結果の見出しまで送る（スマホでは、頭の文とボタンで 1 画面半ほど下になる）。
    // 「戻る」と読み直しでは、ブラウザが元の位置に戻すので送らない。
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]
    if (read() && entry?.type === "navigate") {
      requestAnimationFrame(() => document.getElementById("all-heading")?.scrollIntoView({ block: "start" }))
    }
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [areas])

  const select = (next: Filter) => {
    setFilter(next)
    const { pathname, search } = window.location
    window.history.replaceState(null, "", `${pathname}${search}${next ? `#${next.kind}=${encodeURIComponent(next.value)}` : ""}`)
  }

  const inArea = (item: ProjectListItem, label: string) => item.areas.some((a) => a.label === label)
  const matches = (item: ProjectListItem) =>
    filter === null || (filter.kind === "area" ? inArea(item, filter.value) : item.areas.some((a) => a.tags.includes(filter.value)))
  const visibleCount = items.filter(matches).length
  const area = filter?.kind === "area" ? filter.value : null
  const heading = filter === null ? "主な取り組み" : `「${areas.find((a) => a.label === area)?.labelJa ?? filter.value}」の取り組み`

  // 年ごとの見せ方で、その年の最初の行にだけ年を大きく出す（絞り込みで隠れた行は数えない）。
  let lastYear: number | null = null
  const rows = items.map((item) => {
    const visible = matches(item)
    const yearFirst = visible && item.start !== lastYear
    if (visible) lastYear = item.start
    return { item, visible, yearFirst }
  })

  const filterButton = (active: boolean) =>
    `flex flex-col justify-start text-left rounded-2xl border-2 px-4 py-3 transition-colors ${active ? "bg-blue-600 border-blue-600 text-white" : "bg-white/80 border-blue-400 text-blue-700 hover:bg-blue-50"}`

  return (
    <>
      <section aria-labelledby="filter-heading" className="max-w-7xl mx-auto px-6 mt-12">
        <h2 id="filter-heading" className="japanese-text text-[20px] md:text-[24px] text-blue-600">仕事の内容から探す</h2>
        <div role="group" aria-labelledby="filter-heading" className="mt-5 grid grid-cols-2 lg:grid-cols-5 gap-3">
          <button type="button" aria-pressed={filter === null} onClick={() => select(null)} className={`${filterButton(filter === null)} col-span-2 lg:col-span-1`}>
            <span className="japanese-text block text-base">すべて</span>
            <span className="japanese-text block text-sm mt-1">{items.length}件</span>
          </button>
          {areas.map((a) => (
            <button key={a.label} type="button" aria-pressed={area === a.label} onClick={() => select(area === a.label ? null : { kind: "area", value: a.label })} className={filterButton(area === a.label)}>
              <span className="flex flex-wrap items-baseline justify-between gap-x-2 font-bold text-[15px] sm:text-base leading-[1.4]">
                <span>{a.label}</span>
                <span className="japanese-text text-sm">{items.filter((item) => inArea(item, a.label)).length}件</span>
              </span>
              <span className="font-japanese font-normal block text-[12px] leading-[1.6] mt-1">
                {a.labelJa}：{a.items.join("・")}
              </span>
            </button>
          ))}
        </div>
        <p role="status" className="sr-only">{filter === null ? "" : `${heading}、${visibleCount}件を表示しています`}</p>
      </section>

      <section aria-labelledby="all-heading" className="max-w-7xl mx-auto px-6 mt-14">
        <h2 id="all-heading" className="scroll-mt-28 japanese-text text-[26px] md:text-[34px] leading-[1.4] text-blue-600">
          {heading}<span className="whitespace-nowrap">（{visibleCount}件）</span>
        </h2>
        <p className="mt-3 mb-8 font-japanese font-normal text-[15px] leading-[1.75] text-slate-600">
          新しい順に並べています。表示は、カード・表・年ごとから選べます。
          {filter !== null ? (
            <button type="button" onClick={() => select(null)} className="ml-2 min-h-[24px] font-bold text-blue-700 underline underline-offset-4 hover:text-blue-800">
              絞り込みをやめる
            </button>
          ) : null}
        </p>
        <div className="flex flex-wrap items-center justify-end gap-3">
          <span id="project-view-label" className="japanese-text text-sm text-blue-700">表示</span>
          <div role="group" aria-labelledby="project-view-label" className="inline-flex rounded-full border-2 border-blue-600 bg-white/80 p-1">
            {VIEWS.map((v) => (
              <button
                key={v.key}
                type="button"
                aria-pressed={view === v.key}
                onClick={() => setView(v.key)}
                className={`japanese-text text-sm min-h-[40px] px-5 rounded-full transition-colors ${view === v.key ? "bg-blue-600 text-white" : "text-blue-600 hover:bg-blue-50"}`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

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
              <article className="pj-card">
                <div className="pj-visual">{item.visual ? <ProjectVisual visual={item.visual} eager={index < 3} /> : null}</div>
                <p className="pj-period">{item.period}</p>
                <div className="pj-title">
                  <h3>{item.href ? <a href={item.href}>{item.name}</a> : item.name}</h3>
                  {item.family ? <p className="pj-family">{item.family}</p> : null}
                </div>
                <div className="pj-body">
                  <p>{item.summary}</p>
                  {item.href || item.url ? (
                    <p className="pj-links">
                      {item.href ? <a href={item.href}>くわしく見る</a> : null}
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                          {item.urlLabel}
                          <span aria-hidden="true"> ↗</span>
                        </a>
                      ) : null}
                    </p>
                  ) : null}
                </div>
                <dl className="pj-areas">
                  {item.areas.map((a) => (
                    <div key={a.label}>
                      <dt>{a.label}</dt>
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
