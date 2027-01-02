import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import ContactCta from "@/components/contact-cta"
import Breadcrumb from "@/components/breadcrumb"
import ExternalLink from "@/components/external-link"
import NewsRow, { dateLabel } from "@/components/news-row"
import { ProjectMiniCard } from "@/components/project-card"
import PhotoGallery from "@/components/photo-gallery"
import Phrases from "@/components/phrases"
import AutoPhrases from "@/components/auto-phrases"
import { COMPANY, SITE_URL } from "@/lib/site"
import { ARTICLES, NEWS, articleBySlug, type NewsBlock, type NewsLink } from "@/lib/news"
import { DETAIL_PROJECTS, projectHref } from "@/lib/projects"
import { NEWS_PATH, breadcrumbNode, newsArticleNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

// サイトの中にページを持つお知らせ（lib/news.ts の ARTICLES）。静的書き出しなので、ここに無い slug は 404。
export const dynamicParams = false

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

type Params = { params: Promise<{ slug: string }> }

const pathOf = (slug: string) => `/news/${slug}/`
const PARENTS = [{ path: NEWS_PATH, name: "お知らせ" }]
const OTHERS_COUNT = 3

// 記事の幅。左端はほかのページとそろえ、読む幅と写真の大きさは広げすぎない。
const COLUMN = "max-w-[61rem]"
const h2Class = "text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text"
// 題が 1 行に入らない時に、後ろで折ってよい言葉（「ザ・リッツ・カールトン／東京で展示」「渋谷の／屋上サウナのために、」のように折る）。
const TITLE_BREAK_AFTER = ["ザ・リッツ・カールトン", "渋谷の", "埼玉の山へ", "探せるように"]
// 副題のまとまりの長さの上限（全角の字数）。幅 375px の画面で、17px の字が 1 行に入る数（19 字）より、1 割ほど小さくする。
const SUB_MAX = 17
// 記事の中の見出し（20px）と、関係するページへのリンク（16px）も同じ。1 行に入る数は、16 字と 20 字。
const HEAD_MAX = 14.5
const LINK_MAX = 17

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const article = articleBySlug(slug)
  if (!article) return {}
  // 説明は、題名と副題（リードは長いので、検索結果で切れる）。
  return pageMetadata({
    title: `${article.title}｜${COMPANY.name}`,
    description: `${article.title}。${article.sub}`,
    path: pathOf(article.slug),
    // 公開日の扱いは構造化データ（newsArticleNode）と同じ。催しの日付は公開日として書かない。
    article: article.date && !article.event ? { publishedTime: article.date } : {},
    ...(article.share && article.image ? { image: { url: article.image.src, width: article.image.width, height: article.image.height, alt: article.image.alt } } : {}),
  })
}

// 関係するページへのリンク。外のサイトは、別のタブで開く。
function PageLink({ link }: { link: NewsLink }) {
  const className = "inline-block py-2.5 text-base japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700 [word-break:auto-phrase]"
  const label = <AutoPhrases text={link.label} max={LINK_MAX} />
  if (link.href.startsWith("http")) return <ExternalLink href={link.href} className={className}>{label}</ExternalLink>
  return <a href={link.href} className={className}>{label}</a>
}

