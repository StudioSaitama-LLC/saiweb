// lib/posts/ の記事と日々の記録（1 件 1 ファイルの JSON）の検査と、サイトマップの更新。
//   node scripts/posts.mjs check  形・字数・日付・画像・リンク先・サイトマップを確かめる。誤りがあれば 1 で終わる（`pnpm build` が最初に動かす）
//   node scripts/posts.mjs sync   public/sitemap.xml に記事の URL を足し、/news/ と記事の lastmod をそろえる。何度動かしても同じ結果になる
import { spawnSync } from "node:child_process"
import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"

const ROOT = join(fileURLToPath(import.meta.url), "..", "..")
const POSTS_DIR = join(ROOT, "lib", "posts")
const SITEMAP = join(ROOT, "public", "sitemap.xml")
const SITE = "https://studiosaitama.com"
const SITE_HOST = new URL(SITE).hostname

// PRESS RELEASE は配信済みのプレスリリースだけに使う札なので、ここには入れない（lib/news.ts に手で書く）。
const KINDS = ["AI", "WAZAO-IPPON", "MIZUBE QUEST", "EVENT", "EXHIBITION", "WORKS", "COMPANY"]
// 長さの上限（字）
const MAX = {
  noteText: 120, xTitle: 24, xSay: 90,
  title: 60, sub: 60, lead: 240, event: 40, head: 40, linkLabel: 50,
  paragraph: 500, item: 200, dlCaption: 60, dlName: 40, dlValue: 300, photoCaption: 80, alt: 160,
}
// 並びの数の上限
const MAX_COUNT = { sections: 12, blocks: 20, items: 30, rows: 30, photos: 12, links: 8 }
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/

const read = (...path) => readFileSync(join(ROOT, ...path), "utf8")
const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v)
const isText = (v) => typeof v === "string" && v.trim() !== ""
const lengthOf = (s) => [...s].length

// 画面に出ないか、フィードを壊すか、文の向きを変える文字。字の形を選ぶ印（異体字・絵文字の後ろに付く物）だけは通す。
const BAD_CHAR = /[\u0000-\u001f\u007f-\u009f\u2028\u2029]|(?![\ufe00-\ufe0f\u{e0100}-\u{e01ef}])\p{Default_Ignorable_Code_Point}|\p{Noncharacter_Code_Point}|\p{Cs}/u
function badChar(s) {
  const char = s.match(BAD_CHAR)?.[0]
  return char === undefined ? "" : `使えない文字（制御文字・見えない文字など）があります: U+${char.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`
}

