import type { ProjectVisual as Visual } from "@/lib/visuals"

// 取り組みの写真か絵。親の枠いっぱいに敷く（親は relative と比率を持つ）。
// 取り組みそのものの写真でないもの（kind が image）には、「イメージ」と小さく添える。
// sizes: 画面に出る幅の目安。写真には幅 800 の軽い版（scripts/card-images.mjs が作る）があり、ブラウザーがこの目安で選ぶ。
// スマホは、細かさ 3 倍の画面でも 2 倍ぶんで足りるので、目安を 3 分の 2 にして軽い版を選ばせる（違いは目で分からず、量は半分ほどになる）。
// small: 狭い幅で絵が小さくなるカードで渡す。狭い幅だけ、「イメージ」の札も小さくする（広い幅は、渡さない時と同じ）。
export default function ProjectVisual({ visual, sizes, eager = false, zoom = false, small = false }: { visual: Visual; sizes: string; eager?: boolean; zoom?: boolean; small?: boolean }) {
  const light = visual.src.match(/^(\/images\/projects\/(?:cards\/)?[^/]+)\.webp$/)?.[1]
  return (
    <>
      <img
        srcSet={light ? `${light}-800.webp 800w, ${visual.src} ${visual.width}w` : undefined}
        sizes={light ? `(max-width: 480px) calc(67vw - 32px), ${sizes}` : undefined}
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