// 記事の終わりの「この話の続き」。取り組みの個別のページは写真つきの小さなカードで、ほかのページは縦の一覧で出す。
function RelatedLinks({ links }: { links: NewsLink[] }) {
  const projects = links.flatMap((link) => DETAIL_PROJECTS.find((p) => projectHref(p) === link.href) ?? [])
  const pages = links.filter((link) => !projects.some((p) => projectHref(p) === link.href))
  return (
    <section aria-labelledby="related-heading" className="max-w-7xl mx-auto px-6 mt-20">
      <h2 id="related-heading" className={h2Class}>この話の続き</h2>
      {projects.length > 0 ? (
        <ul role="list" className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectMiniCard project={project} />
            </li>
          ))}
        </ul>
      ) : null}
      {pages.length > 0 ? (
        <ul role="list" className="mt-4">
          {pages.map((link) => (
            <li key={link.href}>
              <PageLink link={link} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  )
}

const bodyClass = "font-japanese font-normal text-[16px] md:text-[18px] leading-[1.8] text-slate-800"

function Block({ block }: { block: NewsBlock }) {
  if (block.type === "p") return <p className={`mt-6 ${bodyClass}`}>{block.text}</p>
  if (block.type === "photos") return <PhotoGallery photos={block.photos} columns={block.columns} shape={block.shape} className="mt-8" />
  if (block.type === "links") {
    return (
      <ul className="mt-4">
        {block.links.map((link) => (
          <li key={link.href}>
            <PageLink link={link} />
          </li>
        ))}
      </ul>
    )
  }
  if (block.type === "quote") {
    return <blockquote className={`mt-6 border-l-4 border-blue-400 pl-6 ${bodyClass}`}>{block.text}</blockquote>
  }
  if (block.type === "ul") {
    return (
      <ul className={`mt-6 list-disc pl-6 space-y-2 ${bodyClass}`}>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )
  }
  if (block.type === "ol") {
    return (
      <ol className={`mt-6 list-decimal pl-7 space-y-2 ${bodyClass}`}>
        {block.items.map((item) => (
          <li key={item} className="pl-1">{item}</li>
        ))}
      </ol>
    )
  }
  return (
    <div className="mt-8">
      <h3 className="japanese-text text-[17px] text-blue-700"><AutoPhrases text={block.caption} max={17} /></h3>
      <dl className="mt-3 nav-pill rounded-3xl px-6 md:px-10 py-3">
        {block.rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-1 md:grid-cols-[14rem_minmax(0,1fr)] gap-1 md:gap-8 py-4 border-b border-blue-100 last:border-b-0">
            {/* 左の欄は、広い画面で 14 字。 */}
            <dt className="text-blue-700 font-bold japanese-text [word-break:auto-phrase]"><AutoPhrases text={label} max={12.5} /></dt>
            <dd className="font-japanese font-normal text-slate-800 leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export default async function NewsArticlePage({ params }: Params) {
  const { slug } = await params
  const article = articleBySlug(slug)
  if (!article) notFound()
  const path = pathOf(article.slug)
  const title = `${article.title}｜${COMPANY.name}`
  const others = NEWS.filter((item) => item.href !== path).slice(0, OTHERS_COUNT)

  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          { ...webPageNode({ path, name: title, description: `${article.title}。${article.sub}` }), mainEntity: { "@id": `${SITE_URL}${path}#article` } },
          breadcrumbNode({ path, name: article.title, parents: PARENTS }),
          newsArticleNode(article),
        ]}
      />
      <Navbar current="news" inner />
      <main id="main" className="min-h-screen overflow-x-hidden overflow-x-clip">
        <div className="hero-gradient pb-16">
          {/* 長い URL や切れ目の無い英数字が、画面からはみ出さないようにする。 */}
          <header className="max-w-7xl mx-auto px-6 pt-36 md:pt-44 [overflow-wrap:anywhere]">
            {/* 最後の段は長い題なので、1 行で切る（全文は、すぐ下の見出しにある）。 */}
            <div className="[&_li:last-child]:max-w-full [&_li:last-child]:truncate">
              <Breadcrumb current={article.title} parents={PARENTS} />
            </div>
            <p className="mt-12 flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <span className="text-[12px] font-extrabold tracking-[0.08em] text-blue-600">{article.kind}</span>
              {article.date ? (
                <time dateTime={article.date} className="font-bold text-blue-700 text-[15px]">{dateLabel(article.date)}</time>
              ) : (
                <span className="font-bold text-blue-700 text-[15px]">{article.dateLabel}</span>
              )}
              {article.updated && article.updated !== article.date ? (
                <span className="font-bold text-blue-700 text-[14px]">
                  <span className="japanese-text">更新</span> <time dateTime={article.updated}>{dateLabel(article.updated)}</time>
                </span>
              ) : null}
              <span className="japanese-text text-[15px] text-blue-700">{article.event ?? COMPANY.legalName}</span>
            </p>
            {/* 題は、読点・句点とかぎかっこの切れ目で折る（ほかのページの題と同じ）。360px より狭い画面では、まとまりの箱をやめて流す
                （箱のままだと、1 行に入らないまとまりが続いて、行が増える）。 */}
            <h1 className={`${COLUMN} mt-4 text-[28px] sm:text-[34px] md:text-[44px] leading-[1.45] text-blue-500 font-bold japanese-text [font-feature-settings:'palt'] max-[359px]:[&_span]:inline`}><Phrases text={article.title} after={TITLE_BREAK_AFTER} /></h1>
            {/* 副題は、言葉の切れ目で折る。切れ目が分かるブラウザーでは、その指定（auto-phrase）に任せ、
                分からないブラウザー（Safari・Firefox）では、言葉のまとまりに分けて、行の長さをそろえる。 */}
            <p className={`${COLUMN} mt-4 japanese-text text-[17px] md:text-[21px] leading-[1.8] text-blue-600 [word-break:auto-phrase] caption-balance`}><AutoPhrases text={article.sub} max={SUB_MAX} /></p>
          </header>
        </div>

        <article className="max-w-7xl mx-auto px-6 [overflow-wrap:anywhere]">
          <div className={COLUMN}>
            <p className={`mt-12 ${bodyClass}`}>{article.lead}</p>
            {article.sections.map((section) => (
              <section key={section.head} className="mt-14">
                <h2 className={h2Class}><AutoPhrases text={section.head} max={HEAD_MAX} /></h2>
                {section.blocks.map((block, index) => (
                  <Block key={index} block={block} />
                ))}
                {article.signer && section.blocks.some((b) => b.type === "quote") ? (
                  <p className="mt-4 text-right font-japanese font-normal text-[15px] leading-[1.8] text-slate-800">
                    {article.signer.map((line) => (
                      <span key={line} className="block">{line}</span>
                    ))}
                  </p>
                ) : null}
              </section>
            ))}

            {article.notes ? (
              <div className="mt-12">
                {article.notes.map((note) => (
                  <p key={note} className="font-japanese font-normal text-[13px] leading-[1.9] text-blue-800">{note}</p>
                ))}
              </div>
            ) : null}

            {article.company ? (
              <section className="mt-14">
                <h2 className={h2Class}>会社概要</h2>
                <dl className="mt-6 nav-pill rounded-3xl px-6 md:px-10 py-3">
                  {article.company.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-1 md:grid-cols-[14rem_minmax(0,1fr)] gap-1 md:gap-8 py-4 border-b border-blue-100 last:border-b-0">
                      <dt className="text-blue-700 font-bold japanese-text">{label}</dt>
                      <dd className="font-japanese font-normal text-slate-800 leading-relaxed whitespace-pre-line">{value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            ) : null}

            {article.contact ? (
              <section className="mt-14">
                <h2 className={h2Class}>{article.contactHead}</h2>
                <p className={`mt-6 ${bodyClass}`}>
                  {article.contact.map((line) => (
                    <span key={line} className="block">{line}</span>
                  ))}
                </p>
              </section>
            ) : null}
          </div>
        </article>

        {article.links?.length ? <RelatedLinks links={article.links} /> : null}

        <section aria-labelledby="others-heading" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="others-heading" className={h2Class}>ほかのお知らせ</h2>
          <ul className="mt-6 border-t border-blue-500/25">
            {others.map((item) => (
              <NewsRow key={item.href} item={item} />
            ))}
          </ul>
          <p className="mt-6">
            <PageLink link={{ label: "お知らせの一覧へ", href: NEWS_PATH }} />
          </p>
        </section>

        <ContactCta next={{ label: "取り組み・実績の一覧へ", href: "/projects/" }} />
      </main>
      <Footer />
    </>
  )
}
