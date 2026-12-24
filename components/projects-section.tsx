import ProjectCard, { ProjectMiniCard, ProjectWideCard } from "./project-card"
import { PROJECTS, PROJECTS_COPY, TOP_MORE_PROJECTS, TOP_PROJECTS, TOP_WIDE_PROJECTS } from "@/lib/projects"

// トップの PROJECTS の節。横長の大きな箱 4 件、3 列の 3 件、小さい 6 件と、取り組みの一覧（/projects/）への入口。
export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="w-full max-w-7xl mx-auto px-6 mt-20 md:mt-24">
      <h2 id="projects-heading">
        <span aria-hidden="true" className="hilowave-text block text-left text-[clamp(40px,16vw,256px)]">PROJECTS</span>
        <span className="sr-only">スタジオサイタマの取り組み・実績（PROJECTS）</span>
      </h2>
      <p className="mt-8 text-[20px] sm:text-[24px] md:text-[36px] text-blue-500 font-bold japanese-text">部活のように、仕事をする。</p>
      <p className="mt-8 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
        {PROJECTS_COPY.topLead}
      </p>
      <div className="mt-14 grid gap-8">
        {TOP_WIDE_PROJECTS.map((project, index) => (
          <ProjectWideCard key={project.slug} project={project} flip={index % 2 === 1} />
        ))}
      </div>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TOP_PROJECTS.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <ul role="list" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {TOP_MORE_PROJECTS.map((project) => (
          <li key={project.slug}><ProjectMiniCard project={project} /></li>
        ))}
      </ul>
      {/* 一覧への入口は、いちばん大事な入口なので塗りのボタン。実績を見た人が次に知りたい「何を頼めるか」へは、枠のボタンで送る。 */}
      <div className="mt-14 flex flex-col items-center gap-5 sm:flex-row sm:items-stretch sm:justify-center">
        <a href="/projects/" className="bg-blue-600 hover:bg-blue-700 text-white text-center text-[17px] md:text-xl font-bold px-7 md:px-10 py-4 rounded-full shadow-lg transition-all duration-300 japanese-text">
          取り組み・実績の一覧へ<span className="whitespace-nowrap">（{PROJECTS.length}件）</span>
        </a>
        <a href="#speciality" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 px-7 py-2.5 text-[16px] md:text-[17px] japanese-text text-blue-700 transition-colors hover:bg-blue-600 hover:text-white">
          頼めることを見る
        </a>
      </div>
    </section>
  )
}
