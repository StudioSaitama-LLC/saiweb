import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProjectDiagram from "@/components/project-diagrams"
import PhotoGallery from "@/components/photo-gallery"
import Timeline from "@/components/timeline"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import ContactCta from "@/components/contact-cta"
import { ProjectMiniCard, TagList } from "@/components/project-card"
import ProjectVisual, { ImageNote } from "@/components/project-visual"
import { WazaoYearCards } from "@/components/wazao-log-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import { COMPANY, SERVICES } from "@/lib/site"
import { DETAIL_PROJECTS, PROJECTS, projectBySlug, projectHref, projectVisual, type Activity, type Project } from "@/lib/projects"
import { WAZAO_LOG_COUNT, WAZAO_LOG_PATH } from "@/lib/wazao-log"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, projectId, projectNode, webPageNode, websiteNode } from "@/lib/seo"

const LIST_NAME = "取り組み・実績"

// 個別のページを作るのは、detail のある取り組みだけ（静的書き出しなので、ここに無い slug は 404）。
export const dynamicParams = false

export function generateStaticParams() {
  return DETAIL_PROJECTS.map((p) => ({ slug: p.slug }))
}

type Params = { params: Promise<{ slug: string }> }

// 題名は「取り組みの名前｜何をしたか｜会社名」。説明は、主語のある 1 文（lede）。
// 検索結果で切れないように、会社名の後ろに語を足さない。
const titleOf = (p: Project) => `${p.name}｜${p.detail?.what}｜${COMPANY.name}`
const pathOf = (p: Project) => `/projects/${p.slug}/`

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project?.detail) return {}
  // 共有の画像に使えるのは写真だけ（絵の svg は、SNS が読めない）。共有のための写真（share）があれば、それを使う。
  const visual = projectVisual(project)
  const image = project.detail.share ?? (visual && visual.kind !== "art" ? visual : undefined)
  return pageMetadata({
    title: titleOf(project),
    description: project.detail.lede,
    path: pathOf(project),
    ...(image ? { image: { url: image.src, width: image.width, height: image.height, alt: image.alt } } : {}),
  })
}

const linkClass = "text-blue-700 underline underline-offset-4 hover:text-blue-800"

