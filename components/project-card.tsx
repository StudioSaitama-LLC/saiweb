import ProjectVisual from "./project-visual"
import { projectHref, projectVisual, type Project } from "@/lib/projects"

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

// トップの大きいカード（個別のページを持つ取り組み）。カード全体が個別のページへのリンクになる（リンクの文字は見出しだけ）。
// eager: 画面の最初に見える位置のカードは、写真をすぐ読む。
export default function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  const detail = project.detail
  if (!detail) return null
  const visual = projectVisual(project)
  return (
    <article className="nav-pill relative rounded-3xl overflow-hidden flex flex-col h-full transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] bg-blue-100 overflow-hidden">
        {visual ? <ProjectVisual visual={visual} eager={eager} /> : null}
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

// 小さいカード（個別のページの「ほかの取り組み」など）。写真か絵と、期間・名前・題だけを出す。
export function ProjectMiniCard({ project }: { project: Project }) {
  const visual = projectVisual(project)
  return (
    <article className="group nav-pill relative flex h-full flex-col overflow-hidden rounded-2xl transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-blue-100">{visual ? <ProjectVisual visual={visual} zoom /> : null}</div>
      <div className="px-5 py-5">
        <p className="japanese-text text-[14px] leading-[1.6] text-blue-700">
          <span>{project.period}</span>
          <span className="ml-3">{project.name}</span>
        </p>
        <h3 className="mt-2 japanese-text text-[17px] leading-[1.6] text-blue-600">
          <a href={projectHref(project)} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{project.detail?.title ?? project.name}</a>
        </h3>
      </div>
    </article>
  )
}

// 横長のカード（トップ）。写真を大きく、横に題と文。flip で左右を入れ替える。狭い幅では縦に積む。
export function ProjectWideCard({ project, flip = false }: { project: Project; flip?: boolean }) {
  const visual = projectVisual(project)
  if (!project.detail) return null
  return (
    <article className={`group nav-pill relative grid overflow-hidden rounded-3xl transition-shadow hover:shadow-xl ${flip ? "md:grid-cols-[1fr_1.35fr]" : "md:grid-cols-[1.35fr_1fr]"}`}>
      <div className={`relative aspect-[16/10] overflow-hidden bg-blue-100 md:aspect-auto md:min-h-[380px] ${flip ? "md:order-2" : ""}`}>{visual ? <ProjectVisual visual={visual} zoom /> : null}</div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-9">
        <p className="japanese-text text-sm text-blue-700">
          <span>{project.period}</span>
          <span className="ml-4">{project.name}</span>
        </p>
        <h3 className="japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600 [word-break:auto-phrase]">
          <a href={projectHref(project)} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">{project.detail.title}</a>
        </h3>
        <p className="font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{project.detail.body}</p>
        <TagList tags={project.tags} />
      </div>
    </article>
  )
}
