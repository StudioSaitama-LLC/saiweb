"use client"

import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { DOODLES, DOODLE_GROUPS, isOldDoodle, type Doodle, type DoodleGroup } from "@/lib/doodles"

const ICON_BUTTON = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-blue-700 transition-colors hover:bg-blue-100"

type Filter = DoodleGroup | "old"
const FILTERS: { key: Filter | null; label: string }[] = [{ key: null, label: "ぜんぶ" }, { key: "old", label: "昔の絵（2019〜2023年）" }, ...DOODLE_GROUPS]

// 並べ替え用の年月（「2019年」のように月の無いものは、その年の頭に置く）。
const monthOf = (d: Doodle) => {
  const [, year, month] = /^(\d{4})年(?:(\d{1,2})月)?/.exec(d.when) ?? []
  return Number(year) * 12 + Number(month ?? 0)
}
const pickDoodles = (filter: Filter | null) =>
  filter ? DOODLES.filter((d) => (filter === "old" ? isOldDoodle(d) : d.group === filter)).sort((a, b) => monthOf(a) - monthOf(b)) : DOODLES

// 落書き帳の壁。大小のますに絵を敷きつめ、押すと大きく見られる（並びは lib/doodles.ts の順）。
// 種類で絞り込むと、古い順に、高さのそろった行で並べる。
// 住所の # の後ろに種類の名前（例 #gadget・#old）があれば、その種類だけを出した状態で開く。
export default function DoodleWall() {
  const [group, setGroup] = useState<Filter | null>(null)
  const [openId, setOpenId] = useState<string | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = useMemo(() => pickDoodles(group), [group])
  const index = shown.findIndex((d) => d.id === openId)
  const current = index >= 0 ? shown[index] : undefined

  useEffect(() => {
    const read = () => {
      const key = window.location.hash.slice(1)
      if (FILTERS.some((g) => g.key === key)) setGroup(key as Filter)
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [])

  const open = (id: string) => {
    setOpenId(id)
    if (!dialog.current?.open) dialog.current?.showModal()
  }
  const step = useCallback((by: number) => {
    if (index >= 0) setOpenId(shown[(index + by + shown.length) % shown.length].id)
  }, [index, shown])

  return (
    <>
      <div role="group" aria-label="絵の種類で絞り込む" className="max-w-7xl mx-auto px-6 flex flex-wrap gap-2">
        {FILTERS.map((g) => (
          <button
            key={g.label}
            type="button"
            aria-pressed={group === g.key}
            onClick={() => setGroup(g.key)}
            className={`min-h-[44px] rounded-full border px-4 text-[14px] md:text-[15px] japanese-text transition-colors ${group === g.key ? "border-blue-600 bg-blue-600 text-white" : "border-blue-500/40 bg-white text-blue-700 hover:border-blue-600"}`}
          >
            {g.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">{shown.length}点の絵を表示しています</p>

      <div className="doodle-wall mx-auto mt-6 max-w-[1680px] px-3 md:px-6">
        <ul role="list" className={group ? "doodle-rows" : "doodle-grid"}>
          {shown.map((d, i) => (
            <li key={d.id} data-doodle={d.id} className={group ? undefined : `doodle-${d.size}`} style={group ? ({ "--r": d.ratio } as CSSProperties) : undefined}>
              <button type="button" aria-haspopup="dialog" aria-label={`「${d.title}」を大きく見る`} onClick={() => open(d.id)} className="doodle-tile">
                <img src={d.src} alt={d.alt} loading={i < 10 ? "eager" : "lazy"} decoding="async" style={d.whole ? { objectFit: "contain" } : d.focus ? { objectPosition: d.focus } : undefined} />
              </button>
              {group === "old" ? <p className="mt-1 truncate font-japanese text-[12px] leading-[1.6] text-slate-600">{d.when}</p> : null}
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label={current?.title}
        className="doodle-dialog"
        onClose={() => {
          // Safari は、閉じても元のボタンに戻らないことがあるので、最後に見ていた絵へ戻す。
          document.querySelector<HTMLElement>(`[data-doodle="${openId}"] button`)?.focus()
          setOpenId(null)
        }}
        onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close() }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1)
          if (e.key === "ArrowLeft") step(-1)
        }}
      >
        {current ? (
          <div className="flex max-h-[92svh] flex-col bg-white">
            <div className="flex min-h-0 flex-1 items-center justify-center bg-slate-100">
              <img key={current.id} src={current.src} alt={current.alt} className="max-h-[62svh] w-full object-contain" />
            </div>
            <div className="flex items-center gap-1 px-2 py-2 md:px-4">
              <button type="button" aria-label="前の絵" onClick={() => step(-1)} className={ICON_BUTTON}><ChevronLeft size={24} aria-hidden="true" /></button>
              <div className="min-w-0 flex-1 px-2 text-center" aria-live="polite">
                <p className="japanese-text text-[16px] md:text-[18px] leading-[1.5] text-blue-700 [word-break:auto-phrase]">{current.title}</p>
                <p className="mt-0.5 font-japanese text-[13px] leading-[1.6] text-slate-600">
                  {current.when}
                  {current.how === "AI" ? "　AIの絵" : current.how === "手描き" ? "　手描き" : ""}
                </p>
              </div>
              <button type="button" aria-label="次の絵" onClick={() => step(1)} className={ICON_BUTTON}><ChevronRight size={24} aria-hidden="true" /></button>
              <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()} className={ICON_BUTTON}><X size={22} aria-hidden="true" /></button>
            </div>
            {current.href ? (
              <p className="border-t border-blue-500/25 px-4 text-center">
                <a href={current.href} className="inline-flex min-h-[44px] items-center japanese-text text-[15px] text-blue-600 underline underline-offset-4 hover:text-blue-700">{current.hrefLabel}</a>
              </p>
            ) : null}
          </div>
        ) : null}
      </dialog>
    </>
  )
}
