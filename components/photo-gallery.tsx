export type GalleryPhoto = { src: string; alt: string; caption?: string; width: number; height: number; wide?: boolean }

// tall＝たて長の写真だけの並び ／ phone＝スマートフォンの画面だけの並び（いつも 3 列）
export type GalleryShape = "tall" | "phone"
const FRAME: Record<GalleryShape, string> = { tall: "aspect-[4/5]", phone: "aspect-[9/17]" }

// 写真の並び。2 列で、wide の写真だけ横いっぱいに出す。たて長の写真は、となりと高さがそろうように切らずに収める。
export default function PhotoGallery({ photos, columns = 2, shape, className = "mt-10" }: { photos: GalleryPhoto[]; columns?: 2 | 3; shape?: GalleryShape; className?: string }) {
  return (
    <ul role="list" className={`grid gap-x-3 gap-y-6 sm:gap-x-5 ${shape === "phone" ? "max-w-2xl grid-cols-3" : columns === 3 ? "grid-cols-2 md:grid-cols-3" : "grid-cols-2"} ${className}`}>
      {photos.map((photo) => (
        <li key={photo.src} className={photo.wide ? "col-span-full" : ""}>
          <figure>
            <div className={`overflow-hidden rounded-2xl bg-slate-900 ${photo.wide ? "" : shape ? FRAME[shape] : "aspect-[4/3]"}`}>
              <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className={photo.wide ? "h-auto w-full" : `h-full w-full ${!shape && photo.height > photo.width * 0.95 ? "object-contain" : "object-cover"}`} />
            </div>
            {photo.caption ? <figcaption className="mt-2 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">{photo.caption}</figcaption> : null}
          </figure>
        </li>
      ))}
    </ul>
  )
}
