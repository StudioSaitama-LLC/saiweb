// 公開の後に、変わったページを IndexNow へ知らせる（Bing などの検索エンジンが受け取る、更新の知らせの仕組み）。
// 送るのは、public/sitemap.xml の lastmod がこの数日のうちの URL だけ。ページを直したら lastmod も直す。
//   node scripts/indexnow.mjs            直近 2 日のうちに変わった URL を送る
//   node scripts/indexnow.mjs --all      sitemap.xml の URL をすべて送る
//   node scripts/indexnow.mjs --dry-run  送らずに、送る中身だけを出す
// 鍵は public/<鍵>.txt に置いた公開の値（サイトの持ち主であることを、同じ名前のファイルで示す）。
// 失敗しても公開は止めない（終了コードはいつも 0）。
import { readFile } from "node:fs/promises"
import { join } from "node:path"

const KEY = "60c97a66d0564c44d8619155dff5ab03"
const ENDPOINT = "https://api.indexnow.org/indexnow"
const DAYS = 2

const args = new Set(process.argv.slice(2))

async function main() {
  const sitemap = await readFile(join(process.cwd(), "public", "sitemap.xml"), "utf8")
  const entries = [...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => ({ url: m[1].trim(), lastmod: (m[2] ?? "").trim() }))
  if (entries.length === 0) throw new Error("sitemap.xml に URL が無い")

  const since = new Date(Date.now() - DAYS * 24 * 60 * 60 * 1000).toISOString().slice(0, 10)
  const urlList = entries.filter((e) => args.has("--all") || e.lastmod.slice(0, 10) >= since).map((e) => e.url)
  if (urlList.length === 0) {
    console.log(`IndexNow: ${since} より後に変わった URL は無い（送らない）`)
    return
  }

  const { origin, host } = new URL(entries[0].url)
  const body = { host, key: KEY, keyLocation: `${origin}/${KEY}.txt`, urlList }
  if (args.has("--dry-run")) {
    console.log(JSON.stringify(body, null, 2))
    return
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  })
  // 200 は受け取った、202 は受け取って鍵を確かめている途中。
  console.log(`IndexNow: ${urlList.length} 件を送った（HTTP ${response.status}）`)
  // 「::warning::」で始めると、GitHub Actions の実行の要約に注意として出る。
  if (!response.ok) console.warn(`::warning::IndexNow が受け取りませんでした（HTTP ${response.status}）: ${(await response.text()).slice(0, 300)}`)
}

main().catch((error) => {
  console.warn(`::warning::IndexNow へ送れませんでした（公開は済んでいます）: ${error.message}`)
})
