import type { LucideIcon } from "lucide-react"
import AutoPhrases from "@/components/auto-phrases"

// 仕組みの図。広い画面用と狭い画面用の 2 つの配置を持ち、どちらも SVG で描く（文字は画像にしない）。
// 色の決まり: 人＝白に青い線、AI＝淡い青の面、自動の仕組みと置き場＝白に薄い線、行き先＝青い面。
export type DiagramTone = "person" | "ai" | "system" | "goal"
export type DiagramNode = { id: string; x: number; y: number; w: number; h: number; icon: LucideIcon; label: string; sub?: string[]; tone: DiagramTone }
export type DiagramEdge = { points: [number, number][]; radius?: number; dashed?: boolean; both?: boolean; text?: { x: number; y: number; value: string[]; anchor?: "start" | "middle" | "end" } }
export type DiagramZone = { x: number; y: number; w: number; h: number; label: string; labelX?: number }
export type DiagramLayout = { w: number; h: number; top?: number; // top は図の上端の y
  zones?: DiagramZone[]; nodes: DiagramNode[]; edges: DiagramEdge[]; image?: { href: string; x: number; y: number; w: number; h: number } }
export type DiagramSpec = { id: string; title: string; wide: DiagramLayout; narrow: DiagramLayout }

const INK = "#1f2937"
const SUB = "#475569"
const LINE = "#5b7fc7"
const TONES: Record<DiagramTone, { fill: string; stroke: string; ink: string; sub: string; icon: string }> = {
  person: { fill: "#ffffff", stroke: "#2563eb", ink: INK, sub: SUB, icon: "#2563eb" },
  ai: { fill: "#dbe7ff", stroke: "#2563eb", ink: INK, sub: "#334155", icon: "#1d4ed8" },
  system: { fill: "#ffffff", stroke: "#a4c1ff", ink: INK, sub: SUB, icon: "#2563eb" },
  goal: { fill: "#2563eb", stroke: "#2563eb", ink: "#ffffff", sub: "#eaf1ff", icon: "#ffffff" },
}

// 折れ線の角を丸くする。
function roundedPath(points: [number, number][], radius = 10) {
  return points
    .map(([x, y], i) => {
      if (i === 0) return `M${x} ${y}`
      const next = points[i + 1]
      if (!next) return `L${x} ${y}`
      const [px, py] = points[i - 1]
      const a = Math.min(radius, Math.hypot(x - px, y - py) / 2)
      const b = Math.min(radius, Math.hypot(next[0] - x, next[1] - y) / 2)
      const from = [x - Math.sign(x - px) * a, y - Math.sign(y - py) * a]
      const to = [x + Math.sign(next[0] - x) * b, y + Math.sign(next[1] - y) * b]
      return `L${from[0]} ${from[1]} Q${x} ${y} ${to[0]} ${to[1]}`
    })
    .join(" ")
}

export function ArrowHead({ id }: { id: string }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
      <path d="M1.5 1.5 8.5 5 1.5 8.5" fill="none" stroke={LINE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </marker>
  )
}

function Layout({ layout, id, className }: { layout: DiagramLayout; id: string; className: string }) {
  const arrow = `${id}-arrow`
  return (
    <svg viewBox={`0 ${layout.top ?? 0} ${layout.w} ${layout.h}`} className={`h-auto w-full font-japanese ${className}`} aria-hidden="true">
      <defs>
        <ArrowHead id={arrow} />
      </defs>
      {layout.zones?.map((zone) => (
        <g key={zone.label}>
          <rect x={zone.x} y={zone.y} width={zone.w} height={zone.h} rx="16" fill="#eef4ff" stroke="#c7d9ff" />
          <text x={zone.labelX ?? zone.x + 16} y={zone.y + 23} fontSize="12.5" fontWeight="700" fill="#1d4ed8">{zone.label}</text>
        </g>
      ))}
      {layout.edges.map((edge, i) => (
        <g key={i}>
          <path d={roundedPath(edge.points, edge.radius)} fill="none" stroke={LINE} strokeWidth="1.6" strokeDasharray={edge.dashed ? "5 5" : undefined} markerEnd={`url(#${arrow})`} markerStart={edge.both ? `url(#${arrow})` : undefined} />
          {edge.text ? (
            <text fontSize="12.5" fontWeight="500" fill={SUB} textAnchor={edge.text.anchor ?? "middle"}>
              {edge.text.value.map((line, n) => (
                <tspan key={line} x={edge.text?.x} y={(edge.text?.y ?? 0) + n * 18}>{line}</tspan>
              ))}
            </text>
          ) : null}
        </g>
      ))}
      {layout.nodes.map((node) => {
        const tone = TONES[node.tone]
        const Icon = node.icon
        const lines = node.sub ?? []
        const top = node.y + (node.h - (20 + (lines.length ? 6 + lines.length * 18 : 0))) / 2
        return (
          <g key={node.id}>
            <rect x={node.x} y={node.y} width={node.w} height={node.h} rx="12" fill={tone.fill} stroke={tone.stroke} strokeWidth="1.5" />
            <Icon x={node.x + 13} y={top} width={20} height={20} color={tone.icon} strokeWidth={1.8} />
            <text x={node.x + 40} y={top + 15.5} fontSize="15" fontWeight="700" fill={tone.ink}>{node.label}</text>
            {lines.map((line, n) => (
              <text key={line} x={node.x + 14} y={top + 40 + n * 18} fontSize="12.5" fill={tone.sub}>{line}</text>
            ))}
          </g>
        )
      })}
      {layout.image ? <image href={layout.image.href} x={layout.image.x} y={layout.image.y} width={layout.image.w} height={layout.image.h} /> : null}
    </svg>
  )
}

// alt は、図を見られない人に読み上げる文（図の中の流れを、順に書く）。
export default function Diagram({ spec, alt }: { spec: DiagramSpec; alt: string }) {
  return (
    <figure className="mt-12 max-w-4xl">
      <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800 [word-break:auto-phrase]"><AutoPhrases text={spec.title} max={17} /></figcaption>
      <div role="img" aria-label={alt} className="mt-5">
        <Layout layout={spec.wide} id={`${spec.id}-wide`} className="hidden lg:block" />
        <Layout layout={spec.narrow} id={`${spec.id}-narrow`} className="max-w-[26rem] lg:hidden" />
      </div>
    </figure>
  )
}
