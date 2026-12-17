"use client"

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react"

// 中の絵の動きを、見えた時に始める並び。開いた時にもう見えていれば、そのまま動かす。
// まだ見えていない時は data-wait を付けて、動きを頭に戻して止めておき、見えたら外す（app/globals.css）。
// JavaScript が動かない時は、開いた時に CSS だけで 1 回動く。
export default function PlayInView(props: ComponentPropsWithoutRef<"ol">) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.8) return
    el.setAttribute("data-wait", "reset")
    void el.offsetWidth // ここで動きが外れ、次の行で頭から付け直される
    el.setAttribute("data-wait", "ready")
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        el.removeAttribute("data-wait")
        observer.disconnect()
      },
      { rootMargin: "0px 0px -20% 0px" },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      el.removeAttribute("data-wait")
    }
  }, [])

  return <ol ref={ref} role="list" {...props} />
}
