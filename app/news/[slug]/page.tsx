import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import ContactCta from "@/components/contact-cta"
import PhotoGallery from "@/components/photo-gallery"
import { COMPANY, SITE_URL } from "@/lib/site"
import { ARTICLES, NEWS_ARCHIVE, articleBySlug, type NewsBlock, type NewsLink } from "@/lib/news"
import { NEWS_PATH, breadcrumbNode, newsArticleNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

// サイトの中にページを持つお知らせ（lib/news.ts の ARTICLES）。静的書き出しなので、ここに無い slug は 404。
export const dynamicParams = false

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }))
}

type Params = { params: Promise<{ slug: string }> }

const pathOf = (slug: string) => `/news/${slug}/`
const dateLabel = (date: string) => date.replaceAll("-", ".")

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
  const external = link.href.startsWith("http")
  return (
    <a href={link.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
      {link.label}
      {external ? <span aria-hidden="true"> ↗</span> : null}
    </a>
  )
}

const bodyClass = "font-japanese font-normal text-[16px] md:text-[18px] leading-[1.8] text-slate-800"

function Block({ block }: { block: NewsBlock }) {
  if (block.type === "p") return <p className={`mt-6 ${bodyClass}`}>{block.text}</p>
  if (block.type === "photos") return <PhotoGallery photos={block.photos} columns={block.columns} shape={block.shape} className="mt-8" />
  if (block.type === "links") {
    return (
      <ul className="mt-6 space-y-3">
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
      <h3 className="japanese-text text-[17px] text-blue-700">{block.caption}</h3>
      <dl className="mt-3 nav-pill rounded-3xl px-6 md:px-10 py-3">
        {block.rows.map(([label, value]) => (
          <div key={label} className="grid grid-cols-1 md:grid-cols-[14rem_minmax(0,1fr)] gap-1 md:gap-8 py-4 border-b border-blue-100 last:border-b-0">
            <dt className="text-blue-700 font-bold japanese-text">{label}</dt>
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

  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          { ...webPageNode({ path, name: title, description: `${article.title}。${article.sub}` }), mainEntity: { "@id": `${SITE_URL}${path}#article` } },
          breadcrumbNode({ path, name: article.title, parents: [{ path: NEWS_PATH, name: "お知らせ" }] }),
          newsArticleNode(article),
        ]}
      />
      <Navbar />
      <main className="min-h-screen overflow-x-hidden">
        <div className="hero-gradient pb-16">
          {/* 長い URL や切れ目の無い英数字が、画面からはみ出さないようにする。 */}
          <header className="max-w-5xl mx-auto px-6 pt-36 md:pt-44 [overflow-wrap:anywhere]">
            <nav aria-label="現在地" className="text-sm text-blue-700 japanese-text">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="underline underline-offset-4 hover:text-blue-800">
                    {COMPANY.name}
                  </a>
                </li>
                <li aria-hidden="true">›</li>
                <li>
                  <a href={NEWS_PATH} className="underline underline-offset-4 hover:text-blue-800">
                    お知らせ
                  </a>
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page">{article.title}</li>
              </ol>
            </nav>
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
            <h1 className="mt-4 text-[28px] sm:text-[34px] md:text-[44px] leading-[1.45] text-blue-500 font-bold japanese-text [font-feature-settings:'palt']">{article.title}</h1>
            <p className="mt-4 japanese-text text-[17px] md:text-[21px] leading-[1.8] text-blue-600">{article.sub}</p>
          </header>
        </div>

        <article className="max-w-5xl mx-auto px-6 [overflow-wrap:anywhere]">
          <p className={`mt-12 ${bodyClass}`}>{article.lead}</p>
          {article.sections.map((section) => (
            <section key={section.head} className="mt-14">
              <h2 className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">{section.head}</h2>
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
              <h2 className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">会社概要</h2>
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
              <h2 className="text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text">{article.contactHead}</h2>
              <p className={`mt-6 ${bodyClass}`}>
                {article.contact.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </p>
            </section>
          ) : null}

          <p className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {article.links?.map((link) => (
              <PageLink key={link.href} link={link} />
            ))}
            <a href={NEWS_PATH} className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              お知らせの一覧へ
            </a>
            <a href="/projects/" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              取り組み・実績の一覧へ
            </a>
            <a href={NEWS_ARCHIVE.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              {NEWS_ARCHIVE.label}
            </a>
          </p>
        </article>

        <ContactCta />
        <Footer />
      </main>
    </>
  )
}
