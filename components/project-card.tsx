import ProjectPanel from "./project-panel"
import { projectHref, type Project } from "@/lib/projects"

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="japanese-text text-[13px] leading-none px-3 py-2 border-2 border-blue-400 rounded-xl text-blue-700 bg-white whitespace-nowrap">
          {tag}
        </li>
      ))}
    </ul>
  )
}

// 主な取り組みのカード（個別のページを持つ取り組み）。写真が無い取り組みは、名前の札を置く。カード全体が個別のページへのリンクになる（リンクの文字は見出しだけ）。
// eager: 画面の最初に見える位置のカードは、写真をすぐ読む。
export default function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  const detail = project.detail
  if (!detail) return null
  return (
    <article className="nav-pill relative rounded-3xl overflow-hidden flex flex-col h-full transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] bg-blue-100 overflow-hidden">
        {detail.image ? (
          <img
            src={detail.image.src}
            alt={detail.image.alt}
            width={detail.image.width}
            height={detail.image.height}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : detail.panel ? (
          <ProjectPanel panel={detail.panel} />
        ) : null}
      </div>
      <div className="p-6 flex flex-col gap-4 flex-1">
        <p className="japanese-text text-sm text-blue-700">
          <span>{project.period}</span>
          <span className="ml-4">{project.name}</span>
        </p>
        <h3 className="japanese-text text-[22px] leading-[1.5] text-blue-600">
          <a href={projectHref(project)} className="after:absolute after:inset-0 hover:underline underline-offset-4">
            {detail.title}
          </a>
        </h3>
        <p className="font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{detail.body}</p>
        <p className="border-t border-blue-500/20 pt-4 font-japanese font-normal text-sm leading-[1.8] text-slate-800">
          <span className="japanese-text text-blue-600 mr-3">関わり方</span>
          {detail.role}
        </p>
        <TagList tags={project.tags} />
        <p aria-hidden="true" className="mt-auto pt-2">
          <span className="inline-flex items-center min-h-[44px] px-6 border-2 border-blue-500 rounded-full japanese-text text-[15px] text-blue-600 bg-white/70">
            くわしく見る
          </span>
        </p>
      </div>
    </article>
  )
}
