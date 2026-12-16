import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import SubpageHeader from "@/components/subpage-header"
import ProjectCard from "@/components/project-card"
import ProjectList, { type ProjectListItem } from "@/components/project-list"
import ContactCta from "@/components/contact-cta"
import { COMPANY, SERVICES } from "@/lib/site"
import { FEATURED_PROJECTS, PROJECTS, PROJECTS_COPY } from "@/lib/projects"
import { PROJECTS_PATH, PROJECT_LIST_ID, breadcrumbNode, organizationNode, pageMetadata, projectListNode, webPageNode, websiteNode } from "@/lib/seo"

const NAME = "取り組み・実績"
// 人は「スタジオサイタマ 実績」「〜 事例」で探すので、題名と説明に「取り組み」「実績」「事例」を入れる。
const TITLE = `${NAME}（PROJECTS）｜${COMPANY.name}（${COMPANY.nameEn}）`
const DESCRIPTION = `${COMPANY.name}（${COMPANY.nameEn}）の取り組み・実績の一覧です。${PROJECTS_COPY.listExamples}など、2019年からの事例を、4つの領域から探せます。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PROJECTS_PATH })

const GUIDE = [
  "「2020年〜」のように終わりの年が無いものは、いまも続いている取り組みです。取引先と進める仕事と、自分たちから始めた取り組みをあわせて載せています。",
  "取り組みの中で開いた催しや出展、発売などは、その取り組みのページに「これまでの活動」としてまとめています。",
  "気になった取り組みがあれば、お問い合わせの際に名前を添えてください。その取り組みの話から、ご相談を始められます。",
]

export default function ProjectsPage() {
  const items: ProjectListItem[] = PROJECTS.map((p) => ({
    slug: p.slug,
    name: p.name,
    start: p.start,
    period: p.period,
    summary: p.summary,
    family: p.family,
    areas: SERVICES.filter((s) => p.areas.includes(s.label)).map((s) => ({
      label: s.label,
      tags: p.tags.filter((tag) => (s.items as readonly string[]).includes(tag)),
    })),
    href: p.detail ? `/projects/${p.slug}/` : undefined,
    url: p.url,
    urlLabel: p.urlLabel,
  }))

  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          { ...webPageNode({ path: PROJECTS_PATH, name: TITLE, description: DESCRIPTION, type: "CollectionPage" }), mainEntity: { "@id": PROJECT_LIST_ID } },
          breadcrumbNode({ path: PROJECTS_PATH, name: NAME }),
          projectListNode(PROJECTS),
        ]}
      />
      <Navbar current="projects" />
      <main className="min-h-screen overflow-x-hidden">
        <div className="hero-gradient pb-16">
          <SubpageHeader eyebrow="PROJECTS" title={`${COMPANY.name}の取り組み・実績`} current={NAME} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-6 text-[18px] md:text-[22px] text-blue-600 japanese-text">2019年からの取り組み</p>
            <p className="mt-6 max-w-4xl font-japanese font-medium text-[16px] md:text-[18px] leading-[2.1] text-blue-900">
              {PROJECTS_COPY.listLead}
            </p>
          </div>
        </div>

        <section aria-labelledby="featured-heading" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="featured-heading" className="japanese-text text-[26px] md:text-[34px] text-blue-600">主な取り組み</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_PROJECTS.map((project, index) => (
              <ProjectCard key={project.slug} project={project} eager={index < 3} />
            ))}
          </div>
        </section>

        <section aria-labelledby="all-heading" className="max-w-7xl mx-auto px-6 mt-28">
          <h2 id="all-heading" className="japanese-text text-[26px] md:text-[34px] text-blue-600">すべての取り組み（{PROJECTS.length}件）</h2>
          <p className="mt-3 mb-8 font-japanese font-medium text-[15px] leading-[1.9] text-blue-800">新しい順に並べています。表示は、カード・表・年ごとから選べます。</p>
          <ProjectList items={items} areas={SERVICES.map((s) => ({ label: s.label, labelJa: s.labelJa, items: s.items }))} />
          <p className="mt-10 font-japanese font-medium text-[14px] leading-[1.9] text-blue-800">
            公開できる取り組みから、順に載せています。守秘義務のため、名前を出していない取り組みがあります。
          </p>
          <ul className="mt-6 max-w-4xl space-y-2 list-disc pl-5 font-japanese font-medium text-[14px] leading-[1.9] text-blue-800">
            {GUIDE.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </section>

        <ContactCta />
        <Footer />
      </main>
    </>
  )
}
