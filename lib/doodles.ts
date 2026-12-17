// 落書き帳（/rakugaki/）に並べる絵の一覧。上から順に、ますの空いた所へ詰めて並べる。
// size は、ますをいくつ使うか（s=1×1、d=2×1、n=3×1、m=2×2、h=2×3、x=3×2、w=4×2、l=大きい正方形、g=いちばん大きい横長）。
// how は、つくり方。はっきり分かっているものだけに書く。人の名前、取引先のもの、ほかの作品に似たものは載せない。
export type DoodleGroup = "rhino" | "fishing" | "sign"
export type Doodle = {
  id: string
  src: string
  size: "s" | "d" | "n" | "m" | "h" | "x" | "w" | "l" | "g"
  group: DoodleGroup
  ratio: number // 絵の横÷縦（絞り込んだ時の並びで使う）
  title: string
  alt: string
  when: string
  how?: "AI" | "手描き" | "デザイン"
  href?: string
  hrefLabel?: string
  focus?: string // 切り取る時に残す所（object-position）
  whole?: boolean // 端を切らずに、全体を入れる
}


export const RAKUGAKI_PATH = "/rakugaki/"

// 2023年までの絵（「昔の絵」で絞り込む）。
export const isOldDoodle = (d: Doodle) => Number(d.when.slice(0, 4)) <= 2023

export const DOODLE_GROUPS: { key: DoodleGroup; label: string }[] = [
  { key: "rhino", label: "サイとサイ坊" },
  { key: "fishing", label: "釣りの絵" },
  { key: "sign", label: "アイコンとロゴ" },
]

