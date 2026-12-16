"use client"

import { useState } from "react"

// 一覧の 1 行ぶん。ページ（サーバー側）で lib/projects.ts から作って渡す。
export type ProjectListItem = {
  slug: string
  name: string
  start: number
  period: string
  summary: string
  family?: string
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

// すべての取り組みの一覧。中身は最初から 1 つの HTML に全部入っていて、カード・表・年ごとは見せ方（CSS）だけを切り替える。
// 見せ方ごとに URL や HTML を分けない（同じ中身のページが増えるのを避ける）。領域の絞り込みも、同じページの中で行を隠すだけ。
export default function ProjectList({ items, areas }: { items: ProjectListItem[]; areas: ProjectListArea[] }) {
  const [view, setView] = useState<View>("cards")
  const [area, setArea] = useState<string | null>(null)

  const matches = (item: ProjectListItem) => area === null || item.areas.some((a) => a.label === area)
  const count = (label: string) => items.filter((item) => item.areas.some((a) => a.label === label)).length

  // 年ごとの見せ方で、その年の最初の行にだけ年を大きく出す（絞り込みで隠れた行は数えない）。
  let lastYear: number | null = null
  const rows = items.map((item) => {
    const visible = matches(item)
    const yearFirst = visible && item.start !== lastYear
    if (visible) lastYear = item.start
    return { item, visible, yearFirst }
  })

  const filterButton = (active: boolean) =>
    `text-left rounded-2xl border-2 px-4 py-3 transition-colors ${active ? "bg-blue-600 border-blue-600 text-white" : "bg-white/80 border-blue-400 text-blue-700 hover:bg-blue-50"}`

  return (
    <div>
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

      <div role="group" aria-label="領域で絞り込む" className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <button type="button" aria-pressed={area === null} onClick={() => setArea(null)} className={filterButton(area === null)}>
          <span className="japanese-text block text-base">すべて</span>
          <span className="japanese-text block text-sm mt-1">{items.length}件</span>
        </button>
        {areas.map((a) => (
          <button key={a.label} type="button" aria-pressed={area === a.label} onClick={() => setArea(area === a.label ? null : a.label)} className={filterButton(area === a.label)}>
            <span className="flex items-baseline justify-between gap-2 font-bold text-base">
              <span>{a.label}</span>
              <span>{count(a.label)}</span>
            </span>
            <span className="font-japanese font-medium block text-[12px] leading-[1.6] mt-1">
              {a.labelJa}：{a.items.join("・")}
            </span>
          </button>
        ))}
      </div>

      <div className="pj-head japanese-text" data-view={view} aria-hidden="true">
        <span>年</span>
        <span>取り組み</span>
        <span>内容</span>
        <span>領域</span>
      </div>

      <ol className="pj-list mt-8" data-view={view}>
        {rows.map(({ item, visible, yearFirst }) => (
          <li key={item.slug} id={item.slug} hidden={!visible} data-year-first={yearFirst} className="scroll-mt-28">
            <div className="pj-year" aria-hidden="true">{item.start}</div>
            <article className="pj-card">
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
    </div>
  )
}
