import { ArrowRight, ArrowUpRight, Plus } from "lucide-react"

// 絵や写真の右下に重ねる、小さな丸い印。押すと何が起きるかを、押す前に伝える（飾り。読み上げでは飛ばす）。
// plus＝大きく見る ／ arrow＝サイトの中のページへ移る ／ out＝外のサイトが別のタブで開く。
// 絵を包む要素に relative を付けて、その中に置く。押せる範囲の要素に group を付けておくと、ポインターを重ねた時に色が変わる。
// small は、小さい絵のための小さい印（狭い幅だけ小さくする）。
const ICONS = { plus: Plus, arrow: ArrowRight, out: ArrowUpRight }

export default function CornerMark({ kind = "plus", small = false }: { kind?: keyof typeof ICONS; small?: boolean }) {
  const Icon = ICONS[kind]
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute flex items-center justify-center rounded-full bg-white/90 text-blue-700 shadow-sm ring-1 ring-blue-500/30 transition-colors group-hover:bg-blue-600 group-hover:text-white ${small ? "bottom-1 right-1 h-5 w-5 sm:bottom-1.5 sm:right-1.5 sm:h-7 sm:w-7" : "bottom-1.5 right-1.5 h-7 w-7"}`}
    >
      <Icon strokeWidth={2.5} className={small ? "h-3 w-3 sm:h-4 sm:w-4" : "h-4 w-4"} />
    </span>
  )
}
