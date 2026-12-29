// 組み立ての最後に、AI に向けたサイトの案内（out/llms.txt）をつくる。
// 題名・説明・会社の事実は、書き出した HTML（<title>・description・構造化データ）から読む。
// ページの文が正本なので、ここに文を書き足さない（見出しと項目の名前だけを持つ）。
// 載せるページは sitemap.xml にあるものだけ。順番も sitemap.xml のまま。
// うまく作れなくても公開は止めない（理由を出して、llms.txt を置かずに終わる）。
import { readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"

const OUT = join(process.cwd(), "out")

// 取り組み・お知らせのほかに、「あわせて読むもの」に回すページ。
const OPTIONAL = new Set(["/zukan/", "/rakugaki/", "/projects/botsu/"])

const decode = (s) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")

const clean = (s) => decode(s).replace(/\s+/g, " ").trim()

// <meta name="…" content="…"> の content。属性の順が入れ替わっても読めるように、タグごとに見る。
function metaContent(html, name) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/g)) {
    if (!tag.includes(`name="${name}"`)) continue
    const m = tag.match(/\bcontent="([^"]*)"/)
    if (m) return clean(m[1])
  }
  return ""
}

function graphOf(html) {
  const nodes = []
  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    const data = JSON.parse(m[1])
    nodes.push(...(data["@graph"] ?? [data]))
  }
  return nodes
}

async function readPage(url, site) {
  const path = url.slice(site.length)
  const html = await readFile(join(OUT, path, "index.html"), "utf8")
  const title = clean(html.match(/<title[^>]*>([^<]*)<\/title>/)?.[1] ?? "")
  const description = metaContent(html, "description")
  if (!title || !description) throw new Error(`題名か説明が無い: ${path}`)
  return { url, path, title, description, html }
}

const link = (label, url, note) => `- [${label.replace(/([\[\]])/g, "\\$1")}](${url})${note ? `: ${note}` : ""}`

// "2019-05" → "2019年5月"
const yearMonth = (s) => {
  const m = /^(\d{4})-(\d{2})/.exec(s ?? "")
  return m ? `${m[1]}年${Number(m[2])}月` : (s ?? "")
}

const addressLine = (a) => (a ? [a.postalCode ? `〒${a.postalCode} ` : "", a.addressRegion, a.addressLocality, a.streetAddress].filter(Boolean).join("") : "")

async function main() {
  const sitemap = await readFile(join(OUT, "sitemap.xml"), "utf8")
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  if (urls.length === 0) throw new Error("sitemap.xml に URL が無い")
  const site = new URL(urls[0]).origin
  const pages = []
  for (const url of urls) pages.push(await readPage(url, site))

  const home = pages.find((p) => p.path === "/")
  if (!home) throw new Error("sitemap.xml にトップが無い")
  const org = graphOf(home.html).find((n) => n["@type"] === "Organization")
  if (!org) throw new Error("トップに会社の構造化データが無い")

  // 題名の終わりの「｜社名」は、一覧では繰り返しになるので外す。
  const escaped = org.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const suffix = new RegExp(`｜${escaped}(合同会社)?(（[^）]*）)?$`)
  const label = (p) => p.title.replace(suffix, "")
  const item = (p) => link(label(p), p.url, p.description)

  const isNews = (p) => p.path.startsWith("/news/")
  const isProject = (p) => /^\/projects\/[^/]+\/$/.test(p.path) && !OPTIONAL.has(p.path)
  const isOptional = (p) => OPTIONAL.has(p.path) || /^\/projects\/[^/]+\/.+/.test(p.path)
  const rest = pages.filter((p) => p !== home && !isNews(p) && !isProject(p) && !isOptional(p))

  const names = [org.legalName, ...(org.alternateName ?? [])].filter(Boolean)
  const person = org.member?.[0]
  const facts = [
    ["商号", org.legalName],
    ["表記・よみ", names.slice(1).join("、")],
    ["設立", yearMonth(org.foundingDate)],
    ["本店", addressLine(org.address)],
    [org.location?.name ?? "拠点", addressLine(org.location?.address)],
    // 代表の行には、よみ・英字と、プロフィールのページの場所を添える。
    [person?.jobTitle ?? "代表", person ? [person.name, person.alternateName ? `（${[].concat(person.alternateName).join("／")}）` : "", person.url ? ` ${person.url}` : ""].join("") : ""],
    ["法人番号", org.identifier?.value],
    ["連絡先", org.email],
    ["公式サイト", org.url],
  ].filter(([, value]) => value)

  const section = (heading, list) => (list.length ? [`## ${heading}`, "", ...list.map(item), ""] : [])
  const lines = [
    `# ${org.name}${org.alternateName?.[0] ? `（${org.alternateName[0]}）` : ""}`,
    "",
    `> ${home.description}`,
    "",
    ...facts.map(([name, value]) => `- ${name}: ${value}`),
    ...(org.sameAs ?? []).map((url) => `- 公式の窓口: ${url}`),
    "",
    ...section("主なページ", [home, ...rest]),
    ...section("取り組み・実績", pages.filter(isProject)),
    ...section("お知らせ", pages.filter(isNews)),
    ...section("Optional", pages.filter(isOptional)),
  ]
  await writeFile(join(OUT, "llms.txt"), lines.join("\n").trimEnd() + "\n", "utf8")
  console.log(`llms.txt: ${pages.length} ページ`)
}

main().catch((error) => {
  // 「::warning::」で始めると、GitHub Actions の実行の要約に注意として出る。
  console.warn(`::warning::llms.txt をつくれませんでした（公開は続けます）: ${error.message}`)
})
