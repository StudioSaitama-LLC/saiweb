import type { Metadata } from "next"
import { COMPANY, OFFICIAL_PROFILES, SERVICES, SITE_URL } from "./site"

export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`
const LOGO_ID = `${SITE_URL}/#logo`

// 検索結果と AI の答えに出る題名と説明。社名の表記（カタカナ・英字）と「埼玉」「AI」を先頭寄りに置く。
// さいたま事務所は拠点の 1 つなので「埼玉の会社」「本社さいたま」とは書かず、さいたま事務所を拠点に活動していると書く。
export const HOME_TITLE = `${COMPANY.name}（${COMPANY.nameEn}）｜埼玉を拠点に、AI×クリエイティブでスモールチームの突破口をつくる`
export const SITE_DESCRIPTION = `${COMPANY.name}（${COMPANY.nameEn}／${COMPANY.nameReading}）は、埼玉県さいたま市の${COMPANY.office.label}を拠点に活動するクリエイティブ＆テクノロジーカンパニーです。AI活用設計・AIエージェント設計、事業構想、ブランド戦略設計、コミュニティ運営まで、領域を跨いでスモールチームをサポートします。`

export const OG_IMAGE = { url: "/og-image.png", width: 1200, height: 630, alt: `${COMPANY.name}（${COMPANY.nameEn}）` }

// ページごとの題名・説明・canonical・OGP をまとめて返す（Next は openGraph を親から足し合わせないので毎回すべて渡す）。
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: COMPANY.name,
      type: "website",
      locale: "ja_JP",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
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
    knowsAbout: [...SERVICES.flatMap((s) => s.items), "AIによる業務刷新（AIX）"],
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

export function breadcrumbNode({ path, name }: { path: string; name: string }) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${path}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: COMPANY.name, item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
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
