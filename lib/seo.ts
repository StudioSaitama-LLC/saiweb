import type { Metadata } from "next"
import { COMPANY, OFFICIAL_PROFILES, SERVICES, SITE_URL } from "./site"
import { projectHref, type Project } from "./projects"
import type { NewsArticle } from "./news"

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
const LOGO_ID = `${SITE_URL}/#logo`

// 検索結果と AI の答えに出る題名と説明。社名の表記（カタカナ・英字）と「埼玉」「AI」を先頭寄りに置く。
// 題名は、それだけ読んで何の会社かが分かる言い方にする。考え方（トップの最初の文と同じ）は説明に入れる。
// さいたま事務所は拠点の 1 つなので「埼玉の会社」「本社さいたま」とは書かず、さいたま事務所を拠点に活動していると書く。
export const HOME_TITLE = `${COMPANY.name}（${COMPANY.nameEn}）｜埼玉を拠点に、事業・ブランド・AIの仕組みをつくる会社`
export const SITE_DESCRIPTION = `${COMPANY.name}（${COMPANY.nameEn}／${COMPANY.nameReading}）は、埼玉県さいたま市の${COMPANY.office.label}を拠点に活動する会社です。これまでの「仕事」はAIに任せ、気のいい仲間と喋るところから仕事をつくります。AI導入設計・AIエージェント設計、事業構想、ブランド戦略設計、コミュニティ運営まで、取引先と一緒に進めています。`

export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: `${COMPANY.name}（${COMPANY.nameEn}）` }

// 記事と日々の記録のフィード。どのページの head からも案内する。
export const FEEDS = { title: `${COMPANY.name}のお知らせ`, rss: "/feed.xml", json: "/feed.json" }
const FEED_TYPES = {
  "application/rss+xml": [{ url: FEEDS.rss, title: FEEDS.title }],
  "application/feed+json": [{ url: FEEDS.json, title: FEEDS.title }],
}

type ShareImage = { url: string; width?: number; height?: number; alt: string }

// ページごとの題名・説明・canonical・OGP をまとめて返す（Next は openGraph を親から足し合わせないので毎回すべて渡す）。
// image を渡すと、共有の画像をそのページの写真にする（取り組みの個別のページ）。
// article を渡すと、共有の種類を記事にする（お知らせのページ。公開日が決まっていれば publishedTime も書く）。
export function pageMetadata({ title, description, path, image = OG_IMAGE, article }: { title: string; description: string; path: string; image?: ShareImage; article?: { publishedTime?: string } }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, types: FEED_TYPES },
    openGraph: {
      title,
      description,
      url: path,
      siteName: COMPANY.name,
      locale: "ja_JP",
      images: [image],
      ...(article ? { type: "article" as const, ...(article.publishedTime ? { publishedTime: article.publishedTime } : {}) } : { type: "website" as const }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  }
}

export function organizationNode() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: COMPANY.name,
    legalName: COMPANY.legalName,
    alternateName: [COMPANY.nameEn, COMPANY.legalNameEn, "STUDIO SAITAMA", COMPANY.nameReading, "studiosaitama"],
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      "@id": LOGO_ID,
      url: `${SITE_URL}/logo.png`,
      contentUrl: `${SITE_URL}/logo.png`,
      width: 512,
      height: 512,
      caption: COMPANY.name,
    },
    image: { "@id": LOGO_ID },
    description: SITE_DESCRIPTION,
    email: COMPANY.email,
    foundingDate: COMPANY.foundingDate,
    // address は会社の所在地＝登記上の本店。区まで書く（番地は書かない）。
    address: {
      "@type": "PostalAddress",
      addressRegion: COMPANY.headOffice.region,
      addressLocality: COMPANY.headOffice.locality,
      addressCountry: "JP",
    },
    // さいたま事務所は「拠点」なので address（本店と読まれる）には入れず、location の Place で示す。
    location: {
      "@type": "Place",
      name: COMPANY.office.label,
      address: {
        "@type": "PostalAddress",
        postalCode: COMPANY.office.postalCode,
        addressRegion: COMPANY.office.region,
        addressLocality: COMPANY.office.locality,
        streetAddress: COMPANY.office.street,
        addressCountry: "JP",
      },
    },
    // 法人番号。ISO 6523 の発行機関コード 0188 は国税庁の法人番号（国税庁 法人番号公表サイトの説明による）。
    identifier: { "@type": "PropertyValue", propertyID: "法人番号", value: COMPANY.corporateNumber },
    iso6523Code: `0188:${COMPANY.corporateNumber}`,
    member: [
      {
        "@type": "Person",
        name: COMPANY.representative.name,
        alternateName: COMPANY.representative.nameEn,
        jobTitle: COMPANY.representative.title,
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "お問い合わせ",
      email: COMPANY.email,
      url: `${SITE_URL}/#contact`,
      availableLanguage: ["ja"],
    },
    knowsAbout: [...SERVICES.flatMap((s) => s.items), "スモールチームのAI導入"],
    sameAs: OFFICIAL_PROFILES.map((p) => p.url),
  }
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: COMPANY.name,
    alternateName: [COMPANY.nameEn, "STUDIO SAITAMA", COMPANY.domain],
    inLanguage: "ja",
    publisher: { "@id": ORG_ID },
  }
}

