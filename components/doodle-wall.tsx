"use client"

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { ImageDialog } from "@/components/image-dialog"
import SectionStrip from "@/components/section-strip"
import { DOODLES, DOODLE_GROUPS, isOldDoodle, type Doodle, type DoodleGroup } from "@/lib/doodles"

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
// 絞り込みは、画面の上に残る帯のリンク（#gadget など）で替える。種類が住所に残るので、「戻る」で前の絞り込みに戻れる。
// 「ぜんぶ」の行き先は、壁の頭の id（#all）。
// headId＝壁の頭（見出し）の id。skipTo＝壁の後ろにある物の id（キーボードで、絵の並びを飛ばす先）。
export default function DoodleWall({ headId = "all", skipTo }: { headId?: string; skipTo?: string }) {
  const [group, setGroup] = useState<Filter | null>(null)
  // 帯の札を押して絞り込みを替えた時だけ、絵の頭へ送る（「戻る」の時は、ブラウザーが元の位置に戻すので送らない）。
  const jump = useRef(false)
  const strip = useMemo(() => FILTERS.map((g) => ({ id: g.key ?? headId, name: g.label })), [headId])
  const [openId, setOpenId] = useState<string | null>(null)
  const shown = useMemo(() => pickDoodles(group), [group])
  const found = shown.findIndex((d) => d.id === openId)
  const images = useMemo(
    () => shown.map((d) => ({ src: d.src, alt: d.alt, title: d.title, note: `${d.when}${d.how === "AI" ? "　AIの絵" : d.how === "手描き" ? "　手描き" : ""}`, href: d.href, hrefLabel: d.hrefLabel })),
    [shown],
  )

  useEffect(() => {
    const read = () => {
      const key = window.location.hash.slice(1)
      if (!FILTERS.some((g) => g.key === key)) {
        // 「ぜんぶ」（壁の頭の id）か、# の無い住所に戻った時は、絞り込みを外す。ほかの # では、いまの絞り込みを保つ。
        if (key === "" || key === headId) setGroup(null)
        return false
      }
      setGroup(key as Filter)
      return true
    }
    // 種類を指したリンクから来た時は、絞り込んだ絵の並びまで送る（# と同じ id の物がページに無いので、そのままではページの頭に着く）。
    // 「戻る」と読み直しでは、ブラウザが元の位置に戻すので送らない。
    const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[]
    if (read() && headId && entry?.type === "navigate") {
      requestAnimationFrame(() => document.getElementById(headId)?.scrollIntoView({ block: "start" }))
    }
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [headId])

  // 絞り込みを替えると絵の並びの高さが変わるので、並べ直した後に、絵の頭へ送る。
  useEffect(() => {
    if (!jump.current) return
    jump.current = false
    document.getElementById(headId)?.scrollIntoView({ block: "start" })
  }, [group, headId])

  // 帯の札を押した時。住所の # はリンクが替える（そこから上の read が絞り込みを替える）。
  // いまと同じ札を押した時は # が変わらないので、ここで絵の頭へ送る。
  const select = (id: string) => {
    if (id === (group ?? headId)) document.getElementById(headId)?.scrollIntoView({ block: "start" })
    else jump.current = true
  }
  const label = FILTERS.find((g) => g.key === group)?.label

  return (
    <>
      <SectionStrip label="絵の種類で絞り込む" items={strip} current={group ?? headId} onSelect={select} />
      {/* いま出している種類と点数。絞り込みを替えた時に、読み上げにも伝える。 */}
      <p aria-live="polite" className="max-w-7xl mx-auto px-6 pt-3 font-japanese font-normal text-[14px] leading-[1.7] text-slate-700">
        {group ? `「${label}」を、古い順に${shown.length}点出しています。` : `ぜんぶの絵を、${shown.length}点出しています。`}
      </p>
      {/* キーボードで読む人が、たくさんの絵を 1 枚ずつ通らずに、壁の後ろへ進むためのリンク。Tab で選んだ時だけ見える。 */}
      {skipTo ? (
        <p className="max-w-7xl mx-auto px-6">
          <a href={`#${skipTo}`} className="sr-only focus:not-sr-only focus:mt-3 focus:inline-flex focus:min-h-[44px] focus:items-center japanese-text text-[15px] text-blue-700 underline underline-offset-4">絵の並びを飛ばす</a>
        </p>
      ) : null}

      <div className="doodle-wall mx-auto mt-4 max-w-[1680px] px-3 md:px-6">
        <ul role="list" className={group ? "doodle-rows" : "doodle-grid"}>
          {shown.map((d, i) => (
            <li key={d.id} data-doodle={d.id} className={group ? undefined : `doodle-${d.size}`} style={group ? ({ "--r": d.ratio } as CSSProperties) : undefined}>
              <button type="button" aria-haspopup="dialog" aria-label={`「${d.title}」を大きく見る`} onClick={() => setOpenId(d.id)} className="doodle-tile">
                <img src={d.src} alt={d.alt} loading={i < 10 ? "eager" : "lazy"} decoding="async" style={d.whole ? { objectFit: "contain" } : d.focus ? { objectPosition: d.focus } : undefined} />
              </button>
              {group === "old" ? <p className="mt-1 truncate font-japanese text-[12px] leading-[1.6] text-slate-600">{d.when}</p> : null}
            </li>
          ))}
        </ul>
      </div>

      <ImageDialog
        images={images}
        index={found >= 0 ? found : null}
        onIndex={(next) => setOpenId(next === null ? null : shown[next].id)}
        opener={(i) => document.querySelector<HTMLElement>(`[data-doodle="${shown[i]?.id}"] button`)}
      />
    </>
  )
}
