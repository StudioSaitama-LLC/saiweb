// lib/posts/ の記事と日々の記録（1 件 1 ファイルの JSON）の検査と、サイトマップの更新。
//   node scripts/posts.mjs check  形・字数・日付・画像・リンク先・サイトマップを確かめる。誤りがあれば 1 で終わる（`pnpm build` が最初に動かす）
//   node scripts/posts.mjs sync   public/sitemap.xml に記事の URL を足し、/news/ と記事の lastmod をそろえる。何度動かしても同じ結果になる
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = join(fileURLToPath(import.meta.url), "..", "..")
const POSTS_DIR = join(ROOT, "lib", "posts")
const SITEMAP = join(ROOT, "public", "sitemap.xml")
const SITE = "https://studiosaitama.com"

// PRESS RELEASE は配信済みのプレスリリースだけに使う札なので、ここには入れない（lib/news.ts に手で書く）。
const KINDS = ["AI", "WAZAO-IPPON", "MIZUBE QUEST", "EVENT", "EXHIBITION", "WORKS", "COMPANY"]
const MAX = { noteText: 120, xTitle: 24, xSay: 90 }
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

const read = (...path) => readFileSync(join(ROOT, ...path), "utf8")
const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v)
const isText = (v) => typeof v === "string" && v.trim() !== ""
const lengthOf = (s) => [...s].length

// 日本時間の今日（YYYY-MM-DD）
const today = () => new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10)

function isDate(v) {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false
  const d = new Date(`${v}T00:00:00Z`)
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v
}

// ---- 読み込み ----

// { posts: [{ file, name, post }], errors }。post は JSON として読めて、オブジェクトだったものだけ。
function loadPosts() {
  const posts = []
  const errors = []
  for (const file of readdirSync(POSTS_DIR).sort()) {
    if (file.startsWith(".")) continue
    const where = `lib/posts/${file}`
    if (!file.endsWith(".json")) {
      errors.push(`${where}: JSON のファイルだけを置きます`)
      continue
    }
    try {
      const post = JSON.parse(readFileSync(join(POSTS_DIR, file), "utf8"))
      if (isObject(post)) posts.push({ file: where, name: file.slice(0, -".json".length), post })
      else errors.push(`${where}: 中身は { } で囲んだ 1 件にします`)
    } catch (error) {
      errors.push(`${where}: JSON として読めません（${error.message}）`)
    }
  }
  return { posts, errors }
}

// lib/news.ts に手で書いた記事の slug。
const handwrittenSlugs = () => [...read("lib", "news.ts").matchAll(/^\s*"?slug"?:\s*"([^"]+)"/gm)].map((m) => m[1])

// lib/projects.ts のうち、個別のページを持つ（detail のある）取り組みの slug。
function projectSlugs() {
  const list = read("lib", "projects.ts").split(/^export const PROJECTS\b.*$/m)[1]?.split(/^\]/m)[0] ?? ""
  return list
    .split(/^ {2}\{$/m)
    .filter((block) => /^ {4}"?detail"?:/m.test(block))
    .map((block) => block.match(/^ {4}"?slug"?:\s*"([^"]+)"/m)?.[1])
    .filter(Boolean)
}

// サイトの中の道筋。app/ の固定のページ（/company/ など）と、slug のあるページ、フィード。
function sitePaths(articleSlugs) {
  const paths = new Set()
  const walk = (dir, path) => {
    for (const entry of readdirSync(join(ROOT, "app", dir), { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!entry.name.startsWith("[")) walk(join(dir, entry.name), `${path}${entry.name}/`)
      } else if (entry.name === "page.tsx") paths.add(path)
      else if (entry.name === "route.ts") paths.add(path.slice(0, -1))
    }
  }
  walk("", "/")
  for (const slug of projectSlugs()) paths.add(`/projects/${slug}/`)
  for (const slug of articleSlugs) paths.add(`/news/${slug}/`)
  return paths
}

