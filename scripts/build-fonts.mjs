// サイトで使う文字だけの和文の書体を、太さごとに 1 本つくる（app/fonts/ に出す。公開のたびに `npm run build` が作り直す）。
// Google Fonts の分割ファイルは、1 ページで 60〜85 本を取りに行き、届くまで仮の書体が見えてしまうため。
// 使う文字は、ページの文の正本（app・components・lib）から集めるので、文を足しても手で直すものは無い。
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import subsetFont from "subset-font"

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..")
const SOURCES = ["app", "components", "lib"]
const FONTS = [
  { from: "ZenKakuGothicNew-Regular.ttf", to: "zen-kaku-gothic-new-400.woff2" },
  { from: "ZenKakuGothicNew-Bold.ttf", to: "zen-kaku-gothic-new-700.woff2" },
]

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => String.fromCodePoint(from + i))

async function* sourceFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name)
    if (entry.isDirectory()) yield* sourceFiles(file)
    else if (/\.(tsx?|json|css)$/.test(entry.name)) yield file
  }
}

// 英数字・かな・よく使う記号は、いま使っていなくても入れておく。
const chars = new Set([...range(0x20, 0x7e), ...range(0xa0, 0xff), ...range(0x2010, 0x2026), ...range(0x3000, 0x30ff), ...range(0xff01, 0xff5e)])
for (const dir of SOURCES) {
  for await (const file of sourceFiles(path.join(ROOT, dir))) {
    const text = (await readFile(file, "utf8")).replace(/\\u\{?([0-9a-fA-F]{4,6})\}?/g, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    for (const char of text) if (char > "~") chars.add(char)
  }
}

const text = [...chars].sort().join("")
await mkdir(path.join(ROOT, "app/fonts"), { recursive: true })
for (const { from, to } of FONTS) {
  const subset = await subsetFont(await readFile(path.join(ROOT, "assets/fonts", from)), text, { targetFormat: "woff2" })
  await writeFile(path.join(ROOT, "app/fonts", to), subset)
  console.log(`${to}: ${chars.size} 文字・${Math.round(subset.length / 1024)} KB`)
}
