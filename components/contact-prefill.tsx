"use client"

import { useEffect } from "react"

// お問い合わせのフォームの件名に、どのページから来たかに合わせた言葉を入れる（/?about=…#contact で来た時だけ）。
// もう何か書いてある時は触らない（書きかけの件名を上書きしない）。
export default function ContactPrefill({ subjects }: { subjects: Record<string, string> }) {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const key = params.get("about")
    if (key === null) return
    // 用意した鍵だけを引く（constructor など、どのオブジェクトにもある名前には応えない）。
    const subject = Object.prototype.hasOwnProperty.call(subjects, key) ? subjects[key] : undefined
    const input = document.getElementById("title")
    if (subject && input instanceof HTMLInputElement && input.value === "") input.value = subject
    // 読んだ後は、住所から about を外す（このページを人に送った時や、読み直した時に、件名の鍵が残らないように）。
    params.delete("about")
    const rest = params.toString()
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${rest ? `?${rest}` : ""}${window.location.hash}`)
  }, [subjects])
  return null
}
