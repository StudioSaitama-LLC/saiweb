import { Fragment } from "react"
import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProjectDiagram from "@/components/project-diagrams"
import PhotoGallery from "@/components/photo-gallery"
import ZoomImage from "@/components/zoom-image"
import Timeline from "@/components/timeline"
import AutoPhrases from "@/components/auto-phrases"
import RelatedKangae from "@/components/related-kangae"
import { kangaeForProject } from "@/lib/kangae"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import ContactCta from "@/components/contact-cta"
import Breadcrumb from "@/components/breadcrumb"
import ExternalLink from "@/components/external-link"
import { KeepWords, NameText, ProjectMiniCard, TagList, breaksFit } from "@/components/project-card"
import ProjectVisual, { ImageNote } from "@/components/project-visual"
import { WazaoYearCards } from "@/components/wazao-log-parts"
import { StoryIndex } from "@/components/story-parts"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import { COMPANY, SERVICES } from "@/lib/site"
import { DETAIL_PROJECTS, PROJECTS, isAiCase, otherProjects, projectBySlug, projectCardSlugs, projectHref, projectVisual, type Activity, type Project, type ProjectSection } from "@/lib/projects"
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
// 概要の表の値のまとまりの長さの上限（全角の字数）。幅 375px の画面で、16px の字が 1 行に入る数（17 字）より、1 割ほど小さくする。
const FACT_MAX = 15.5
// 上下の余白で押せる高さ（1 行で 44px）を取る。2 行に折れるリンクが続いても、リンクどうしの間が空いて見分けられる。
const MORE_CLASS = "inline-block py-2.5 text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text [word-break:auto-phrase]"
// 実物（公式サイト・番組・体験デモ）への入口。ページの終わりの「一覧へ」と同じ、枠のボタン。
const ENTRY_CLASS = "inline-flex min-h-[44px] items-center rounded-full border-2 border-blue-500 bg-white/70 px-6 py-2 japanese-text text-[15px] leading-[1.5] text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700 [word-break:auto-phrase]"

// 行き先が外のサイト（http で始まる）なら別のタブで開き、サイトの中（/ や # で始まる）ならそのまま移る。
function SiteLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return href.startsWith("http") ? (
    <ExternalLink href={href} className={className}>{children}</ExternalLink>
  ) : (
    <a href={href} className={className}>{children}</a>
  )
}

// 節の終わりのリンク（1 本でも、いくつかでも書ける）と、カードで出す取り組み（個別のページがある物だけ）。
const moreLinks = (section: ProjectSection) => (section.more ? (Array.isArray(section.more) ? section.more : [section.more]) : [])
const sectionCards = (section: ProjectSection) => (section.cards ?? []).map((slug) => projectBySlug(slug)).filter((p): p is Project => Boolean(p?.detail))

// 「題──副題」の形の題は、「──」の後ろでも折れるようにする（言葉の切れ目で折るブラウザーでは、
// 「──」の前後がひと続きの言葉として扱われ、頭の「EP02」だけの行ができるため）。
// 切れ目のデータ（nameBreak）のある名前は、そのまとまりで出す（言葉の切れ目が分からないブラウザーでも、まとまりの途中で折れないように）。
function nameWithBreaks(name: string, breaks?: string) {
  if (breaksFit(name, breaks)) return <KeepWords text={name} breaks={breaks} />
  const parts = name.split("──")
  if (parts.length === 1) return name
  return parts.map((part, i) => (i < parts.length - 1 ? <Fragment key={i}>{`${part}──`}<wbr /></Fragment> : part))
}