export const DOODLES: Doodle[] = [
  { id: "saibo-sun", src: "/images/rakugaki/saibo-sun.webp", size: "x", group: "rhino", title: "サイのツノをかぶった少年", alt: "黄色い太陽の光を背に、サイのツノの帽子をかぶった少年。左に「Sauna Sugoi SAITAMA」の文字", when: "2019年8月", how: "デザイン", href: "/projects/sugoi-saitama/", hrefLabel: "SUGOI SAITAMAについて", ratio: 1.6 },
  { id: "buchiage", src: "/images/rakugaki/buchiage.webp", size: "h", group: "sign", title: "「サイタマをブチ上げる。」", alt: "黒い地に、ピンクと紫の「サイタマをブチ上げる。」の文字と、埼玉県の形", when: "2019年", how: "デザイン", href: "/projects/sugoi-saitama/", hrefLabel: "SUGOI SAITAMAについて", ratio: 0.667 },
  { id: "sauna-magic", src: "/images/rakugaki/sauna-magic.webp", size: "m", group: "sign", title: "「SAUNA MAGIC」の文字", alt: "手描きの丸い文字で、1文字ずつ色を変えて書いた「SAUNA MAGIC」", when: "2019年8月", how: "デザイン", href: "/projects/sugoi-saitama/", hrefLabel: "SUGOI SAITAMAについて", ratio: 1.0 },
  { id: "rhino-sofa", src: "/images/rakugaki/sofa-star.webp", size: "m", group: "sign", title: "リビングのAIのしるし", alt: "夜のような紺色の地に、青緑のソファと、白い星", when: "2026年12月", how: "AI", href: "/ai/lab/#living", hrefLabel: "リビングに、家族みんなのAIを置く", ratio: 1.0 },
  { id: "dragon-rods-2", src: "/images/rakugaki/dragon-rods-2.webp", size: "d", group: "rhino", title: "辰年の年賀状の案 1", alt: "竜とサイが竿を持って向かい合い、間に魚が釣り上げられている、版画ふうの絵", when: "2023年12月", how: "AI", ratio: 1.778 },
  { id: "saibo-hero", src: "/images/rakugaki/saibo-hero.webp", size: "m", group: "rhino", title: "ドット絵のサイ坊", alt: "サイの着ぐるみを着て、両手を口元に上げた、ドット絵のサイ坊", when: "2026年6月", how: "AI", href: "/ai/saibo/", hrefLabel: "サイ坊について", ratio: 1.0 },
  { id: "dragon-rods-1", src: "/images/rakugaki/dragon-rods-1.webp", size: "d", group: "rhino", title: "辰年の年賀状の案 6", alt: "竜とサイが、竹の竿を交差させてにらみ合う、版画ふうの絵", when: "2023年12月", how: "AI", ratio: 1.778 },
  { id: "horn-sunset", src: "/images/rakugaki/horn-sunset.webp", size: "m", group: "rhino", title: "夕日とサイ", alt: "赤い夕日を背に、黒いサイの背中とツノが浮かぶ絵", when: "2025年5月", how: "AI", ratio: 1.0 },
  { id: "old-angler", src: "/images/rakugaki/old-angler.webp", size: "m", group: "fishing", title: "むかしの釣り人", alt: "はちまきをした釣り人が、川で魚をかけたところを描いた、古い絵巻ふうの墨の絵", when: "2026年1月", how: "AI", ratio: 1.0 },
  { id: "rhino-line", src: "/images/rakugaki/rhino-line.webp", size: "m", group: "rhino", title: "線で描いたサイ", alt: "黒い太い線で描いたサイの横顔。2本のツノだけがオレンジ色", when: "2025年4月", how: "AI", ratio: 1.083 },
  { id: "saibo-jump", src: "/images/rakugaki/saibo-jump.webp", size: "n", group: "rhino", title: "とぶサイ坊", alt: "ドット絵のサイ坊が、しゃがんでから万歳でとび上がり、着地するまでの5こま", when: "2026年6月", how: "AI", href: "/ai/saibo/", hrefLabel: "サイ坊について", ratio: 3.0 },
  { id: "rhino-pop", src: "/images/rakugaki/rhino-pop.webp", size: "x", group: "rhino", title: "辰年の年賀状の案 2", alt: "サイと魚と釣り竿とうずまきが、オレンジと青緑でぎっしり重なる絵", when: "2023年12月", how: "AI", ratio: 1.5 },
  { id: "dragon-duel", src: "/images/rakugaki/dragon-duel.webp", size: "w", group: "rhino", title: "辰年の年賀状の案 7", alt: "暗い海の上で、サイと竜が竿を構え、足元で魚がはねる絵", when: "2023年12月", how: "AI", ratio: 1.778 },
  { id: "figure-wood", src: "/images/rakugaki/figure-wood.webp", size: "x", group: "rhino", title: "木彫りのサイと、石のサイ", alt: "青い光の中の、黒い木彫りのサイと、緑の石のサイの写真", when: "2020年10月", ratio: 1.5 },
  { id: "rhino-orange", src: "/images/chiaki.webp", size: "s", group: "rhino", title: "オレンジのサイ", alt: "青い地に、オレンジ色のサイが笑っている絵", when: "2025年", how: "AI", ratio: 1.0 },
  { id: "newyear-pink", src: "/images/rakugaki/newyear-pink.webp", size: "w", group: "rhino", title: "巳年の年賀状の案 1", alt: "竹の間で、大きなヘビに乗ったサイが竿を持ち、大きな魚を釣る、おもちゃふうの絵", when: "2024年12月", how: "AI", ratio: 1.778 },
  { id: "hats-five", src: "/images/rakugaki/hats-five.webp", size: "n", group: "rhino", title: "5つのサイのサウナハット", alt: "紫、白、黄色、オレンジ、ピンクの、ツノと耳のあるフェルトのサウナハットの写真", when: "2019年", href: "/projects/sugoi-saitama/", hrefLabel: "SUGOI SAITAMAについて", whole: true, ratio: 3.0 },
  { id: "card-saibo-green", src: "/images/rakugaki/card-saibo-green.webp", size: "h", group: "rhino", title: "遊びのカードになったサイ坊 2", alt: "「サイ坊（さいぼう）図鑑番号031」と書かれたカード。城と滝とサウナを背に、サイが二本足で走る", when: "2026年6月", how: "AI", href: "/ai/saibo/", hrefLabel: "サイ坊について", ratio: 0.667 },
  { id: "rhino-friends", src: "/images/friends.webp", size: "s", group: "rhino", title: "肩を組むサイ", alt: "黄色い地に、色ちがいのサイが5頭、肩を組んで並ぶ絵", when: "2025年", how: "AI", ratio: 1.0 },
  { id: "board-youth", src: "/images/rakugaki/board-youth.webp", size: "h", group: "rhino", title: "サイトの下絵「青春を、無駄から取り戻す。」", alt: "「青春を、無駄から取り戻す。」の大きな文字のまわりに、サイの横顔、テレビ、なぐり書きの線を並べた、サイトの下絵", when: "2025年4月", how: "AI", ratio: 0.667 },
  { id: "rhino-yellow", src: "/images/rakugaki/rhino-yellow.webp", size: "s", group: "rhino", title: "黄色い地の子サイ", alt: "黄色い地に、オレンジのツノの、丸い目の子どものサイ", when: "2026年6月", how: "AI", ratio: 1.0 },
  { id: "iine-sai", src: "/images/rakugaki/iine-sai-1.webp", size: "m", group: "rhino", title: "増える前のサイ", alt: "緑の草原に、灰色のサイが1匹だけ立つ絵。「地球上のサイの数 1匹」と書かれている", when: "2020年4月", how: "デザイン", href: "/projects/botsu/#iine-sai", hrefLabel: "イイねを押すと増えるサイ", focus: "50% 62%", ratio: 0.8 },
  { id: "newyear-blue", src: "/images/rakugaki/newyear-blue.webp", size: "w", group: "rhino", title: "巳年の年賀状の案 2", alt: "夕日の水辺で、青いヘビと、竿を持つ小さなサイが向かい合う、おもちゃふうの絵", when: "2024年12月", how: "AI", ratio: 1.778 },
  { id: "newyear-salmon", src: "/images/rakugaki/newyear-salmon.webp", size: "d", group: "rhino", title: "巳年の年賀状の案 3", alt: "とぐろを巻いたヘビに座った銀色のサイが、大きなサケを釣る、おもちゃふうの絵", when: "2024年12月", how: "AI", ratio: 1.778 },
  { id: "logo-crescent", src: "/images/rakugaki/logo-crescent.webp", size: "m", group: "sign", title: "三日月のツノのロゴの案", alt: "生成りの地に、サイのツノのような三日月と円。下に「スタジオサイタマ合同会社 無駄を価値に変える」の文字", when: "2025年4月", how: "AI", ratio: 1.0 },
  { id: "dragon-bold", src: "/images/rakugaki/dragon-bold.webp", size: "m", group: "rhino", title: "辰年の年賀状の案 4", alt: "白と黒の太い線で、竜の顔とサイの顔を半分ずつ重ねた絵", when: "2023年12月", how: "AI", ratio: 1.25 },
  { id: "card-saibo-orange", src: "/images/rakugaki/card-saibo-orange.webp", size: "h", group: "rhino", title: "遊びのカードになったサイ坊 1", alt: "「サイ坊（さいぼう）図鑑番号031」と書かれたカード。薪と城と滝を背に、サイが走ってくる", when: "2026年6月", how: "AI", href: "/ai/saibo/", hrefLabel: "サイ坊について", ratio: 0.667 },
  { id: "newyear-toy", src: "/images/rakugaki/newyear-toy.webp", size: "w", group: "rhino", title: "巳年の年賀状 2", alt: "夕日の水辺で、金色の服のサイが竿を持ち、魚を釣り上げる。となりでヘビが口を開けている、おもちゃふうの絵", when: "2024年12月", how: "AI", ratio: 2.0 },
  { id: "rhino-coral", src: "/images/tomhirosoeno.webp", size: "s", group: "rhino", title: "黄色いサイ（サーモン色の地）", alt: "サーモン色の地に、黄色いサイが笑っている絵", when: "2025年", how: "AI", ratio: 1.0 },
  { id: "figure-blue", src: "/images/rakugaki/figure-blue.webp", size: "x", group: "rhino", title: "並んだサイの人形（青い光）", alt: "青い光の中に並ぶ、大きいサイ2頭と小さいサイの人形の写真", when: "2020年10月", ratio: 1.5 },
  { id: "dragon-redblue", src: "/images/rakugaki/dragon-redblue.webp", size: "d", group: "rhino", title: "辰年の年賀状の案 3", alt: "赤い竜と、黒いサイが、雲の前でにらみ合う絵", when: "2023年12月", how: "AI", ratio: 1.778 },
  { id: "figure-row", src: "/images/rakugaki/figure-row.webp", size: "n", group: "rhino", title: "大きい順に並んだサイの人形", alt: "棚の上に、大きい順に並んだ茶色のサイの人形の写真", when: "2020年10月", ratio: 3.0 },
  { id: "dragon-pop", src: "/images/rakugaki/dragon-pop.webp", size: "d", group: "rhino", title: "辰年の年賀状の案 5", alt: "青緑の竜がニジマスと釣り竿に巻きつく絵", when: "2023年12月", how: "AI", ratio: 1.5 },
  { id: "saibo-run", src: "/images/rakugaki/saibo-run.webp", size: "n", group: "rhino", title: "走るサイ坊", alt: "ドット絵のサイ坊が右へ走る、7こま", when: "2026年6月", how: "AI", href: "/ai/saibo/", hrefLabel: "サイ坊について", ratio: 3.0 },
  { id: "logo-spiral", src: "/images/rakugaki/logo-spiral.webp", size: "m", group: "rhino", title: "うずまきとサイのロゴの案", alt: "黒い地に、白いうずまきの線とサイの頭を組み合わせた丸いロゴの案", when: "2024年12月", how: "AI", ratio: 1.0 },
  { id: "rhino-green", src: "/images/takagi.webp", size: "s", group: "rhino", title: "黄色いサイ（緑の地）", alt: "緑の地に、黄色いサイが笑っている絵", when: "2025年", how: "AI", ratio: 1.0 },
  { id: "saibo-table", src: "/images/rakugaki/saibo-table.webp", size: "m", group: "rhino", title: "話に混ざるサイ坊", alt: "緑の椅子で話す2人と、机を囲む3人のあいだに、ドット絵のサイ坊が浮かび、付箋が行き来する絵", when: "2026年9月", how: "AI", href: "/ai/saibo/", hrefLabel: "サイ坊について", ratio: 1.0 },
  { id: "oarfish", src: "/images/rakugaki/oarfish.webp", size: "m", group: "fishing", title: "光るリュウグウノツカイ", alt: "夜の海から立ち上がる、青く光る大きなリュウグウノツカイ。まわりに小さな舟が浮かぶ", when: "2026年1月", how: "AI", ratio: 1.129 },
  { id: "hats-color", src: "/images/rakugaki/hats-color.webp", size: "x", group: "rhino", title: "サイのツノの帽子", alt: "赤、緑、黒のサイのツノの帽子が並ぶ写真を、色あざやかにした画像", when: "2022年1月", ratio: 1.5 },
  { id: "newyear-flat", src: "/images/rakugaki/newyear-flat.webp", size: "s", group: "rhino", title: "巳年の年賀状 1", alt: "竹の椅子に座って釣りをするサイと、それを見ているヘビ。上に「Happy New Year!」の文字", when: "2024年12月", how: "AI", ratio: 1.0 },
  { id: "site-2020", src: "/images/rakugaki/site-2020.webp", size: "x", group: "rhino", title: "2020年のサイトの表紙", alt: "黄色とオレンジのしま模様の夕焼けの前に立つ、青いサイ。右上に「STUDIO SAITAMA」の文字", when: "2020年5月", ratio: 1.499 },
]
