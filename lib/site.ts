// サイトに載せる会社の事実の正本。題名・説明・構造化データ・会社概要のページはここから読む。
// 公開済みの事実だけを書く（本店の番地・電話番号・金額・取引先の名前は載せない）。
// 出典: 国税庁 法人番号公表サイト（商号・法人番号・本店の所在地）、自社の PR TIMES 企業ページ（設立 2019年5月）、
// このサイトのフッターとメンバー紹介（さいたま事務所・代表社員）。

export const SITE_URL = "https://studiosaitama.com"

// Google アナリティクス（GA4）の測定 ID。2021〜2024 年のこのサイトに入っていたタグと同じ ID。
// サイトを作り直した時にタグが外れ、計測が止まっていたので入れ直す。測定 ID はページの HTML に出る公開の値。
export const GA_MEASUREMENT_ID = "G-67QTW5W6G7"

export const COMPANY = {
  name: "スタジオサイタマ",
  legalName: "スタジオサイタマ合同会社",
  nameReading: "すたじおさいたま",
  nameEn: "Studio Saitama",
  legalNameEn: "Studio Saitama LLC",
  domain: "studiosaitama.com",
  corporateNumber: "9011003009936",
  foundingDate: "2019-05",
  foundingLabel: "2019年5月",
  // path は、代表のプロフィールのページ（中身の正本は lib/people.ts）。
  representative: { title: "代表社員", name: "加藤千晃", nameReading: "かとうちあき", nameEn: "Chiaki Kato", path: "/company/chiaki-kato/" },
  // 登記上の本店。載せるのは区まで（番地は書かない）。
  headOffice: {
    label: "本店",
    region: "東京都",
    locality: "目黒区",
  },
  office: {
    label: "さいたま事務所",
    postalCode: "331-0811",
    region: "埼玉県",
    locality: "さいたま市北区",
    street: "吉野町2丁目3-4",
  },
  email: "info@studiosaitama.com",
} as const

export const HEAD_OFFICE_LINE = `${COMPANY.headOffice.region}${COMPANY.headOffice.locality}`

export const OFFICE_ADDRESS_LINE = `〒${COMPANY.office.postalCode} ${COMPANY.office.region}${COMPANY.office.locality}${COMPANY.office.street}`

// 事業内容。トップの SPECIALITY と会社概要の両方がこの一覧を使う。
// ask は、頼めることを相手の言葉で言う 1 文。examples は、実際にした仕事（slug のページへ飛ぶ。text は lib/projects.ts の summary の言い換えに留める）。
export const SERVICES = [
  {
    label: "Business Design", labelJa: "事業づくり", items: ["事業構想", "戦略立案", "組織デザイン", "PoC"],
    ask: "事業や店を、構想から開業まで一緒につくる",
    examples: [
      { slug: "omiya-kadomachi", who: "大宮門街", text: "大宮駅前の再開発で、開業準備の進行を担当" },
      { slug: "shaba", who: "SHABA", text: "蕎麦屋のコンセプトと店名、お品書きづくりを支援" },
      { slug: "naigai-publishing", who: "内外出版社", text: "旅のウェブメディアを立ち上げ、広告営業の仕組みをつくる" },
    ],
  },
  {
    label: "Brand & Communication", labelJa: "ブランドとコミュニケーション", items: ["ブランド戦略設計", "理念開発", "リサーチ", "クリエイティブ制作"],
    ask: "会社の考えを言葉にして、ブランドとサイトにする",
    examples: [
      { slug: "manaka-ma", who: "まなか", text: "聞き取りを重ねて会社の考えを言葉にし、ウェブメディアにする" },
      { slug: "reality-science", who: "現実科学研究所", text: "大学の研究所の設立趣意書を書き、サイトをつくる" },
      { slug: "wazao-ippon", who: "WAZAO-IPPON", text: "竹の釣り竿のブランドを、自分たちで立ち上げて続ける" },
    ],
  },
  {
    label: "System & Development", labelJa: "システムと開発", items: ["システム導入", "AI導入設計", "AIエージェント設計", "DX"],
    ask: "AIや仕組みを入れて、日々の仕事を軽くする",
    examples: [
      { slug: "toei-unyu", who: "東栄運輸", text: "副社長がAIに頼んでサイトを直し、そのまま公開できるようにする" },
      { slug: "benten", who: "Benten", text: "会話を記録するアプリとデータの基盤を、企画から開発まで支援" },
      { slug: "infas", who: "INFAS", text: "商談や会議を音声で記録し、AIで整理しながら営業を進める" },
      { slug: "manaka-ma", who: "まなか", text: "担当者がチャットで頼むと、AIがウェブメディアの更新の案をつくる" },
    ],
  },
  {
    label: "Community & Growth", labelJa: "コミュニティと成長", items: ["コミュニティ運営", "イベント設計", "ナレッジ設計"],
    ask: "人が集まる場と企画をつくり、続ける",
    examples: [
      { slug: "omiya-art-wall", who: "OMIYA ART WALL", text: "アートの展示スペースを、3社で共同運営する" },
      { slug: "omiya-kadomachi", who: "大宮門街", text: "駅前の広場の運営計画をつくる" },
      { slug: "tsukanoma-no-sugoi-sauna", who: "ツカノマノスゴイサウナ", text: "ビルの屋上で、週末だけのサウナを営業する" },
    ],
  },
] as const