export function webPageNode({ path, name, description, type = "WebPage" }: { path: string; name: string; description: string; type?: string }) {
  return {
    "@type": type,
    "@id": `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    description,
    inLanguage: "ja",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  }
}

// parents は、トップとこのページの間にあるページ（例: 個別の取り組みなら、取り組みの一覧）。
export function breadcrumbNode({ path, name, parents = [] }: { path: string; name: string; parents?: { path: string; name: string }[] }) {
  const trail = [{ path: "/", name: COMPANY.name }, ...parents, { path, name }]
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${path}#breadcrumb`,
    itemListElement: trail.map((page, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: page.name,
      item: `${SITE_URL}${page.path}`,
    })),
  }
}

export const PROJECTS_PATH = "/projects/"
export const PROJECT_LIST_ID = `${SITE_URL}${PROJECTS_PATH}#list`

// 取り組み 1 件の @id。個別のページがあればそのページ、無ければ一覧の中の行を指す。
export function projectId(p: Project) {
  return p.detail ? `${SITE_URL}/projects/${p.slug}/#project` : `${SITE_URL}${PROJECTS_PATH}#${p.slug}`
}

// 取り組み 1 件。会社の項目は作り直さず @id で指す（自分たちから始めた取り組みは creator、相手のある仕事は contributor）。
// 相手の組織は mentions に書く。sameAs（＝同じ物）に相手のサイトを入れると、取り組みと相手の会社が同じ物だと読まれる。
// sameAs に入れるのは、その取り組み自身の公式サイトだけ（自社の事業）。
export function projectNode(p: Project) {
  // url が相手の組織ではなく、つくった物のサイトのとき（orgUrl があるとき）は、組織とサイトを分けて書く。
  const link = !p.url
    ? {}
    : p.official
      ? { sameAs: [p.url] }
      : {
          ...(p.org ? { mentions: { "@type": "Organization", name: p.org, url: p.orgUrl ?? p.url } } : {}),
          ...(!p.org || p.orgUrl ? { subjectOf: { "@type": "WebPage", url: p.url } } : {}),
        }
  return {
    "@type": "CreativeWork",
    "@id": projectId(p),
    name: p.name,
    ...(p.detail ? { headline: p.detail.title } : {}),
    description: p.detail?.lede ?? p.summary,
    url: `${SITE_URL}${projectHref(p)}`,
    inLanguage: "ja",
    // ISO 8601 の期間。続いているものは終わりを開けておく（例 "2020/.."）。
    temporalCoverage: p.start === p.end ? String(p.start) : `${p.start}/${p.end ?? ".."}`,
    keywords: p.tags,
    [p.own ? "creator" : "contributor"]: { "@id": ORG_ID },
    ...(p.detail?.image ? { image: `${SITE_URL}${p.detail.image.src}` } : {}),
    ...(p.detail?.place ? { spatialCoverage: { "@type": "Place", name: p.detail.place } } : {}),
    ...(p.detail ? { mainEntityOfPage: { "@id": `${SITE_URL}/projects/${p.slug}/#webpage` } } : {}),
    ...link,
    ...(p.press ? { subjectOf: p.press.map((item) => ({ "@type": "WebPage", name: item.label, url: item.url, datePublished: item.date })) } : {}),
  }
}

// 取り組みの一覧（新しい順）。一覧のページに置く。
export function projectListNode(projects: Project[]) {
  return {
    "@type": "ItemList",
    "@id": PROJECT_LIST_ID,
    name: `${COMPANY.name}の取り組み・実績`,
    numberOfItems: projects.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: projects.map((p, index) => ({ "@type": "ListItem", position: index + 1, item: projectNode(p) })),
  }
}

export const NEWS_PATH = "/news/"
export const NEWS_LIST_ID = `${SITE_URL}${NEWS_PATH}#list`

// お知らせの一覧（新しい順）。サイトの中にページを持つ記事だけを並べる。
export function newsListNode(articles: NewsArticle[]) {
  return {
    "@type": "ItemList",
    "@id": NEWS_LIST_ID,
    name: `${COMPANY.name}のお知らせ`,
    numberOfItems: articles.length,
    itemListOrder: "https://schema.org/ItemListOrderDescending",
    itemListElement: articles.map((a, index) => ({ "@type": "ListItem", position: index + 1, item: newsArticleNode(a) })),
  }
}

// お知らせ 1 件（サイトの中にページを持つもの）。発行者は会社の項目を @id で指す。公開日が決まるまでは日付を書かない。
// event のある記事の date はできごとの日なので、公開日にも更新日にも使わない（更新日は updated があるときだけ書く）。
export function newsArticleNode(a: NewsArticle) {
  const path = `/news/${a.slug}/`
  return {
    "@type": "NewsArticle",
    "@id": `${SITE_URL}${path}#article`,
    headline: a.title,
    alternativeHeadline: a.sub,
    description: a.sub,
    url: `${SITE_URL}${path}`,
    inLanguage: "ja",
    ...(a.date && !a.event ? { datePublished: a.date, dateModified: a.updated ?? a.date } : a.updated ? { dateModified: a.updated } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    image: `${SITE_URL}${a.image?.src ?? OG_IMAGE.url}`,
    mainEntityOfPage: { "@id": `${SITE_URL}${path}#webpage` },
  }
}

export function faqNode({ path, items }: { path: string; items: readonly { q: string; a: string }[] }) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
}

// <script type="application/ld+json"> に入れる文字列。「<」を逃がして </script> で切れないようにする。
export function jsonLdString(nodes: object[]) {
  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c")
}
