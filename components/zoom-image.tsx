"use client"

import { ZoomGroup, ZoomTile } from "@/components/image-dialog"

export type ZoomPhoto = { src: string; alt: string; caption?: string; width?: number; height?: number }

// 写真 1 枚を、押すと大きく見られるボタンにして出す（読み物の中の写真のための部品。カードの絵には使わない）。
// className は外側のボタン、imgClassName は中の img に付く。label は読み上げの名前で、無ければ写真の説明から作る。
export default function ZoomImage({ photo, className = "", imgClassName = "h-auto w-full", loading = "lazy", label }: {
  photo: ZoomPhoto
  className?: string
  imgClassName?: string
  loading?: "lazy" | "eager"
  label?: string
}) {
  return (
    <ZoomGroup widen images={[{ src: photo.src, alt: photo.alt, note: photo.caption, width: photo.width, height: photo.height }]}>
      <ZoomTile index={0} label={label ?? `${photo.alt}を大きく見る`} className={className}>
        <img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading={loading} decoding="async" className={imgClassName} />
      </ZoomTile>
    </ZoomGroup>
  )
}