// stretch: 行全体を押せるようにする（写真を押しても移れるように、リンクを行いっぱいに広げる）。
// 写真の枠は題より後ろにあって重なりの順が上になるので、広げた面を前に出す（after:z-10）。
function ActivityName({ activity, stretch = false }: { activity: Activity; stretch?: boolean }) {
  const target = activity.ref ? projectBySlug(activity.ref) : undefined
  if (target) {
    return (
      <a href={projectHref(target)} className={`${linkClass} ${stretch ? "after:absolute after:inset-0 after:z-10" : ""}`}>
        {nameWithBreaks(activity.name, activity.nameBreak)}
      </a>
    )
  }
  if (activity.url) {
    return (
      <ExternalLink href={activity.url} className={linkClass}>
        {nameWithBreaks(activity.name, activity.nameBreak)}
      </ExternalLink>
    )
  }
  return <>{nameWithBreaks(activity.name, activity.nameBreak)}</>
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const project = projectBySlug(slug)
  if (!project?.detail) notFound()
  const detail = project.detail
  const visual = projectVisual(project)
  const path = pathOf(project)
  const title = titleOf(project)
  // 活動の行（「生まれた取り組み」など）を出すのは、和竿のほかのページ（和竿は、年のカードで活動の記録へ送る）。
  const showsActivities = project.slug !== "wazao-ippon" && Boolean(project.activities)
  // 「ほかの取り組み」は 6 件まで。選び方は lib/projects.ts の otherProjects。本文でもう写真つきで出した取り組みは外す。
  const others = otherProjects(project, showsActivities ? undefined : { shown: projectCardSlugs(project) })
  // 代表の「考えの記録」に、この取り組みに関わる発言がある時は、そこへ戻るリンクを出す（自分たちから始めた取り組みだけ）。
  const kangae = project.own ? kangaeForProject(project.slug) : undefined
  // この取り組みを「これまでの活動」に挙げている取り組み（生みの親）。
  const parents = PROJECTS.filter((p) => p.slug !== project.slug && p.activities?.some((a) => a.ref === project.slug))
  // 頭に出す、実物への入口（2 本まで）。entry が無ければ、関連リンクの先頭（url と urlLabel）を使う。
  const entries = (project.entry ?? (project.url && project.urlLabel ? [{ label: project.urlLabel, href: project.url }] : [])).slice(0, 2)

  // 概要の表の値は、短い言葉の並びなので、言葉のまとまりに分けて出す（切れ目が分からないブラウザーで、「大宮門街5／階）」のように折れないように）。
  const fact = (text: string) => <AutoPhrases text={text} max={FACT_MAX} />
  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "取り組み", value: fact(project.name) },
    ...(detail.facts ?? []).map((row) => ({ label: row.label, value: fact(row.value) })),
    { label: "期間", value: fact(project.ongoing ? `${project.period}（続いています）` : project.period) },
    ...(detail.place ? [{ label: "場所", value: fact(detail.place) }] : []),
    { label: `${COMPANY.name}の役割`, value: fact(detail.role) },
    {
      label: "領域",
      value: (
        <ul className="space-y-1">
          {SERVICES.filter((s) => project.areas.includes(s.label)).map((s) => {
            const tags = project.tags.filter((tag) => (s.items as readonly string[]).includes(tag))
            return (
              <li key={s.label}>
                <span className="font-bold">{s.labelJa}</span>：{tags.map((tag, i) => <span key={tag} className="phrase">{i < tags.length - 1 ? `${tag}・` : tag}</span>)}
              </li>
            )
          })}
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
            return (
              <li key={link.url}>
                <SiteLink href={link.url} className={linkClass}>{fact(link.label)}</SiteLink>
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
                {fact(p.name)}
              </a>
              {project.family ? fact(`（${project.family}）`) : null}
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
      <Navbar current="projects" inner />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-16">
          <header className="max-w-7xl mx-auto px-6 pt-36 md:pt-44">
            <Breadcrumb current={project.name} parents={[{ path: PROJECTS_PATH, name: LIST_NAME }]} />
            {/* 見出し（h1）は説明の文なので、その上に、取り組みの名前を大きく出す。期間は、名前と分けて小さく添える。 */}
            <p className="mt-12 flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="japanese-text text-[24px] md:text-[28px] leading-[1.4] text-blue-700 [word-break:auto-phrase]"><NameText text={project.name} /></span>
              <span className="font-japanese font-normal text-[15px] md:text-base text-slate-600">{project.period}</span>
            </p>
            <h1 className="mt-4 max-w-5xl text-[28px] sm:text-[34px] md:text-[48px] leading-[1.45] text-blue-500 font-bold japanese-text [font-feature-settings:'palt'] [text-wrap:balance] [word-break:auto-phrase]"><KeepWords text={detail.title} breaks={detail.titleBreak} /></h1>
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">{detail.lede}</p>
            {/* 実物への入口。概要の表（関連リンク）まで読み進めなくても、ここから行ける。リンクの無い取り組みには出さない。 */}
            {entries.length > 0 ? (
              <ul role="list" className="mt-8 flex flex-wrap gap-3">
                {entries.map((entry) => (
                  <li key={entry.href}>
                    <SiteLink href={entry.href} className={ENTRY_CLASS}><span><AutoPhrases text={entry.label} max={15} /></span></SiteLink>
                  </li>
                ))}
              </ul>
            ) : null}
            {project.press ? (
              <div className="mt-8 max-w-4xl">
                <h2 className="japanese-text text-[14px] text-blue-700">プレスリリース</h2>
                <ul className="mt-2 space-y-2">
                  {project.press.map((item) => (
                    <li key={item.url} className="flex flex-col gap-x-4 font-japanese font-normal text-[15px] leading-[1.7] sm:flex-row sm:items-baseline">
                      <time dateTime={item.date} className="shrink-0 text-[14px] text-blue-700">{item.date.replaceAll("-", ".")}</time>
                      <ExternalLink href={item.url} className={linkClass} note="PR TIMES・別のタブで開きます">
                        {item.label}
                      </ExternalLink>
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

        {/* 節が 5 つ以上ある長いページには、読みたい節へ移れるように目次を置く */}
        {detail.sections && detail.sections.length >= 5 ? (
          <div className="max-w-7xl mx-auto px-6">
            <StoryIndex items={detail.sections.map((section) => ({ id: `section-${section.no}`, name: section.head }))} className="mt-12 max-w-4xl md:mt-14" />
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
                  <ZoomImage photo={image} imgClassName="h-auto w-full rounded-2xl border border-blue-500/25" />
                  <figcaption className="mt-3 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">{image.caption}</figcaption>
                </figure>
              ))}
              {section.flow ? (
                <figure className="mt-12 max-w-4xl">
                  <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800 [word-break:auto-phrase]"><AutoPhrases text={section.flow.caption} max={17} /></figcaption>
                  <ol role="list" className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
                    {section.flow.steps.map((step, i) => (
                      <li key={step.head} className="border-t border-blue-500/25 py-5">
                        <p className="flex items-baseline gap-3 text-slate-800">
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
                      {/* 押せない小見出しは、リンクの青と分けて、濃い灰色にする */}
                      <dt className="japanese-text text-[16px] md:text-[17px] leading-[1.7] text-slate-800 [word-break:auto-phrase] [text-wrap:balance]"><AutoPhrases text={point.head} max={12.5} /></dt>
                      <dd className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">
                        {point.text}
                        {/* 文に出てくる自社の取り組みへ、その場から移れるようにする */}
                        {point.href && point.hrefLabel ? (
                          <>
                            {" "}
                            <SiteLink href={point.href} className={linkClass}>{point.hrefLabel}</SiteLink>
                          </>
                        ) : null}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
              {section.quote ? (
                <figure className="mt-10 max-w-3xl border-l-4 border-blue-300 pl-5 md:pl-6">
                  <blockquote cite={section.quote.href} className="japanese-text text-[17px] md:text-[20px] leading-[1.8] text-blue-600 [word-break:auto-phrase]"><AutoPhrases text={section.quote.text} max={16} /></blockquote>
                  <figcaption className="mt-2 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">
                    <ExternalLink href={section.quote.href} className="underline underline-offset-4 hover:text-blue-700">{section.quote.source}</ExternalLink>
                  </figcaption>
                </figure>
              ) : null}
              {section.timeline ? <Timeline items={section.timeline} /> : null}
              {section.gallery ? <PhotoGallery {...section.gallery} /> : null}
              {/* 写真の続きを見るリンクを、写真のすぐ下に置く（別の取り組みのカードが間に割り込まないように） */}
              {moreLinks(section).length > 0 ? (
                <ul role="list" className="mt-6">
                  {moreLinks(section).map((more) => (
                    <li key={more.href}>
                      <SiteLink href={more.href} className={MORE_CLASS}><AutoPhrases text={more.label} max={17} /></SiteLink>
                    </li>
                  ))}
                </ul>
              ) : null}
              {sectionCards(section).length > 0 ? (
                <div className="mt-10">
                  {/* カードは別の取り組みへの入口なので、本文の写真と見分けられるように、小さな見出しを付ける。押せない見出しは、リンクの青と分けて濃い灰色。 */}
                  <p id={`section-${section.no}-related`} className="japanese-text text-[15px] text-slate-800">関連する取り組み</p>
                  <ul role="list" aria-labelledby={`section-${section.no}-related`} className="mt-3 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {sectionCards(section).map((p) => (
                      <li key={p.slug}><ProjectMiniCard project={p} /></li>
                    ))}
                  </ul>
                </div>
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
            <h2 id="about-heading" className="text-[21px] md:text-[26px] xl:text-[24px] text-blue-600 font-bold japanese-text">どんな取り組みか</h2>
            <p className="mt-6 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">{detail.body}</p>
            <div className="mt-8">
              <TagList tags={project.tags} />
            </div>
          </section>
        )}

        <section aria-labelledby="facts-heading" className="max-w-7xl mx-auto px-6 mt-16">
          <h2 id="facts-heading" className="text-[21px] md:text-[26px] xl:text-[24px] text-blue-600 font-bold japanese-text">取り組みの概要</h2>
          <dl className="mt-6 nav-pill rounded-3xl px-6 md:px-10 py-4">
            {rows.map((row) => (
              <div key={row.label} className="grid grid-cols-1 md:grid-cols-[14rem_1fr] md:items-baseline gap-1 md:gap-8 py-5 border-b border-blue-100 last:border-b-0">
                <dt className="text-blue-700 font-bold japanese-text [word-break:auto-phrase]">{row.label}</dt>
                <dd className="font-japanese font-normal text-slate-800 leading-relaxed [word-break:auto-phrase]">{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {project.slug === "wazao-ippon" ? (
          <section aria-labelledby="log-heading" className="max-w-7xl mx-auto px-6 mt-16">
            <h2 id="log-heading" className="text-[21px] md:text-[26px] xl:text-[24px] text-blue-600 font-bold japanese-text">これまでの活動<span className="whitespace-nowrap">（{WAZAO_LOG_COUNT}件）</span></h2>
            <p className="mt-4 max-w-4xl font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
              2020年から、何をしてきたか。教室と展示、北海道での竿のテスト、各地のつくり手を訪ねた旅を、日付の順に記録しています。写真を押すと、その年の記録が開きます。
            </p>
            <div className="mt-8"><WazaoYearCards /></div>
            <p className="mt-8">
              <a href={WAZAO_LOG_PATH} className={MORE_CLASS}>活動の記録を、はじめから読む</a>
            </p>
          </section>
        ) : showsActivities && project.activities ? (
          <section aria-labelledby="activities-heading" className="max-w-7xl mx-auto px-6 mt-16">
            <h2 id="activities-heading" className="scroll-mt-28 text-[21px] md:text-[26px] xl:text-[24px] text-blue-600 font-bold japanese-text">
              {project.activitiesHead}<span className="whitespace-nowrap">（{project.activities.length}件）</span>
            </h2>
            <ol className="mt-6 border-t border-blue-500/25">
              {project.activities.map((activity) => {
                const target = activity.ref ? projectBySlug(activity.ref) : undefined
                const refVisual = target ? projectVisual(target) : undefined
                return (
                  <li key={`${activity.date}-${activity.name}`} className={`grid grid-cols-1 md:grid-cols-[11rem_1fr_auto] md:items-start gap-1 md:gap-8 py-5 border-b border-blue-500/25 ${target ? "group relative" : ""}`}>
                    <p className="japanese-text text-blue-700">{activity.label}</p>
                    <div>
                      <h3 className="japanese-text text-[17px] md:text-[18px] leading-[1.7] text-blue-600 [word-break:auto-phrase] [text-wrap:balance]">
                        {/* サイトの中に行き先がある行は、写真も含めて行全体を押せる（リンクは題の 1 本のまま）。外のサイトだけの行は、文字のリンクのまま。 */}
                        <ActivityName activity={activity} stretch={Boolean(target)} />
                      </h3>
                      <p className="mt-1 font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">
                        {activity.description}
                      </p>
                      {activity.place ? (
                        <p className="mt-1 font-japanese font-normal text-[14px] leading-[1.8] text-blue-700">場所：{activity.place}</p>
                      ) : null}
                    </div>
                    {refVisual ? <div className="relative mt-3 aspect-[16/10] w-full max-w-[320px] overflow-hidden rounded-xl bg-blue-100 md:mt-0 md:w-[220px]"><ProjectVisual visual={refVisual} sizes="(min-width: 768px) 220px, (max-width: 480px) 214px, 320px" zoom /></div> : null}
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

        {kangae ? <RelatedKangae actId={kangae.act.id} className="mt-16" /> : null}

        <section aria-labelledby={others.length > 0 ? "others-heading" : undefined} className="max-w-7xl mx-auto px-6 mt-20">
          {others.length > 0 ? (
            <>
              <h2 id="others-heading" className="text-[21px] md:text-[26px] xl:text-[24px] text-blue-600 font-bold japanese-text">ほかの取り組み</h2>
              {/* 狭い幅では、写真を左に寄せた低いカードにする（6 枚を縦に積んでも長くならないように） */}
              <ul role="list" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
                {others.map((p) => (
                  <li key={p.slug}>
                    <ProjectMiniCard project={p} compact />
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {/* 一覧の、この取り組みの行へ戻す（頭のパンくずは、一覧の頭へ） */}
          <p className="mt-8">
            <a href={`${PROJECTS_PATH}#${project.slug}`} className="inline-flex min-h-[44px] items-center rounded-full border-2 border-blue-500 bg-white/70 px-6 japanese-text text-[15px] text-blue-600 transition-colors hover:bg-blue-50 hover:text-blue-700">
              {LIST_NAME}の一覧へ
            </a>
          </p>
        </section>

        {/* 名前にかぎ括弧がある取り組み（まなか「間｜MA」）は、括弧を重ねない */}
        {/* 次に読むページは、埼玉のAIのページに載せている取り組みならそこへ、ほかは会社概要へ */}
        <ContactCta
          about={project.slug}
          note={`${project.name.includes("「") ? project.name : `「${project.name}」`}のような取り組みのご相談も、受け付けています。`}
          next={isAiCase(project) ? { label: "埼玉のAIの考え方と実例を見る", href: "/ai/#cases" } : { label: "会社概要を見る", href: "/company/" }}
        />
      </main>
      <Footer />
    </>
  )
}
