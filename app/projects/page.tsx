import type { Metadata } from "next"
import { BSideCards } from "@/components/b-side"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import SubpageHeader from "@/components/subpage-header"
import ProjectList, { type ProjectListItem } from "@/components/project-list"
import ContactCta from "@/components/contact-cta"
import { COMPANY, SERVICES } from "@/lib/site"
import { PROJECTS_COPY, PROJECTS_IN_LIST_ORDER, projectVisual } from "@/lib/projects"
import { PROJECTS_PATH, PROJECT_LIST_ID, breadcrumbNode, organizationNode, pageMetadata, projectListNode, webPageNode, websiteNode } from "@/lib/seo"

const NAME = "取り組み・実績"
// 人は「スタジオサイタマ 実績」「〜 事例」で探すので、題名と説明に「取り組み」「実績」「事例」を入れる。
const TITLE = `${NAME}（PROJECTS）｜${COMPANY.name}（${COMPANY.nameEn}）`
const DESCRIPTION = `${COMPANY.name}（${COMPANY.nameEn}）の取り組み・実績の一覧です。${PROJECTS_COPY.listExamples}など、2019年からの事例を載せています。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PROJECTS_PATH })

const AREAS = SERVICES.map((s) => ({ label: s.label, labelJa: s.labelJa, items: s.items }))

// 一覧の読み方。終わりの年の読み方は一覧の頭に、お問い合わせの話はページの終わりの入口に置く。
const GUIDE = [
  "頼まれた仕事と、自分たちで始めたことを、あわせて載せています。",
  "取り組みの中で開いた催しや出展、発売などは、その取り組みのページに「これまでの活動」としてまとめています。",
]

export default function ProjectsPage() {
  const items: ProjectListItem[] = PROJECTS_IN_LIST_ORDER.map((p) => ({
    slug: p.slug,
    name: p.name,
    start: p.start,
    period: p.period,
    summary: p.summary,
    family: p.family,
    visual: projectVisual(p),
    areas: SERVICES.filter((s) => p.areas.includes(s.label)).map((s) => ({
      label: s.label,
      labelJa: s.labelJa,
      tags: p.tags.filter((tag) => (s.items as readonly string[]).includes(tag)),
    })),
    href: p.detail ? `/projects/${p.slug}/` : undefined,
    // 外のサイトが無い取り組みは、自社のいちばん新しいプレスリリースへ直接つなぐ。
    url: p.url ?? p.press?.[0].url,
    urlLabel: p.urlLabel ?? (p.press ? "プレスリリース" : undefined),
  }))

  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          { ...webPageNode({ path: PROJECTS_PATH, name: TITLE, description: DESCRIPTION, type: "CollectionPage" }), mainEntity: { "@id": PROJECT_LIST_ID } },
          breadcrumbNode({ path: PROJECTS_PATH, name: NAME }),
          projectListNode(PROJECTS_IN_LIST_ORDER),
        ]}
      />
      <Navbar current="projects" />
      <main id="main" className="min-h-screen overflow-x-hidden overflow-x-clip">
        <div className="hero-gradient pb-16">
          <SubpageHeader eyebrow="PROJECTS" title={`${COMPANY.name}の取り組み・実績`} current={NAME} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-6 text-[18px] md:text-[22px] text-blue-600 japanese-text">2019年からの取り組み</p>
            <p className="mt-6 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
              {PROJECTS_COPY.listLead}
            </p>
            <p className="mt-4 font-japanese font-normal text-[15px] leading-[1.75] text-slate-700">
              やってみて、やめた企画は、
              <a href="/projects/botsu/" className="japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700">没企画シリーズ</a>
              にあります。
            </p>
          </div>
        </div>

        <ProjectList
          items={items}
          areas={AREAS}
        >
          <p className="mt-10 font-japanese font-normal text-[14px] leading-[1.75] text-slate-600">
            公開できる取り組みから、順に載せています。守秘義務のため、名前を出していない取り組みがあります。
          </p>
          <ul className="mt-6 max-w-4xl space-y-2 list-disc pl-5 font-japanese font-normal text-[14px] leading-[1.75] text-slate-600">
            {GUIDE.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </ProjectList>

        <section aria-labelledby="b-side-more" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="b-side-more" className="japanese-text text-[26px] md:text-[34px] text-blue-600">取り組みのB面</h2>
          <p className="mt-4 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">仕事になる前の実験や、やめた企画は、こちらにまとめました。</p>
          <div className="mt-8">
            <BSideCards />
          </div>
        </section>

        <ContactCta note="気になった取り組みがあれば、お問い合わせの際に、その取り組みの名前を添えてください。その取り組みの話から、ご相談を始められます。" next={{ label: "会社概要を見る", href: "/company/" }} />
      </main>
      <Footer />
    </>
  )
}
