import { ZoomGroup, ZoomTile } from "@/components/image-dialog"

export type GalleryPhoto = { src: string; alt: string; caption?: string; width: number; height: number; wide?: boolean }

// tall＝たて長の写真だけの並び ／ phone＝スマートフォンの画面だけの並び（いつも 3 列）
export type GalleryShape = "tall" | "phone"
const FRAME: Record<GalleryShape, string> = { tall: "aspect-[4/5]", phone: "aspect-[9/17]" }
const PHONE_RATIO = 9 / 17

// 写真の並び。2 列で、wide の写真だけ横いっぱいに出す。たて長の写真は、となりと高さがそろうように切らずに収める。
// 写真が 1 枚だけの並びは、となりが空くので、横いっぱいに出す。
// 写真は、押すと大きく見られる（同じ並びの中で、前後に送れる）。
export default function PhotoGallery({ photos, columns = 2, shape, className = "mt-10" }: { photos: GalleryPhoto[]; columns?: 2 | 3; shape?: GalleryShape; className?: string }) {
  const alone = photos.length === 1 && !shape
  // 横いっぱいに出す大きな写真のある並びは、窓の横幅を、画面の高さに合わせて広げる（前後に送っても、窓の大きさは変わらない）。
  // その並びの写真と、ほかの並びの大きな写真（元の横幅が、窓のふつうの横幅 860px より大きい物）は、元の大きさを渡す
  // （窓の中で、元の大きさより大きくは広げない。その代わり、高さの上限いっぱいまで見せる。components/image-dialog.tsx）。
  const big = photos.some((photo) => (photo.wide || alone) && photo.width > 860)
  return (
    <ZoomGroup widen={big} images={photos.map((photo) => ({ src: photo.src, alt: photo.alt, note: photo.caption, ...(big || photo.width > 860 ? { width: photo.width, height: photo.height } : {}) }))}>
      <ul role="list" className={`grid gap-x-3 gap-y-6 sm:gap-x-5 ${shape === "phone" ? "max-w-2xl grid-cols-3" : columns === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2"} ${className}`}>
        {photos.map((photo, index) => {
          const wide = photo.wide || alone
          // 画面の絵は、枠と形が違う時だけ、切らずに収める（端にあるボタンや文字が切れないように）。
          const whole = shape === "phone" ? Math.abs(photo.width / photo.height - PHONE_RATIO) > 0.02 : !shape && photo.height > photo.width * 0.95
          return (
            <li key={photo.src} className={wide ? "col-span-full" : ""}>
              <figure>
                <ZoomTile index={index} label={`${photo.alt}を大きく見る`} small={shape === "phone"} className={`overflow-hidden rounded-2xl bg-slate-900 ${wide ? "" : shape ? FRAME[shape] : "aspect-[4/3]"}`}>
                  <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className={wide ? "h-auto w-full" : `h-full w-full ${whole ? "object-contain" : "object-cover"}`} />
                </ZoomTile>
                {photo.caption ? <figcaption className="mt-2 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">{photo.caption}</figcaption> : null}
              </figure>
            </li>
          )
        })}
      </ul>
    </ZoomGroup>
  )
}
