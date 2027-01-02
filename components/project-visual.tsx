import type { ProjectVisual as Visual } from "@/lib/visuals"

// スマホで、画面の幅いっぱい（左右 24px ずつの余白つき）に出す時の目安。
// 細かさ 3 倍の画面でも 2 倍ぶんで足りるので、実際の 3 分の 2 にして、軽い版を選ばせる（違いは目で分からず、量は半分ほどになる）。
export const PHONE_SIZES = "(max-width: 480px) calc(67vw - 32px), calc(100vw - 48px)"

// 取り組みの写真か絵。親の枠いっぱいに敷く（親は relative と比率を持つ）。
// 取り組みそのものの写真でないもの（kind が image）には、「イメージ」と小さく添える。
// sizes: 画面に出る幅の目安。軽い版（visual.light・幅 800）のある写真は、ブラウザーがこの目安で選ぶ。
// small: 狭い幅で絵が小さくなるカードで渡す。狭い幅だけ、「イメージ」の札も小さくする（広い幅は、渡さない時と同じ）。
export default function ProjectVisual({ visual, sizes, eager = false, zoom = false, small = false }: { visual: Visual; sizes: string; eager?: boolean; zoom?: boolean; small?: boolean }) {
  return (
    <>
      <img
        srcSet={visual.light ? `${visual.light} 800w, ${visual.src} ${visual.width}w` : undefined}
        sizes={visual.light ? sizes : undefined}
        src={visual.src}
        alt={visual.alt}
        width={visual.width}
        height={visual.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${zoom ? "transition-transform duration-300 motion-safe:group-hover:scale-[1.03]" : ""}`}
      />
      {visual.kind === "image" ? <ImageNote small={small} /> : null}
    </>
  )
}

export function ImageNote({ small = false }: { small?: boolean }) {
  return <span className={`absolute rounded bg-white/85 font-japanese leading-[1.6] text-slate-700 ${small ? "bottom-1 right-1 px-1.5 text-[10px] sm:bottom-2 sm:right-2 sm:px-2 sm:py-0.5 sm:text-[11px]" : "bottom-2 right-2 px-2 py-0.5 text-[11px]"}`}>イメージ</span>
}