// HTML のタグ・文字参照（&amp; など）や Markdown の記号。書いた記号がそのまま画面に出る。
const MARKUP = [/<[a-z/!]/i, /&(#\d+|#x[\da-f]+|[a-z][a-z\d]*);/i, /\*\*/, /\]\(/, /`/, /^\s*(#+|>|[-*])\s/]
function markup(s) {
  const found = MARKUP.map((pattern) => s.match(pattern)?.[0]).find(Boolean)
  return found ? `HTML や Markdown の記号は使えません: ${found}` : ""
}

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
    if (file === ".gitkeep") continue
    const where = `lib/posts/${file}`
    if (file.startsWith(".") || !file.endsWith(".json")) {
      errors.push(`${where}: 「.」で始まらない JSON のファイルだけを置きます`)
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

// lib/projects.ts の取り組み。{ slug, detail }。detail は、個別のページを持つかどうか。
function projects() {
  const list = read("lib", "projects.ts").split(/^export const PROJECTS\b.*$/m)[1]?.split(/^\]/m)[0] ?? ""
  return list
    .split(/^ {2}\{$/m)
    .map((block) => ({ slug: block.match(/^ {4}"?slug"?:\s*"([^"]+)"/m)?.[1], detail: /^ {4}"?detail"?:/m.test(block) }))
    .filter(({ slug }) => slug)
}

// サイトの中のページの道筋 → そのページの中で、「#」の先に書ける id かを見る関数。
// app/ の固定のページ（/company/ など）と、slug のあるページ。フィードは読み物ではないので入れない。
function sitePaths(articleSlugs, noteSlugs) {
  const paths = new Map()
  const none = () => false
  const walk = (dir, path) => {
    for (const entry of readdirSync(join(ROOT, "app", dir), { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!entry.name.startsWith("[")) walk(join(dir, entry.name), `${path}${entry.name}/`)
      } else if (entry.name === "page.tsx") paths.set(path, (id) => read("app", dir, "page.tsx").includes(` id="${id}"`))
    }
  }
  walk("", "/")
  const all = projects()
  for (const { slug, detail } of all) if (detail) paths.set(`/projects/${slug}/`, none)
  for (const slug of articleSlugs) paths.set(`/news/${slug}/`, none)
  // public/ に HTML をそのまま置いたページ。転送するだけのページ（/aix/ など）は、サイトマップに無いので入れない。
  for (const { url } of sitemapEntries(readFileSync(SITEMAP, "utf8"))) {
    const path = url.slice(SITE.length)
    if (/^(\/[a-z0-9-]+)+\/$/.test(path) && inPublic(`${path}index.html`)) paths.set(path, (id) => read("public", path, "index.html").includes(` id="${id}"`))
  }
  // この 2 つは、データの slug を id にして並べている（/projects/ は components/project-list.tsx）。
  paths.set("/projects/", (id) => all.some(({ slug }) => slug === id))
  paths.set("/news/", (id) => noteSlugs.includes(id))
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
  article: { required: ["type", "slug", "date", "kind", "title", "sub", "lead", "sections"], optional: ["updated", "event", "links", "image", "share", "x"] },
  note: { required: ["type", "slug", "date", "kind", "text"], optional: ["href", "x"] },
}
const BLOCKS = {
  p: { required: ["type", "text"] },
  quote: { required: ["type", "text"] },
  ul: { required: ["type", "items"] },
  ol: { required: ["type", "items"] },
  dl: { required: ["type", "caption", "rows"] },
  photos: { required: ["type", "photos"], optional: ["columns", "shape"] },
  links: { required: ["type", "links"] },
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
    else {
      for (const problem of [badChar(value), markup(value)]) if (problem) error(where, problem)
      if (lengthOf(value) > max) error(where, `${max} 字までです（いま ${lengthOf(value)} 字）`)
    }
  }
  const list = (value, where, max, each) => {
    if (value === undefined) return
    if (!Array.isArray(value) || value.length === 0) error(where, "1 つ以上の並び [ ] にします")
    else {
      if (value.length > max) error(where, `${max} 件までです（いま ${value.length} 件）`)
      value.forEach((item, index) => each(item, `${where}[${index}]`))
    }
  }
  const date = (value, where) => {
    if (value === undefined) return
    if (!isDate(value)) error(where, `YYYY-MM-DD の、実在する日付にします（いま ${JSON.stringify(value)}）`)
    else if (value > today()) error(where, `未来の日付です（${value}。日本時間の今日は ${today()}）`)
  }
  const href = (value, where) => {
    if (value === undefined) return
    if (!isText(value)) return error(where, "空でない文字にします")
    const problem = badChar(value) || linkProblem(value, site)
    if (problem) error(where, `${problem}: ${JSON.stringify(value)}`)
  }
  const links = (value, where) =>
    list(value, where, MAX_COUNT.links, (link, at) => {
      if (!fields(link, at, { required: ["label", "href"] })) return
      text(link.label, `${at}.label`, MAX.linkLabel)
      href(link.href, `${at}.href`)
    })
  const image = (value, where, optional) => {
    if (!fields(value, where, { required: ["src", "alt", "width", "height"], optional })) return
    text(value.alt, `${where}.alt`, MAX.alt)
    if ("caption" in value) text(value.caption, `${where}.caption`, MAX.photoCaption)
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

  for (const key of ["title", "sub", "lead", "event"]) text(post[key], key, MAX[key])
  date(post.updated, "updated")
  if (isDate(post.date) && isDate(post.updated) && post.updated < post.date) error("updated", "date より前の日付です")
  if ("image" in post) image(post.image, "image")
  // リンクを共有した時の画像は横長で出るので、縦長の写真は使えない。
  if ("share" in post && !(post.share === true && isObject(post.image) && post.image.width > post.image.height)) error("share", "true だけを書けます。横長の image が要ります")
  links(post.links, "links")
  list(post.sections, "sections", MAX_COUNT.sections, (section, where) => {
    if (!fields(section, where, { required: ["head", "blocks"] })) return
    text(section.head, `${where}.head`, MAX.head)
    list(section.blocks, `${where}.blocks`, MAX_COUNT.blocks, (block, at) => {
      if (!isObject(block) || !Object.hasOwn(BLOCKS, block.type)) return error(at, `type は ${Object.keys(BLOCKS).join("・")} のどれかにします`)
      fields(block, at, BLOCKS[block.type])
      if ("text" in block) text(block.text, `${at}.text`, MAX.paragraph)
      if ("caption" in block) text(block.caption, `${at}.caption`, MAX.dlCaption)
      list(block.items, `${at}.items`, MAX_COUNT.items, (item, i) => text(item ?? null, i, MAX.item))
      list(block.rows, `${at}.rows`, MAX_COUNT.rows, (row, i) => {
        if (!Array.isArray(row) || row.length !== 2 || !row.every(isText)) return error(i, '["項目", "中身"] の 2 つ組にします')
        text(row[0], `${i}[0]`, MAX.dlName)
        text(row[1], `${i}[1]`, MAX.dlValue)
      })
      links(block.links, `${at}.links`)
      list(block.photos, `${at}.photos`, MAX_COUNT.photos, (photo, i) => image(photo, i, ["caption", "wide"]))
      if ("columns" in block && ![2, 3].includes(block.columns)) error(`${at}.columns`, "2 か 3 にします")
      if ("shape" in block && !["tall", "phone"].includes(block.shape)) error(`${at}.shape`, "tall か phone にします")
    })
  })
}

// リンク先の誤り。無ければ空。外のページは、開けるかどうかまでは見ない。
function linkProblem(href, { paths }) {
  if (/\s/.test(href)) return "リンク先に空白や改行は入れられません"
  if (!href.startsWith("/") || href.startsWith("//")) {
    const url = URL.canParse(href) ? new URL(href) : null
    if (!href.startsWith("https://") || !url) return "リンク先は、サイトの中なら / から、外なら https:// から書きます"
    if (url.username || url.password) return "リンク先に、利用者名やパスワードは書けません"
    const host = url.hostname.replace(/\.$/, "")
    if (host === SITE_HOST) return "サイトの中のページは / から書きます"
    // 「.」の無い名前（localhost など）と [ ] で囲む IPv6 も、外からは開けない。
    const closed = !host.includes(".") || /^[\d.]+$/.test(host) || /\.(localhost|local|internal|ts\.net)$/.test(host) || host.endsWith(`.${SITE_HOST}`)
    return closed ? "外の人が開けるページだけを書きます（社内の名前・IP アドレス・自社のサブドメインは書けません）" : ""
  }
  const [, path, hash] = href.match(/^([^?#]*)(?:\?[^#]*)?(?:#(.*))?$/)
  const page = paths.get(path)
  if (!page) {
    if (paths.has(`${path}/`)) return "リンク先の終わりに / を付けます"
    // public/ のうち、人に見せるのは画像と PDF だけ（robots.txt などへはつながない）。
    const file = (path.startsWith("/images/") || path.endsWith(".pdf")) && inPublic(path)
    if (!file) return "リンク先のページがありません"
  }
  if (hash !== undefined && !(page && /^[\w-]+$/.test(hash) && page(hash))) return "リンク先のページに、「#」の先の場所がありません"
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

// 記事に書いてある、ページの更新日。過去のできごとの記事（event）は date ができごとの日なので使わず、updated が無ければ空を返す。
// 後から足した記事もあるので、サイトマップの lastmod（ページが世に出た日）は、これより新しくてよい。
const lastmodOf = (post) => post.updated ?? (post.event ? "" : post.date)
const latestOf = (posts) => posts.map(({ post }) => lastmodOf(post) || post.date).sort().at(-1) ?? ""

// lib/posts/ の記事と記録が、公開中のもの（origin/main。無ければ HEAD）から変わっているか。git が使えなければ false。
function postsChanged() {
  const git = (...args) => spawnSync("git", ["-C", ROOT, ...args], { encoding: "utf8" })
  const files = ":(glob)lib/posts/*.json"
  const base = ["origin/main", "HEAD"].find((ref) => git("rev-parse", "--verify", "--quiet", `${ref}^{commit}`).status === 0)
  if (!base) return false
  // 足したばかりのファイルは diff に出ないので、別に見る。
  return git("diff", "--quiet", base, "--", files).status === 1 || Boolean(git("ls-files", "--others", "--", files).stdout)
}

function checkSitemap(posts, handwritten) {
  const errors = []
  const error = (message) => errors.push(`public/sitemap.xml: ${message}（node scripts/posts.mjs sync でそろいます）`)
  const entries = sitemapEntries(readFileSync(SITEMAP, "utf8"))
  const byUrl = new Map(entries.map((e) => [e.url, e]))
  for (const { url } of entries.filter((e, index) => entries.findIndex((other) => other.url === e.url) !== index)) errors.push(`public/sitemap.xml: 同じ URL が 2 つあります: ${url}`)

  const articles = posts.filter(({ post }) => post.type === "article")
  const checkLastmod = (path, { lastmod }, oldest) => {
    if (!isDate(lastmod)) errors.push(`public/sitemap.xml: ${path} の lastmod を YYYY-MM-DD の日付にします（いま「${lastmod}」）`)
    else if (lastmod > today()) errors.push(`public/sitemap.xml: ${path} の lastmod（${lastmod}）が未来の日付です（日本時間の今日は ${today()}）`)
    else if (lastmod < oldest) error(`${path} の lastmod（${lastmod}）が、記事や記録の日付（${oldest}）より前です`)
  }
  const news = byUrl.get(NEWS_URL)
  if (!news) error("/news/ がありません")
  else checkLastmod("/news/", news, latestOf(posts))
  for (const { post } of articles) {
    const entry = byUrl.get(urlOf(post.slug))
    if (!entry) error(`/news/${post.slug}/ がありません`)
    else checkLastmod(`/news/${post.slug}/`, entry, lastmodOf(post))
  }
  for (const slug of handwritten) if (!byUrl.has(urlOf(slug))) error(`/news/${slug}/ がありません`)
  const known = new Set([NEWS_URL, ...handwritten.map(urlOf), ...articles.map(({ post }) => urlOf(post.slug))])
  for (const { url } of entries) if (url.startsWith(NEWS_URL) && !known.has(url)) error(`記事の無い URL があります: ${url}`)
  return errors
}

// 変える所だけを書き換える。ほかの行と並びは触らない。新しい記事は /news/ のすぐ下に、新しい順で入れる。
// lastmod は新しい日付へ進めるだけで、古い日付へは戻さない。
// トップ（/）の lastmod は変えない（お知らせの並びが入れ替わるだけで、本文は変わらないため）。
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

  // 一覧は、記事や記録が変わった時に今日へ進める。日付の古いものを足した時も、中身は今日変わっているため。
  const latest = postsChanged() ? today() : latestOf(posts)
  const news = find(NEWS_URL)
  if (!news) xml = xml.replace("</urlset>", () => `${blockOf(NEWS_URL, today())}</urlset>`)
  else if (news.lastmod < latest) setLastmod(news, latest)

  for (const { post } of articles) {
    const entry = find(urlOf(post.slug))
    // 日付の順に /news/ のすぐ下へ入れていくので、最後に入れたいちばん新しい記事が先頭になる。
    // 足す記事の lastmod は今日にする。前の日付の記事でも、ページが世に出るのは今日のため。
    if (!entry) {
      const { raw } = find(NEWS_URL)
      xml = xml.replace(raw, () => `${raw}${blockOf(urlOf(post.slug), today())}`)
    } else if (entry.lastmod < lastmodOf(post)) setLastmod(entry, lastmodOf(post))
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
  const site = { paths: sitePaths([...handwritten, ...ofType("article")], ofType("note")) }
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
