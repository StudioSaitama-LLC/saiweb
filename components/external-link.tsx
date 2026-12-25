import type { ReactNode } from "react"

// 外のサイトへのリンク。別のタブで開き、文字の後ろに ↗ を付ける。読み上げには「別のタブで開きます」と伝える。
// サイトの中のページへのリンクと、見た目と読み上げの両方で見分けられるように、外へのリンクはこの部品でそろえる。
// 文字と ↗ は 1 つの箱に入れて、改行しない空白でつなぐ（↗ だけが次の行や右端に離れないように。下線も 1 本につながる）。
export default function ExternalLink({ href, className, children, note = "別のタブで開きます" }: { href: string; className?: string; children: ReactNode; note?: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      <span>
        {children}
        <span aria-hidden="true">{"\u00a0"}↗</span>
      </span>
      <span className="sr-only">（{note}）</span>
    </a>
  )
}
