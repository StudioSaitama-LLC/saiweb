import type { ProjectVisual as Visual } from "@/lib/visuals"

// 取り組みの写真か絵。親の枠いっぱいに敷く（親は relative と比率を持つ）。
// 取り組みそのものの写真でないもの（kind が image）には、「イメージ」と小さく添える。
// small: 狭い幅で絵が小さくなるカードで渡す。狭い幅だけ、「イメージ」の札も小さくする（広い幅は、渡さない時と同じ）。
export default function ProjectVisual({ visual, eager = false, zoom = false, small = false }: { visual: Visual; eager?: boolean; zoom?: boolean; small?: boolean }) {
  return (
    <>
      <img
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
