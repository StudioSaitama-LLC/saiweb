// 全体が押せるカードに付ける、「押せる」ことを示す印。どちらも飾りで、リンクは題の 1 本のまま（読み上げでは飛ばす）。
// 親のカードに group を付けておくと、ポインターを重ねた時に色が変わる。
// 使い分け: 取り組みの大きいカードは CardMore、小さいカードと、ほかのページへの入口のカード（B面・埼玉のAI）は、題の後ろに CardArrow。

// 「くわしく見る」。カードの終わりに置く。押しやすい高さ（44px）を取る。
export function CardMore({ label = "くわしく見る", className = "" }: { label?: string; className?: string }) {
  return (
    <span aria-hidden="true" className={`inline-flex min-h-[44px] items-center japanese-text text-[14px] text-blue-600 underline underline-offset-4 group-hover:text-blue-800 ${className}`}>
      {label}
    </span>
  )
}

// 題の後ろに付ける「→」。
export function CardArrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`ml-1.5 inline-block text-blue-500 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5 ${className}`}>
      →
    </span>
  )
}
