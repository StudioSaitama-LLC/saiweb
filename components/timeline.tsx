import type { ReactNode } from "react"
import AutoPhrases from "@/components/auto-phrases"
import CornerMark from "@/components/corner-mark"
import ExternalLink from "@/components/external-link"
import { ZoomGroup, ZoomTile } from "@/components/image-dialog"
import VideoTile, { type Video } from "@/components/video-tile"

export type TimelineItem = {
  date: string // 画面に出す日付（例 "2019.11.1"）
  head: string
  text?: string
  kind?: string // 種類（展示、釣り行など）
  place?: string
  links?: { label: string; href: string }[]
  image?: { src: string; alt: string; width: number; height: number }
  video?: Video // 文とリンクの下に置く動画。押すと、大きな窓で流れる
}

const LINK_CLASS = "inline-flex min-h-[32px] items-center japanese-text text-[14px] text-blue-600 underline underline-offset-4 hover:text-blue-700 [word-break:auto-phrase]"

// 写真を押した時に移る先。写真があり、サイトの中に行き先がある件の、最初のリンク。
const rowHrefOf = (item: TimelineItem) => (item.image ? item.links?.find((link) => !link.href.startsWith("http"))?.href : undefined)

// 日付の順に並べる年表。左に日付と線、右に題と文、写真がある件は右端（狭い幅では文の下）に添える。
// 写真は、押すと必ず何かが起きる。どちらが起きるかは、写真の右下の丸い印で分かる（components/corner-mark.tsx）。
// ・サイトの中に行き先がある件（→）: その最初のリンクを行いっぱいに広げて、写真を押しても移れるようにする。ほかのリンクは前に出して、別に押せるままにする。
// ・それ以外の件（＋）: 写真を大きく見られる。同じ年表の写真は、1 つの窓の中で前後に送れる。
//   外のサイトだけの件も、写真では移らず、文字のリンクのまま（写真を押して別のタブが開かないように）。
export default function Timeline<T extends TimelineItem>({ items, className = "mt-10", render }: { items: readonly T[]; className?: string; render?: (item: T) => ReactNode }) {
  const zoomed = items.flatMap((item) => (item.image && !rowHrefOf(item) ? [{ item, image: item.image }] : []))
  const list = (
    <ol role="list" className={`border-l-2 border-blue-200 ${className}`}>
      {items.map((item) => {
        const rowHref = rowHrefOf(item)
        const photo = item.image
        const photoClass = photo ? `w-full rounded-xl object-cover ${photo.width > photo.height * 1.6 ? "h-auto" : "aspect-[4/3]"}` : ""
        return (
        <li key={`${item.date}${item.head}`} className={`relative pb-9 pl-6 last:pb-0 md:pl-8 ${rowHref ? "group group/row" : ""}`}>
          <span aria-hidden="true" className="absolute -left-[7px] top-[9px] h-3 w-3 rounded-full border-2 border-white bg-blue-500" />
          <div className={item.image ? "md:grid md:grid-cols-[minmax(0,1fr)_240px] md:gap-8" : ""}>
            <div>
              <p className="flex flex-wrap items-baseline gap-x-3 font-japanese text-[14px] leading-[1.8] text-blue-700">
                <span className="font-bold">{item.date}</span>
                {item.kind ? <span className="rounded-full bg-blue-100 px-2.5 text-[12px]">{item.kind}</span> : null}
                {item.place ? <span className="text-[13px] text-slate-600">{item.place}</span> : null}
              </p>
              {/* 題の欄は、いちばん狭い時（画面の幅 375px）で 18 字半ほど。言葉のまとまりの途中では折らない。 */}
              <h3 className="mt-1 japanese-text text-[16px] md:text-[17px] leading-[1.65] text-slate-800 [word-break:auto-phrase] [text-wrap:balance]"><AutoPhrases text={item.head} max={16} /></h3>
              {item.text ? <p className="mt-1.5 font-japanese font-normal text-[15px] leading-[1.8] text-slate-700">{item.text}</p> : null}
              {item.links ? (
                <ul className="mt-1.5 flex flex-wrap gap-x-6">
                  {item.links.map((link) => {
                    // 「公式サイトの記事」のように同じ名前のリンクが件ごとに並ぶので、読み上げには件の題を添える（見える文字は変えない）。
                    const label = (
                      <>
                        {/* リンクは横並びの箱（inline-flex）なので、分けた言葉が 1 つずつ並ばないように、文字を 1 つの箱に入れる。 */}
                        <span><AutoPhrases text={link.label} max={17} /></span>
                        <span className="sr-only">：{item.head}</span>
                      </>
                    )
                    // 行全体に広げるのは 1 本だけ。行が押せる時、残りのリンクは広げた面より前に出す。
                    const layer = link.href === rowHref ? "after:absolute after:inset-0 after:z-10" : rowHref ? "relative z-20" : ""
                    return (
                      <li key={link.href}>
                        {link.href.startsWith("http") ? (
                          <ExternalLink href={link.href} className={`${LINK_CLASS} ${layer}`}>{label}</ExternalLink>
                        ) : (
                          <a href={link.href} className={`${LINK_CLASS} ${layer}`}>{label}</a>
                        )}
                      </li>
                    )
                  })}
                </ul>
              ) : null}
              {/* 行全体が押せる件でも、動画は別に押せるように、広げた面より前に出す。 */}
              {item.video ? <VideoTile video={item.video} className={`mt-4 max-w-[440px] ${rowHref ? "z-20" : ""}`} /> : null}
              {render?.(item)}
            </div>
            {/* 写真の箱は、行の高さに伸ばさない（伸びると、右下の印が写真の外へ落ちる）。 */}
            {photo && rowHref ? (
              <div className="relative mt-4 w-full max-w-[340px] self-start md:mt-1">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className={`${photoClass} motion-safe:transition-shadow group-hover/row:shadow-lg`} />
                <CornerMark kind="arrow" />
              </div>
            ) : photo ? (
              <ZoomTile index={zoomed.findIndex((z) => z.item === item)} label={`${photo.alt}を大きく見る`} className="mt-4 max-w-[340px] self-start rounded-xl md:mt-1">
                <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className={photoClass} />
              </ZoomTile>
            ) : null}
          </div>
        </li>
        )
      })}
    </ol>
  )
  if (zoomed.length === 0) return list
  return <ZoomGroup images={zoomed.map(({ item, image }) => ({ src: image.src, alt: image.alt, title: item.head, note: item.date }))}>{list}</ZoomGroup>
}
