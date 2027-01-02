// 取り組みのカードに出す写真の、幅 800 の軽い版（元の写真の隣の -800.webp）を作る。
// 画面に合う方を、ブラウザーが選ぶ（components/project-visual.tsx の srcSet）。一覧の表は lib/card-images.json（写真の場所と、元の写真の中身の印）。
//   node scripts/card-images.mjs                          元の写真が差し替わった物だけを作り直す
//   node scripts/card-images.mjs add /images/…/名前.webp   新しい写真の軽い版を作り、表に足す（足さなければ、元の写真がそのまま出る）
//   node scripts/card-images.mjs check                    表のとおりにそろっているかだけを見る（組み立ての前に回る）
import { createHash } from "node:crypto"
import { readFile, writeFile } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..")
const LIST = join(ROOT, "lib", "card-images.json")
const WIDTH = 800

const fileOf = (src) => join(ROOT, "public", src)
const lightOf = (src) => src.replace(/\.webp$/, `-${WIDTH}.webp`)
const markOf = async (src) => createHash("sha256").update(await readFile(fileOf(src))).digest("hex").slice(0, 16)
const widthOf = (src) => sharp(fileOf(src)).metadata().then((m) => m.width, () => 0)

const [mode, ...added] = process.argv.slice(2)
if (![undefined, "check", "add"].includes(mode) || (mode === "add") !== added.length > 0) {
  console.error("使い方: node scripts/card-images.mjs [check | add /images/…/名前.webp …]")
  process.exit(2)
}

const list = JSON.parse(await readFile(LIST, "utf8"))
for (const src of added) {
  if (!/^\/images\/.+\.webp$/.test(src) || src.endsWith(`-${WIDTH}.webp`) || (await widthOf(src)) <= WIDTH) {
    console.error(`足せません（/images/ で始まる、幅 ${WIDTH} より大きい webp を渡してください）: ${src}`)
    process.exit(2)
  }
  list[src] ??= ""
}

const stale = []
for (const src of Object.keys(list)) {
  const mark = await markOf(src).catch(() => null)
  if (mark !== null && mark === list[src] && (await widthOf(lightOf(src))) === WIDTH) continue
  if (mode === "check" || mark === null) {
    stale.push(mark === null ? `元の写真が無い（やめた写真なら、lib/card-images.json の行と -${WIDTH}.webp を消す）: ${src}` : `軽い版が、いまの写真から作った物でない: ${src}`)
    continue
  }
  if ((await widthOf(src)) <= WIDTH) {
    stale.push(`元の写真の幅が ${WIDTH} 以下（軽い版は要らないので、lib/card-images.json の行と -${WIDTH}.webp を消す）: ${src}`)
    continue
  }
  const { size } = await sharp(fileOf(src)).resize(WIDTH).webp({ quality: 80 }).toFile(fileOf(lightOf(src)))
  list[src] = mark
  console.log(`${lightOf(src)} ${Math.round(size / 1024)}KB`)
}

if (mode !== "check") {
  const sorted = Object.fromEntries(Object.entries(list).sort(([a], [b]) => (a < b ? -1 : 1)))
  await writeFile(LIST, `${JSON.stringify(sorted, null, 2)}\n`)
}
if (stale.length > 0) {
  console.error(`${stale.join("\n")}\n直し方: node scripts/card-images.mjs`)
  process.exit(1)
}
