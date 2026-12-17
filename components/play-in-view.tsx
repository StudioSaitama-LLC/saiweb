"use client"

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react"

// 中の絵の動きを、見えた時に始める並び。開いた時にもう見えていれば、そのまま動かす。
// 画面の外にある時だけ data-wait を付けて止めておき、見えたら外す。JavaScript が動かなくても絵は出る。
export default function PlayInView(props: ComponentPropsWithoutRef<"ol">) {
  const ref = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || !("IntersectionObserver" in window)) return
    const seen = () => el.getBoundingClientRect().top < window.innerHeight * 0.8
    if (seen()) return
    el.setAttribute("data-wait", "")
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        el.removeAttribute("data-wait")
        observer.disconnect()
      },
      { rootMargin: "0px 0px -20% 0px" },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return <ol ref={ref} role="list" {...props} />
}
