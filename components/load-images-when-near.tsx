"use client"

import { useEffect } from "react"

// 入れ子のスクロール（スナップ）の中の画像は、Safari では画面に入るまで読み込まれないことがある。
// 最初の表示を遅らせないよう画像は遅延読み込み（loading="lazy"）のままにし、
// 入れ物に近づいた時に、中の画像を全部読み始める（スナップで切り替えた時に画像が遅れて出ないように）。
export default function LoadImagesWhenNear({ targetId, margin = "600px" }: { targetId: string; margin?: string }) {
  useEffect(() => {
    const target = document.getElementById(targetId)
    if (!target || !("IntersectionObserver" in window)) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        target.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
          img.loading = "eager"
        })
        observer.disconnect()
      },
      { rootMargin: margin },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [targetId, margin])

  return null
}
