// 取り組みのカードと、個別のページの頭に出す写真や絵（slug ごと）。
// 取り組みそのものの写真がある物は lib/projects.ts の detail.image を使う。ここには、それ以外の物を書く。
// kind: photo＝その取り組みの写真 ／ image＝自社で撮った、内容を思い浮かべるための写真（画面に「イメージ」と添える） ／ art＝自社で描いた絵
// 取引先の写真やロゴは、使ってよいと確かめた物だけを photo で載せる。それまでは art か image にする。
// 写真は 1200×750 の webp（public/images/projects/cards/）、絵は同じ比率の svg（public/images/projects/art/）。
export type ProjectVisual = { src: string; alt: string; kind: "photo" | "image" | "art"; width: number; height: number }

const card = (slug: string, kind: "photo" | "image", alt: string): ProjectVisual => ({ src: `/images/projects/cards/${slug}.webp`, alt, kind, width: 1200, height: 750 })
const art = (slug: string, alt: string): ProjectVisual => ({ src: `/images/projects/art/${slug}.svg`, alt, kind: "art", width: 1200, height: 750 })

export const PROJECT_VISUALS: Record<string, ProjectVisual> = {
  benten: art("benten", "吹き出しの中の声の波が、色のついた粒になって、棚に収まっていく絵"),
  "nihon-kusaki-lab": card("nihon-kusaki-lab", "image", "ヒノキの枝と、茶色い丸い実を手のひらにのせたところ"),
  "omiya-art-wall": art("omiya-art-wall", "明かりに照らされた3枚の絵を、2人が見ている絵"),
  infas: art("infas", "ハンガーにかかった青い服と、後ろに流れる声の波の絵"),
  shaba: art("shaba", "青い器に入った蕎麦の絵。左半分は昼の太陽、右半分は夜の月"),
  "naigai-publishing": card("naigai-publishing", "image", "夕焼けに染まる水辺と山並み"),
  matcha: card("matcha", "image", "青空と海を背に、担がれて進む神輿"),
  kozushima: art("kozushima", "星空の下に浮かぶ、頂上の平らな島と海の絵"),
  hacosco: card("hacosco", "image", "天井の高い会場で、講演を聴く人たちを後ろから見たところ"),
  "soka-kenko-center": art("soka-kenko-center", "湯気の立つ温浴施設の上を、カメラを付けたドローンが飛んでいる絵"),
  kakunoshin: art("kakunoshin", "木の板にのった、霜降りの肉の絵"),
  "local-shops": art("local-shops", "色のちがう3軒の店が並ぶ通りの絵"),
  nengajo: card("nengajo", "photo", "競馬場で、釣り竿を持った騎手を乗せたサイが、馬より先にゴールする、浮世絵ふうの年賀状の絵"),
  "sugoi-saitama": card("sugoi-saitama", "photo", "サウナの木の段に並んだ、ツノと耳のあるサイのサウナハット"),
  nappalm: art("nappalm", "胸にポケットが2つ付いた、深い緑色の上着の絵"),
}
