import type { ProjectVisual as Visual } from "@/lib/visuals"

// 取り組みの写真か絵。親の枠いっぱいに敷く（親は relative と比率を持つ）。
// 取り組みそのものの写真でないもの（kind が image）には、「イメージ」と小さく添える。
export default function ProjectVisual({ visual, eager = false, zoom = false }: { visual: Visual; eager?: boolean; zoom?: boolean }) {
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
      {visual.kind === "image" ? <ImageNote /> : null}
    </>
  )
}

export function ImageNote() {
  return <span className="absolute bottom-2 right-2 rounded bg-white/85 px-2 py-0.5 font-japanese text-[11px] leading-[1.6] text-slate-700">イメージ</span>
}