function ActivityName({ activity }: { activity: Activity }) {
  const target = activity.ref ? projectBySlug(activity.ref) : undefined
  if (target) {
    return (
      <a href={projectHref(target)} className={linkClass}>
        {activity.name}
      </a>
    )
  }
  if (activity.url) {
    return (
      <a href={activity.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
        {activity.name}
        <span aria-hidden="true"> ↗</span>
      </a>
    )
  }
  return <>{activity.name}</>
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project?.detail) notFound()
  const detail = project.detail
  const visual = projectVisual(project)
  const path = pathOf(project)
  const title = titleOf(project)
  // 「ほかの取り組み」は、領域の重なりが多い順に 6 件まで（同じ重なりなら一覧の並びのまま）。
  const overlap = (p: Project) => p.areas.filter((a) => project.areas.includes(a)).length
  const others = DETAIL_PROJECTS.filter((p) => p.slug !== project.slug)
    .sort((a, b) => overlap(b) - overlap(a))
    .slice(0, 6)
  // この取り組みを「これまでの活動」に挙げている取り組み。
  const parents = PROJECTS.filter((p) => p.slug !== project.slug && p.activities?.some((a) => a.ref === project.slug))

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "取り組み", value: project.name },
    ...(detail.facts ?? []),
    { label: "期間", value: project.ongoing ? `${project.period}（続いています）` : project.period },
    ...(detail.place ? [{ label: "場所", value: detail.place }] : []),
    { label: `${COMPANY.name}の役割`, value: detail.role },
    {
      label: "領域",
      value: (
        <ul className="space-y-1">
          {SERVICES.filter((s) => project.areas.includes(s.label)).map((s) => (
            <li key={s.label}>
              <span className="font-bold">{s.labelJa}</span>：{project.tags.filter((tag) => (s.items as readonly string[]).includes(tag)).join("・")}
            </li>
          ))}
        </ul>
      ),
    },
  ]
  const links = [...(project.url && project.urlLabel ? [{ label: project.urlLabel, url: project.url }] : []), ...(project.links ?? [])]
  if (links.length > 0) {
    rows.push({
      label: "関連リンク",
      value: (
        <ul className="space-y-1">
          {links.map((link) => {
            const outside = link.url.startsWith("http")
            return (
              <li key={link.url}>
                <a href={link.url} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={linkClass}>
                  {link.label}
                  {outside ? <span aria-hidden="true"> ↗</span> : null}
                </a>
              </li>
            )
          })}
        </ul>
      ),
    })
  }
  if (parents.length > 0) {
    rows.push({
      label: "関連する取り組み",
      value: (
        <ul className="space-y-1">
          {parents.map((p) => (
            <li key={p.slug}>
              <a href={projectHref(p)} className={linkClass}>
                {p.name}
              </a>
              {project.family ? `（${project.family}）` : null}
            </li>
          ))}
        </ul>
      ),
    })
  }

  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          {
            ...webPageNode({ path, name: title, description: detail.lede }),
            mainEntity: { "@id": projectId(project) },
            ...(detail.image
              ? { primaryImageOfPage: { "@type": "ImageObject", url: `https://${COMPANY.domain}${detail.image.src}`, width: detail.image.width, height: detail.image.height } }
              : {}),
          },
          breadcrumbNode({ path, name: project.name, parents: [{ path: PROJECTS_PATH, name: LIST_NAME }] }),
          projectNode(project),
        ]}
      />
      <Navbar current="projects" />
      <main className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-16">
          <header className="max-w-7xl mx-auto px-6 pt-36 md:pt-44">
            <nav aria-label="現在地" className="text-sm text-blue-700 japanese-text">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="underline underline-offset-4 hover:text-blue-800">
                    {COMPANY.name}
                  </a>
                </li>
                <li aria-hidden="true">›</li>
                <li>
                  <a href={PROJECTS_PATH} className="underline underline-offset-4 hover:text-blue-800">
                    {LIST_NAME}
                  </a>
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page">{project.name}</li>
              </ol>
            </nav>
            <p className="mt-12 japanese-text text-base md:text-lg text-blue-700">
              <span>{project.period}</span>
              <span className="ml-4">{project.name}</span>
            </p>
            <h1 className="mt-4 max-w-5xl text-[28px] sm:text-[34px] md:text-[48px] leading-[1.45] text-blue-500 font-bold japanese-text [font-feature-settings:'palt'] [text-wrap:balance] [word-break:auto-phrase]">{detail.title}</h1>
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">{detail.lede}</p>
            {project.press ? (
              <div className="mt-8 max-w-4xl">
                <h2 className="japanese-text text-[14px] text-blue-700">プレスリリース</h2>
                <ul className="mt-2 space-y-2">
                  {project.press.map((item) => (
                    <li key={item.url} className="flex flex-col gap-x-4 font-japanese font-normal text-[15px] leading-[1.7] sm:flex-row sm:items-baseline">
                      <time dateTime={item.date} className="shrink-0 text-[14px] text-blue-700">{item.date.replaceAll("-", ".")}</time>
                      <a href={item.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {item.label}
                        <span aria-hidden="true"> ↗</span>
                        <span className="sr-only">（PR TIMES・別のタブで開きます）</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </header>
        </div>

        {visual ? (
          <div className="max-w-5xl mx-auto px-6 -mt-4">
            <div className="relative overflow-hidden rounded-3xl shadow-xl">
              <img src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} decoding="async" className="h-auto w-full" />
              {visual.kind === "image" ? <ImageNote /> : null}
            </div>
          </div>
        ) : null}

        {detail.sections?.length ? (
          detail.sections.map((section, index) => (
            <StorySection key={section.no} id={`section-${section.no}`} no={section.no} head={section.head} gap={index === 0 ? "mt-20" : undefined} bodyClass="[&>*:first-child]:mt-0">
              {section.paragraphs.map((text) => (
                <p key={text} className={`mt-[1.6em] ${BODY_TEXT}`}>{text}</p>
              ))}
              {section.diagrams?.map((name) => <ProjectDiagram key={name} name={name} />)}
              {section.images?.map((image) => (
                <figure key={image.src} className="mt-10 max-w-3xl">
                  <img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl border border-blue-500/25" />
                  <figcaption className="mt-3 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">{image.caption}</figcaption>
                </figure>
              ))}
              {section.flow ? (
                <figure className="mt-12 max-w-4xl">
                  <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800">{section.flow.caption}</figcaption>
                  <ol role="list" className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                    {section.flow.steps.map((step, i) => (
                      <li key={step.head} className="border-t border-blue-500/25 py-5">
                        <p className="flex items-baseline gap-3 text-blue-600">
                          <span aria-hidden="true" className="text-[18px] font-extrabold leading-none text-blue-400">{i + 1}</span>
                          <span className="japanese-text text-[17px]">{step.head}</span>
                        </p>
                        <p className="mt-2 font-japanese font-normal text-[15px] leading-[1.8] text-slate-800">{step.text}</p>
                      </li>
                    ))}
                  </ol>
                </figure>
              ) : null}
              {section.after?.map((text) => (
                <p key={text} className="mt-8 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">{text}</p>
              ))}
              {section.points?.length ? (
                <dl className="mt-8 max-w-4xl border-t border-blue-500/25">
                  {section.points.map((point) => (
                    <div key={point.head} className="grid grid-cols-1 md:grid-cols-[15rem_1fr] md:items-baseline gap-1 md:gap-8 py-5 border-b border-blue-500/25">
                      <dt className="japanese-text text-[16px] md:text-[17px] leading-[1.7] text-blue-600">{point.head}</dt>
                      <dd className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">{point.text}</dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {section.quote ? (
                <figure className="mt-10 max-w-3xl border-l-4 border-blue-300 pl-5 md:pl-6">
                  <blockquote cite={section.quote.href} className="japanese-text text-[17px] md:text-[20px] leading-[1.8] text-blue-600 [word-break:auto-phrase]">{section.quote.text}</blockquote>
                  <figcaption className="mt-2 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">
                    <a href={section.quote.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-blue-700">{section.quote.source} ↗</a>
                  </figcaption>
                </figure>
              ) : null}
              {section.timeline ? <Timeline items={section.timeline} /> : null}
              {section.gallery ? <PhotoGallery {...section.gallery} /> : null}
              {section.cards ? (
                <ul role="list" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {section.cards.map((slug) => projectBySlug(slug)).filter((p): p is Project => Boolean(p?.detail)).map((p) => (
                    <li key={p.slug}><ProjectMiniCard project={p} /></li>
                  ))}
                </ul>
              ) : null}
              {section.more ? (
                <p className="mt-6">
                  <a href={section.more.href} {...(section.more.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener noreferrer" })} className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">{section.more.label}</a>
                </p>
              ) : null}
              {section.stats ? (
                <figure className="mt-8 max-w-4xl nav-pill rounded-3xl px-6 md:px-10 py-8">
                  <figcaption className="japanese-text text-[15px] text-blue-700">{section.stats.label}</figcaption>
                  <dl className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {section.stats.items.map((item) => (
                      <div key={item.label} className="flex flex-col-reverse">
                        <dt className="font-japanese font-normal text-[14px] text-slate-800">{item.label}</dt>
                        <dd className="text-[36px] md:text-[44px] font-extrabold leading-tight text-blue-600">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-4 font-japanese font-normal text-[13px] leading-[1.8] text-slate-600">{section.stats.note}</p>
                </figure>
              ) : null}
              {section.structure ? (
                <figure className="mt-8 max-w-4xl">
                  <figcaption className="japanese-text text-[15px] text-blue-700">{section.structure.caption}</figcaption>
                  <ol className="mt-4 space-y-3">
                    {section.structure.main.map((row, i) => (
                      <li key={row.label}>
                        <div className="nav-pill rounded-2xl px-6 py-4">
                          <p className="japanese-text text-[14px] text-blue-700">{row.label}</p>
                          <p className="mt-1 font-japanese font-normal text-[16px] leading-[1.8] text-slate-800">{row.text}</p>
                        </div>
                        {i === section.structure?.sideFrom ? (
                          <div className="mt-3 ml-6 md:ml-12 rounded-2xl border-2 border-blue-500 bg-white px-6 py-4">
                            <p className="japanese-text text-[14px] text-blue-600">{section.structure.side.label}</p>
                            <p className="mt-1 font-japanese font-normal text-[16px] leading-[1.8] text-slate-800">{section.structure.side.text}</p>
                          </div>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </figure>
              ) : null}
              {section.note ? <p className="mt-6 max-w-4xl font-japanese font-normal text-[13px] leading-[1.75] text-slate-600">{section.note}</p> : null}
              {index === 0 ? (
                <div className="mt-8">
                  <TagList tags={project.tags} />
                </div>
              ) : null}
            </StorySection>
          ))
        ) : (
          <section aria-labelledby="about-heading" className="max-w-7xl mx-auto px-6 mt-20">
            <h2 id="about-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">どんな取り組みか</h2>
            <p className="mt-6 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">{detail.body}</p>
            <div className="mt-8">
              <TagList tags={project.tags} />
            </div>
          </section>
        )}

        <section aria-labelledby="facts-heading" className="max-w-7xl mx-auto px-6 mt-16">
          <h2 id="facts-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">取り組みの概要</h2>
          <dl className="mt-6 nav-pill rounded-3xl px-6 md:px-10 py-4">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-1 md:grid-cols-[14rem_1fr] md:items-baseline gap-1 md:gap-8 py-5 border-b border-blue-100 last:border-b-0">
                <dt className="text-blue-700 font-bold japanese-text">{row.label}</dt>
                <dd className="font-japanese font-normal text-slate-800 leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {project.slug === "wazao-ippon" ? (
          <section aria-labelledby="log-heading" className="max-w-7xl mx-auto px-6 mt-16">
            <h2 id="log-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">これまでの活動（{WAZAO_LOG_COUNT}件）</h2>
            <p className="mt-4 max-w-4xl font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
              2020年から、何をしてきたか。教室と展示、北海道での竿のテスト、各地のつくり手を訪ねた旅を、日付の順に記録しています。写真を押すと、その年の記録が開きます。
            </p>
            <div className="mt-8"><WazaoYearCards /></div>
            <p className="mt-8">
              <a href={WAZAO_LOG_PATH} className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">活動の記録を、はじめから読む</a>
            </p>
          </section>
        ) : project.activities ? (
          <section aria-labelledby="activities-heading" className="max-w-7xl mx-auto px-6 mt-16">
            <h2 id="activities-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">
              {project.activitiesHead}（{project.activities.length}件）
            </h2>
            <ol className="mt-6 border-t border-blue-500/25">
              {project.activities.map((activity) => {
                const target = activity.ref ? projectBySlug(activity.ref) : undefined
                const refVisual = target ? projectVisual(target) : undefined
                return (
                  <li key={`${activity.date}-${activity.name}`} className="grid grid-cols-1 md:grid-cols-[11rem_1fr_auto] md:items-start gap-1 md:gap-8 py-5 border-b border-blue-500/25">
                    <p className="japanese-text text-blue-700">{activity.label}</p>
                    <div>
                      <h3 className="japanese-text text-[17px] md:text-[18px] leading-[1.7] text-blue-600">
                        <ActivityName activity={activity} />
                      </h3>
                      <p className="mt-1 font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">
                        {activity.description}
                      </p>
                      {activity.place ? (
                        <p className="mt-1 font-japanese font-normal text-[14px] leading-[1.8] text-blue-700">場所：{activity.place}</p>
                      ) : null}
                    </div>
                    {refVisual ? <div className="relative mt-3 aspect-[16/10] w-full max-w-[320px] overflow-hidden rounded-xl bg-blue-100 md:mt-0 md:w-[220px]"><ProjectVisual visual={refVisual} /></div> : null}
                  </li>
                )
              })}
            </ol>
          </section>
        ) : null}

        {detail.notes ? (
          <div className="max-w-7xl mx-auto px-6 mt-12">
            {detail.notes.map((note) => (
              <p key={note} className="max-w-4xl font-japanese font-normal text-[13px] leading-[1.75] text-slate-600">{note}</p>
            ))}
          </div>
        ) : null}

        <section aria-labelledby={others.length > 0 ? "others-heading" : undefined} className="max-w-7xl mx-auto px-6 mt-20">
          {others.length > 0 ? (
            <>
              <h2 id="others-heading" className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">ほかの取り組み</h2>
              <ul role="list" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((p) => (
                  <li key={p.slug}>
                    <ProjectMiniCard project={p} />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          <p className="mt-8">
            <a href={PROJECTS_PATH} className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              {LIST_NAME}の一覧へ
            </a>
          </p>
        </section>

        {/* 名前にかぎ括弧がある取り組み（まなか「間｜MA」）は、括弧を重ねない */}
        <ContactCta note={`${project.name.includes("「") ? project.name : `「${project.name}」`}のような取り組みのご相談は、お問い合わせの際に、この取り組みの名前を添えてください。`} />
        <Footer />
      </main>
    </>
  )
}
