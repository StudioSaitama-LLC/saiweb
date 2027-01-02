// 取り組みの写真（public/images/projects/ と cards/ の webp）の、幅 800 の軽い版（-800.webp）を作る。
// カードで小さく見せる時に、ブラウザーが画面に合う方を選ぶ（components/project-visual.tsx の srcSet）。
//   node scripts/card-images.mjs         無い物・元の写真と合わない物を作る
//   node scripts/card-images.mjs check   そろっているかだけを見る（組み立ての前に回る。足りなければ止める）
import { readdir, stat } from "node:fs/promises"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images", "projects")
const WIDTH = 800
const SUFFIX = `-${WIDTH}.webp`
const check = process.argv[2] === "check"

const problems = []
for (const dir of [ROOT, join(ROOT, "cards")]) {
  const files = (await readdir(dir)).filter((f) => f.endsWith(".webp"))
  const originals = files.filter((f) => !f.endsWith(SUFFIX))
  for (const small of files.filter((f) => f.endsWith(SUFFIX))) {
    if (!originals.includes(small.replace(SUFFIX, ".webp"))) problems.push(`元の写真が無い: ${small}`)
  }
  for (const name of originals) {
    const from = join(dir, name)
    const to = join(dir, name.replace(/\.webp$/, SUFFIX))
    const { width, height } = await sharp(from).metadata()
    const want = Math.round((height * WIDTH) / width)
    const now = files.includes(name.replace(/\.webp$/, SUFFIX)) ? await sharp(to).metadata() : null
    if (now?.width === WIDTH && Math.abs(now.height - want) <= 1) continue
    if (check) {
      problems.push(`軽い版が無いか、形が元と合わない: ${name}`)
      continue
    }
    await sharp(from).resize(WIDTH).webp({ quality: 80 }).toFile(to)
    console.log(`${name}: ${Math.round((await stat(from)).size / 1024)}KB → ${Math.round((await stat(to)).size / 1024)}KB`)
  }
}
if (problems.length > 0) {
  console.error(problems.join("\n"))
  console.error("node scripts/card-images.mjs で作り直してください（元の写真を差し替えた時は、古い -800.webp を消してから）。")
  process.exit(1)
}