// public/ の中にあるファイルか。大文字と小文字の違いも見る（手元の Mac では同じ物になるが、公開先では別の物になる）。
function inPublic(path) {
  const parts = path.split("/").slice(1)
  if (parts.some((part) => part === "" || part === "." || part === "..")) return false
  let dir = join(ROOT, "public")
  for (const [index, part] of parts.entries()) {
    const entry = readdirSync(dir, { withFileTypes: true }).find((e) => e.name === part)
    if (!entry) return false
    if (index === parts.length - 1) return entry.isFile()
    if (!entry.isDirectory()) return false
    dir = join(dir, part)
  }
  return false
}

// ---- 1 件の検査 ----

const FIELDS = {
  article: { required: ["type", "slug", "date", "kind", "title", "sub", "lead", "sections"], optional: ["updated", "event", "links", "image", "x"] },
  note: { required: ["type", "slug", "date", "kind", "text"], optional: ["href", "x"] },
}
const BLOCKS = {
  p: { required: ["type", "text"] },
  quote: { required: ["type", "text"] },
  ul: { required: ["type", "items"] },
  ol: { required: ["type", "items"] },
  dl: { required: ["type", "caption", "rows"] },
  photos: { required: ["type", "photos"], optional: ["columns", "shape"] },
}

// 誤りを error(どこ, 何が) で伝える。画像は寸法を後で確かめるため images に集める。
function checkPost(post, { error, images, site }) {
  const fields = (value, where, { required, optional = [] }) => {
    if (!isObject(value)) {
      error(where, "{ } の形にします")
      return false
    }
    for (const key of required) if (!(key in value)) error(where, `${key} がありません`)
    for (const key of Object.keys(value)) if (!required.includes(key) && !optional.includes(key)) error(where, `${key} は決まりに無い項目です`)
    return true
  }
  const text = (value, where, max) => {
    if (value === undefined) return // 無いことは fields が伝える
    if (!isText(value)) error(where, "空でない文字にします")
    else if (max && lengthOf(value) > max) error(where, `${max} 字までです（いま ${lengthOf(value)} 字）`)
  }
  const list = (value, where, each) => {
    if (value === undefined) return
    if (!Array.isArray(value) || value.length === 0) error(where, "1 つ以上の並び [ ] にします")
    else value.forEach((item, index) => each(item, `${where}[${index}]`))
  }
  const date = (value, where) => {
    if (value === undefined) return
    if (!isDate(value)) error(where, `YYYY-MM-DD の、実在する日付にします（いま ${JSON.stringify(value)}）`)
    else if (value > today()) error(where, `未来の日付です（${value}。日本時間の今日は ${today()}）`)
  }
  const href = (value, where) => {
    if (value === undefined) return
    if (!isText(value)) return error(where, "空でない文字にします")
    const problem = linkProblem(value, site)
    if (problem) error(where, `${problem}: ${value}`)
  }
  const image = (value, where, optional) => {
    if (!fields(value, where, { required: ["src", "alt", "width", "height"], optional })) return
    text(value.alt, `${where}.alt`)
    if ("caption" in value) text(value.caption, `${where}.caption`)
    if ("wide" in value && typeof value.wide !== "boolean") error(`${where}.wide`, "true か false にします")
    if (value.src === undefined) return
    if (typeof value.src !== "string" || !value.src.startsWith("/images/")) error(`${where}.src`, "/images/ から始めます")
    else if (!inPublic(value.src)) error(`${where}.src`, `画像がありません: public${value.src}`)
    else images.push({ where, src: value.src, width: value.width, height: value.height })
  }

  if (!Object.hasOwn(FIELDS, post.type)) return error("type", "article か note にします")
  fields(post, "", FIELDS[post.type])
  date(post.date, "date")
  if (post.kind !== undefined && !KINDS.includes(post.kind)) error("kind", `${KINDS.join("・")} のどれかにします（いま ${JSON.stringify(post.kind)}）`)
  if ("x" in post && fields(post.x, "x", { required: ["title", "say"] })) {
    text(post.x.title, "x.title", MAX.xTitle)
    text(post.x.say, "x.say", MAX.xSay)
  }

  if (post.type === "note") {
    text(post.text, "text", MAX.noteText)
    href(post.href, "href")
    return
  }

  for (const key of ["title", "sub", "lead", "event"]) text(post[key], key)
  date(post.updated, "updated")
  if (isDate(post.date) && isDate(post.updated) && post.updated < post.date) error("updated", "date より前の日付です")
  if ("image" in post) image(post.image, "image")
  list(post.links, "links", (link, where) => {
    if (!fields(link, where, { required: ["label", "href"] })) return
    text(link.label, `${where}.label`)
    href(link.href, `${where}.href`)
  })
  list(post.sections, "sections", (section, where) => {
    if (!fields(section, where, { required: ["head", "blocks"] })) return
    text(section.head, `${where}.head`)
    list(section.blocks, `${where}.blocks`, (block, at) => {
      if (!isObject(block) || !Object.hasOwn(BLOCKS, block.type)) return error(at, `type は ${Object.keys(BLOCKS).join("・")} のどれかにします`)
      fields(block, at, BLOCKS[block.type])
      if ("text" in block) text(block.text, `${at}.text`)
      if ("caption" in block) text(block.caption, `${at}.caption`)
      list(block.items, `${at}.items`, (item, i) => text(item ?? null, i))
      list(block.rows, `${at}.rows`, (row, i) => {
        if (!Array.isArray(row) || row.length !== 2 || !row.every(isText)) error(i, '["項目", "中身"] の 2 つ組にします')
      })
      list(block.photos, `${at}.photos`, (photo, i) => image(photo, i, ["caption", "wide"]))
      if ("columns" in block && ![2, 3].includes(block.columns)) error(`${at}.columns`, "2 か 3 にします")
      if ("shape" in block && !["tall", "phone"].includes(block.shape)) error(`${at}.shape`, "tall か phone にします")
    })
  })
}

