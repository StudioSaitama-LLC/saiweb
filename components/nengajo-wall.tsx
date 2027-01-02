"use client"

import { useMemo, useState } from "react"
import { ImageDialog } from "@/components/image-dialog"
import { NENGAJO_2027, nengajoLarge, nengajoThumb } from "@/lib/nengajo-2027"

// 2027年の年賀状を並べる壁。押すと大きく見られる（窓の中で前後に送れる）。
// どれも同じ構図のはがきなので、大小を付けずに、同じ大きさで並べる。
// 絵の中の文は、代わりの文（alt）に写さない。手紙に出てくる人の名前が、検索で引ける形になるため。
// skipTo＝壁の後ろにある物の id（キーボードで、年賀状の並びを飛ばす先）。
export default function NengajoWall({ skipTo }: { skipTo: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const images = useMemo(
    () => NENGAJO_2027.map((d) => ({ src: nengajoLarge(d), alt: `「謹賀新年 2027」の年賀状。手書き風の文が入っている。サイのぬいぐるみは${d.saibo}、羊のぬいぐるみは${d.sheep}を持っている`, title: `${d.saibo}と、${d.sheep}`, width: 960, height: 1421 })),
    [],
  )

  return (
    <>
      <p className="max-w-7xl mx-auto px-6">
        <a href={`#${skipTo}`} className="sr-only focus:not-sr-only focus:mt-3 focus:inline-flex focus:min-h-[44px] focus:items-center japanese-text text-[15px] text-blue-700 underline underline-offset-4">年賀状の並びを飛ばす</a>
      </p>
      <ul role="list" className="mx-auto grid max-w-[1680px] grid-cols-3 gap-[5px] px-3 sm:grid-cols-4 sm:gap-2 md:grid-cols-5 md:px-6 lg:grid-cols-6">
        {NENGAJO_2027.map((d, i) => (
          <li key={d.id}>
            <button type="button" data-nengajo={i} aria-haspopup="dialog" aria-label={`${i + 1}枚目「${images[i].title}」の年賀状を大きく見る`} onClick={() => setIndex(i)} className="doodle-tile">
              <img src={nengajoThumb(d)} alt={images[i].alt} width={400} height={592} loading={i < 12 ? "eager" : "lazy"} decoding="async" className="aspect-[400/592]" />
            </button>
          </li>
        ))}
      </ul>
      <ImageDialog images={images} index={index} onIndex={setIndex} tall opener={(i) => document.querySelector<HTMLElement>(`[data-nengajo="${i}"]`)} />
    </>
  )
}
