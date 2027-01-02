// 取り組みのカードと、個別のページの頭に出す写真や絵（slug ごと）。
// 取り組みそのものの写真がある物は lib/projects.ts の detail.image を使う。ここには、それ以外の物を書く。
// kind: photo＝その取り組みの写真 ／ image＝自社で撮った、内容を思い浮かべるための写真（画面に「イメージ」と添える） ／ art＝自社で描いた絵
// 取引先の写真やロゴは、使ってよいと確かめた物だけを photo で載せる。それまでは art か image にする。
// 写真は 1200×750 の webp（public/images/projects/cards/）、絵は同じ比率の svg（public/images/projects/art/）。
// light: 幅 800 の軽い版（lib/projects.ts の projectVisual が付ける。ここには書かない）。
export type ProjectVisual = { src: string; light?: string; alt: string; kind: "photo" | "image" | "art"; width: number; height: number }

const card = (slug: string, kind: "photo" | "image", alt: string): ProjectVisual => ({ src: `/images/projects/cards/${slug}.webp`, alt, kind, width: 1200, height: 750 })
const art = (slug: string, alt: string): ProjectVisual => ({ src: `/images/projects/art/${slug}.svg`, alt, kind: "art", width: 1200, height: 750 })

export const PROJECT_VISUALS: Record<string, ProjectVisual> = {
  benten: art("benten", "吹き出しの中の声の波が、色のついた粒になって、棚に収まっていく絵"),
  "nihon-kusaki-lab": card("nihon-kusaki-lab", "image", "ヒノキの枝と、茶色い丸い実を手のひらにのせたところ"),
  "omiya-art-wall": art("omiya-art-wall", "明かりに照らされた3枚の絵を、2人が見ている絵"),
  infas: art("infas", "ハンガーにかかった青い服と、後ろに流れる声の波の絵"),
  shaba: card("shaba", "photo", "白い器に盛った、鴨と野菜の冷たいそば"),
  "naigai-publishing": card("naigai-publishing", "image", "夕焼けに染まる水辺と山並み"),
  matcha: card("matcha", "image", "青空と海を背に、担がれて進む神輿"),
  kozushima: art("kozushima", "星空の下に浮かぶ、頂上の平らな島と海の絵"),
  hacosco: card("hacosco", "image", "天井の高い会場で、講演を聴く人たちを後ろから見たところ"),
  "soka-kenko-center": card("soka-kenko-center", "photo", "空から撮った草加健康センターの建物と駐車場"),
  kakunoshin: art("kakunoshin", "木の板にのった、霜降りの肉の絵"),
  "local-shops": art("local-shops", "色のちがう3軒の店が並ぶ通りの絵"),
  nengajo: card("nengajo", "photo", "競馬場で、釣り竿を持った騎手を乗せたサイが、馬より先にゴールする、浮世絵ふうの年賀状の絵"),
  "sugoi-saitama": card("sugoi-saitama", "photo", "サウナの木の段に並んだ、ツノと耳のあるサイのサウナハット"),
  nappalm: card("nappalm", "photo", "岩の上に広げた、深い緑の上着"),
}