// 「埼玉のAI、略してサイ」の中のページ。メニュー・フッター・ページの頭の並び・入口のカードが、この一覧を使う。
// 先頭の /ai/ がまとまりの入口で、ほかはその中のページ（text は入口のカードに添える文）。どこでも同じ名前（name）で呼ぶ。
export const AI_PAGES = [
  { path: "/ai/", name: "埼玉のAI", text: "AIについての考え方と、AIを実際の仕事に組み込んできた例です。" },
  { path: "/ai/voice/", name: "声の記録", text: "代表の加藤千晃は、日々の会話を録音して貯め、AIの手がかりにしています。" },
  { path: "/ai/saibo/", name: "サイ坊", text: "スタジオサイタマには、人の会話に入って仕事を進めるAIエージェント「サイ坊」がいます。" },
  { path: "/ai/lab/", name: "勝手に開発シリーズ", text: "頼まれていないのにつくっている、AIの実験です。リビングに置くAI、夫婦のAIどうしの取り次ぎ、途中でやめたものまで。" },
  { path: "/ai/trials/", name: "AIで試したこと", text: "2023年から試してきたことを、年の順に並べた一覧です。続いているものも、やめたものも、消さずに置いています。" },
] as const

// トップの「B-SIDE（B面）」の節でまとめるページ。仕事になる前のもの、ならなかったもの。
// トップの節・それぞれのページの頭の並びと終わりの「ほかのB面」・メニュー・フッターが、この一覧を使う。
export const BSIDE_PAGES = [
  { path: "/ai/lab/", name: "勝手に開発シリーズ", text: "頼まれていないのにつくっている、AIの実験です。リビングに置くAI、夫婦のAIどうしの取り次ぎ、途中でやめたものまで。", image: "/images/lab/workshop-room.webp" },
  { path: "/projects/botsu/", name: "没企画シリーズ", text: "やってみて、やめた企画の記録です。釣り占いアプリ、餌木神社、電話一本の「テレワークかとちゃん」。2020年から、年ごとに。", image: "/images/botsu/iine-sai-day2.webp" },
  { path: "/zukan/", name: "サイ図鑑", text: "街で見つけたサイに、番号をつけて記録しています。カレー屋の看板、入口のマット、学園祭の窓。自社のサイのうつりかわりも、2019年から。", image: "/images/zukan/sai-001.webp" },
  { path: "/rakugaki/", name: "落書き帳", text: "会社のあちこちに散らばっていた絵を集めました。2019年の最初のサイから、怪獣、魚、道具の想像図まで。", image: null },
] as const

// B面の入口。B面は自分のページを持たず、トップの節が入口になる。
export const BSIDE_HOME = { path: "/#b-side", name: "B面" } as const

// 没企画シリーズ・サイ図鑑・落書き帳の、画面の現在地（パンくず）に出す親。
// 勝手に開発シリーズの親は、埼玉のAI。検索向けのパンくずのデータ（構造化データ）は、住所の並びのまま変えない。
export const BSIDE_PARENTS = [BSIDE_HOME] as const

// サイトのメニューの正本。上のメニュー（パソコン・スマホ）とフッターが、同じ並びを使う。
// children は、そのまとまりの中のページ（勝手に開発シリーズは、埼玉のAIの下にだけ出す）。
export type MenuKey = "projects" | "ai" | "bside" | "company" | "news"
export type MenuItem = { key: MenuKey; label: string; name: string; path: string; children: readonly { path: string; name: string }[] }
export const SITE_MENU: readonly MenuItem[] = [
  { key: "projects", label: "PROJECTS", name: "取り組み・実績", path: "/projects/", children: [] },
  { key: "ai", label: "SAI", name: "埼玉のAI", path: "/ai/", children: AI_PAGES.filter((page) => page.path !== "/ai/") },
  { key: "bside", label: "B-SIDE", name: BSIDE_HOME.name, path: BSIDE_HOME.path, children: BSIDE_PAGES.filter((page) => page.path !== "/ai/lab/") },
  { key: "company", label: "COMPANY", name: "会社概要", path: "/company/", children: [] },
  { key: "news", label: "NEWS", name: "お知らせ", path: "/news/", children: [] },
]
// 上のメニューには出さず、フッターの最下段と会社概要からつなぐ。
export const SECURITY_POLICY = { name: "情報セキュリティ基本方針", path: "/company/security-policy/" } as const

export const CONTACT_MENU = { label: "CONTACT", name: "お問い合わせ", path: "/#contact" } as const

// 会社が自分で持つ公開の窓口だけを入れる（WAZAO-IPPON の Instagram は会社の窓口ではないので入れない）。
export const OFFICIAL_PROFILES = [
  { label: "PR TIMES（プレスリリース）", url: "https://prtimes.jp/main/html/searchrlp/company_id/56466" },
  { label: "GitHub", url: "https://github.com/StudioSaitama-LLC" },
] as const