// リンク先の誤り。無ければ空。外のページは、開けるかどうかまでは見ない。
function linkProblem(href, { paths, noteSlugs }) {
  if (!href.startsWith("/") || href.startsWith("//")) {
    const url = URL.canParse(href) ? new URL(href) : null
    if (url?.protocol !== "https:") return "リンク先は、サイトの中なら / から、外なら https:// から書きます"
    return url.origin === SITE ? "サイトの中のページは / から書きます" : ""
  }
  const [, path, hash] = href.match(/^([^?#]*)(?:\?[^#]*)?(?:#(.*))?$/)
  if (!paths.has(path) && !inPublic(path)) return paths.has(`${path}/`) ? "リンク先の終わりに / を付けます" : "リンク先のページがありません"
  if (path === "/news/" && hash && !noteSlugs.includes(hash)) return "リンク先の日々の記録がありません"
  return ""
}

async function checkImageSizes(images) {
  if (images.length === 0) return []
  const { default: sharp } = await import("sharp")
  const errors = []
  for (const { where, src, width, height } of images) {
    try {
      const meta = await sharp(join(ROOT, "public", src)).metadata()
      // 横倒しで保存された写真は、向きの情報に合わせて縦横を入れ替える（画面で見える形）。
      const [w, h] = (meta.orientation ?? 1) >= 5 ? [meta.height, meta.width] : [meta.width, meta.height]
      if (w !== width || h !== height) errors.push(`${where}: 寸法が実物と違います（書いてある値 ${width}×${height}、実物 ${w}×${h}）`)
    } catch (error) {
      errors.push(`${where}: 画像として読めません（${error.message}）`)
    }
  }
  return errors
}

// ---- サイトマップ ----

const NEWS_URL = `${SITE}/news/`
const urlOf = (slug) => `${NEWS_URL}${slug}/`
const blockOf = (url, lastmod) => `  <url>\n    <loc>${url}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>\n`

// サイトマップの 1 件ずつ。raw は元の文字のまま。
const sitemapEntries = (xml) =>
  [...xml.matchAll(/[ \t]*<url>[\s\S]*?<\/url>\n?/g)].map(([raw]) => ({
    raw,
    url: raw.match(/<loc>\s*([^<\s]+)\s*<\/loc>/)?.[1] ?? "",
    lastmod: raw.match(/<lastmod>\s*([^<\s]+)\s*<\/lastmod>/)?.[1] ?? "",
  }))

// 記事のページの更新日。過去のできごとの記事（event）は date ができごとの日なので使わず、updated が無ければ空を返す。
const lastmodOf = (post) => post.updated ?? (post.event ? "" : post.date)
const latestOf = (posts) => posts.map(({ post }) => lastmodOf(post) || post.date).sort().at(-1) ?? ""

function checkSitemap(posts, handwritten) {
  const errors = []
  const error = (message) => errors.push(`public/sitemap.xml: ${message}（node scripts/posts.mjs sync でそろいます）`)
  const entries = sitemapEntries(readFileSync(SITEMAP, "utf8"))
  const byUrl = new Map(entries.map((e) => [e.url, e]))
  for (const { url } of entries.filter((e, index) => entries.findIndex((other) => other.url === e.url) !== index)) errors.push(`public/sitemap.xml: 同じ URL が 2 つあります: ${url}`)

  const articles = posts.filter(({ post }) => post.type === "article")
  const news = byUrl.get(NEWS_URL)
  if (!news) error("/news/ がありません")
  else if (news.lastmod < latestOf(posts)) error(`/news/ の lastmod（${news.lastmod}）が、いちばん新しい記事や記録（${latestOf(posts)}）より前です`)
  for (const { post } of articles) {
    const entry = byUrl.get(urlOf(post.slug))
    const want = lastmodOf(post)
    if (!entry) error(`/news/${post.slug}/ がありません`)
    else if (want && entry.lastmod !== want) error(`/news/${post.slug}/ の lastmod（${entry.lastmod}）が、記事の日付（${want}）と違います`)
  }
  for (const slug of handwritten) if (!byUrl.has(urlOf(slug))) error(`/news/${slug}/ がありません`)
  const known = new Set([NEWS_URL, ...handwritten.map(urlOf), ...articles.map(({ post }) => urlOf(post.slug))])
  for (const { url } of entries) if (url.startsWith(NEWS_URL) && !known.has(url)) error(`記事の無い URL があります: ${url}`)
  return errors
}

// 変える所だけを書き換える。ほかの行と並びは触らない。新しい記事は /news/ のすぐ下に、新しい順で入れる。
function sync() {
  const { posts, errors } = loadPosts()
  for (const { file, name, post } of posts) {
    if (post.slug !== name || !SLUG.test(name) || !isDate(post.date) || (post.updated !== undefined && !isDate(post.updated))) errors.push(`${file}: slug か日付に誤りがあります`)
  }
  if (errors.length > 0) return fail(errors)

  const before = readFileSync(SITEMAP, "utf8")
  let xml = before
  const handwritten = handwrittenSlugs()
  const articles = posts.filter(({ post }) => post.type === "article").sort((a, b) => a.post.date.localeCompare(b.post.date) || b.name.localeCompare(a.name))
  const find = (url) => sitemapEntries(xml).find((e) => e.url === url)
  const setLastmod = (entry, date) => {
    const raw = entry.lastmod ? entry.raw.replace(/(<lastmod>)[^<]*(<\/lastmod>)/, `$1${date}$2`) : blockOf(entry.url, date)
    xml = xml.replace(entry.raw, () => raw)
  }

  // なくなった記事の URL を外す（残すと、組み立ての最後に作る llms.txt が作れない）。
  const known = new Set([NEWS_URL, ...handwritten.map(urlOf), ...articles.map(({ post }) => urlOf(post.slug))])
  for (const entry of sitemapEntries(xml)) if (entry.url.startsWith(NEWS_URL) && !known.has(entry.url)) xml = xml.replace(entry.raw, "")

  const latest = latestOf(posts) || today()
  const news = find(NEWS_URL)
  if (!news) xml = xml.replace("</urlset>", () => `${blockOf(NEWS_URL, latest)}</urlset>`)
  else if (posts.length > 0 && news.lastmod < latest) setLastmod(news, latest)

  for (const { post } of articles) {
    const entry = find(urlOf(post.slug))
    const want = lastmodOf(post)
    // 日付の順に /news/ のすぐ下へ入れていくので、最後に入れたいちばん新しい記事が先頭になる。
    if (!entry) {
      // 更新日の分からない記事（event だけがある）を足した日は、/news/ も今日にする。
      if (!want && find(NEWS_URL).lastmod < today()) setLastmod(find(NEWS_URL), today())
      const { raw } = find(NEWS_URL)
      xml = xml.replace(raw, () => `${raw}${blockOf(urlOf(post.slug), want || today())}`)
    } else if (want && entry.lastmod !== want) setLastmod(entry, want)
  }

  if (xml === before) return console.log("sitemap.xml: 変わりありません")
  writeFileSync(SITEMAP, xml, "utf8")
  const old = new Map(sitemapEntries(before).map((e) => [e.url, e.lastmod]))
  const now = new Map(sitemapEntries(xml).map((e) => [e.url, e.lastmod]))
  for (const [url, lastmod] of now) if (old.get(url) !== lastmod) console.log(`sitemap.xml: ${old.has(url) ? "日付を直しました" : "足しました"} ${url} ${lastmod}`)
  for (const url of old.keys()) if (!now.has(url)) console.log(`sitemap.xml: 外しました ${url}`)
}

// ---- 検査 ----

async function check() {
  const { posts, errors } = loadPosts()
  const handwritten = handwrittenSlugs()
  const ofType = (type) => posts.filter(({ post }) => post.type === type).map(({ name }) => name)
  const site = { paths: sitePaths([...handwritten, ...ofType("article")]), noteSlugs: ofType("note") }
  const images = []
  const seen = new Map()
  for (const { file, name, post } of posts) {
    const error = (where, message) => errors.push(`${file}: ${where ? `${where}: ` : ""}${message}`)
    if (!SLUG.test(name)) error("", "ファイル名（slug）は、英小文字・数字・ハイフンだけにします")
    if (isText(post.slug)) {
      if (post.slug !== name) error("slug", `ファイル名と同じにします（いま ${post.slug}）`)
      if (handwritten.includes(post.slug)) error("slug", `lib/news.ts の記事と重なっています: ${post.slug}`)
      if (seen.has(post.slug)) error("slug", `${seen.get(post.slug)} と重なっています: ${post.slug}`)
      else seen.set(post.slug, file)
    } else if ("slug" in post) error("slug", "空でない文字にします")
    const own = []
    checkPost(post, { error, images: own, site })
    images.push(...own.map((image) => ({ ...image, where: `${file}: ${image.where}` })))
  }
  errors.push(...(await checkImageSizes(images)))
  // 形に誤りがある間は、サイトマップとは比べない（誤りが二重に出る）。
  if (errors.length === 0) errors.push(...checkSitemap(posts, handwritten))
  if (errors.length > 0) return fail(errors)
  console.log(`posts: 記事 ${ofType("article").length} 件・日々の記録 ${ofType("note").length} 件、誤りはありません`)
}

function fail(errors) {
  for (const message of errors) console.error(message)
  console.error(`posts: 誤りが ${errors.length} 件あります`)
  process.exitCode = 1
}

const command = process.argv[2]
if (command === "check") await check()
else if (command === "sync") sync()
else {
  console.error("使い方: node scripts/posts.mjs check|sync")
  process.exitCode = 2
}
