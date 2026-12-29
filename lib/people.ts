// 代表のプロフィールの正本。プロフィールのページ（/company/chiaki-kato/）と、検索向けの人物の項目（lib/seo.ts の personNode）がここから読む。
// 公開済みの事実だけを書く。出どころは次のとおり。
// ・このサイトのほかのページ（メンバーの紹介、取り組み・実績、WAZAO-IPPONの活動の記録、会社の言葉の移り変わり）
// ・外の公開のページ（BRUTUS.jp の記事と書き手の紹介、秋田 COI-NEXT ソウゾウの森プロジェクトの開催の報告、本人と会社の note、AXIS と Dig-it の記事、WAZAO-IPPONの公式サイトの読み物）
// 卒業・入社・在籍の年は、公開の出どころが無いので書かない。生まれた年と月日、住まいも書かない。
// 同じ名前のほかの方のことは書かない。写真の原本はこのリポに置かず、社内の素材置き場にある。
import type { TimelineItem } from "@/components/timeline"
import { COMPANY } from "./site"

const IMG = "/images/company"
const wazao = (slug: string, label = "WAZAO-IPPONの公式サイトの記事") => ({ label, href: `https://wazao-ippon.com/${slug}` })

export const REPRESENTATIVE = {
  path: COMPANY.representative.path,
  name: COMPANY.representative.name,
  familyName: "加藤",
  givenName: "千晃",
  nameReading: COMPANY.representative.nameReading,
  nameReadingSpaced: "かとう ちあき",
  nameEn: COMPANY.representative.nameEn,
  // 検索で使われる書き方（姓と名のあいだの空白、姓名の順が逆の英字）。
  alternateNames: ["加藤 千晃", "かとう ちあき", "Kato Chiaki"],
  roles: [`${COMPANY.legalName} ${COMPANY.representative.title}`, "WAZAO-IPPON 代表"],
  // プロフィールの表に出す肩書き。「テクニカルディレクター」は、会社概要のメンバーの欄（TECHNICAL DIRECTOR）と同じ。
  titles: [`${COMPANY.legalName} ${COMPANY.representative.title}・テクニカルディレクター`, "WAZAO-IPPON 代表"],
  from: "埼玉県",
  schools: ["栄東中学・高等学校", "慶應義塾大学"],
  career: ["株式会社NTTデータ（大規模システムの開発）", "株式会社ハコスコ（開発部長、プロダクトマネージャー）", `${COMPANY.legalName}（${COMPANY.foundingLabel}〜）`],
  work: "AIの導入とAIエージェントの設計、システムとプロダクトの開発、和竿のブランドの運営",
  fishing: "渓流のトラウト",
  // 書いたこと、話したことを主題ごとに並べたページ（中身の正本は lib/kangae.ts）。
  kangae: { path: `${COMPANY.representative.path}kangae/`, name: "考えの記録" },
  // 検索向けの項目に入れる「くわしいこと」。このサイトと WAZAO-IPPON のサイトに、本人の仕事として載っているもの。
  knowsAbout: ["和竿", "釣り文化", "AI導入設計", "AIエージェント設計", "システム開発", "プロダクトマネジメント", "XR・VR"],
  photo: { src: `${IMG}/chiaki-kato.webp`, width: 800, height: 1200, alt: "加藤千晃の顔写真。長い髪で、片方の目が髪に隠れている。白黒の写真" },
  photoSquare: { src: `${IMG}/chiaki-kato-square.webp`, width: 1200, height: 1200 },
  shareImage: { url: `${IMG}/chiaki-kato-og.jpg`, width: 1200, height: 630, alt: "加藤千晃（かとうちあき／Chiaki Kato）の顔写真と名前" },
} as const

// 本人のアカウント。検索向けの項目では sameAs（同じ人）として並べる。
export const REPRESENTATIVE_ACCOUNTS = [
  { label: "note", url: "https://note.com/chiakikato31" },
  { label: "LinkedIn", url: "https://www.linkedin.com/in/chiaki-kato/" },
  { label: "X", url: "https://x.com/saitama_katokun" },
  { label: "Facebook", url: "https://www.facebook.com/chiakikato0514" },
] as const

// これまでの活動（古い順）。会社と自社の取り組みの節目だけを並べる。和竿の細かい記録は、活動の記録のページにある。
export const REPRESENTATIVE_LOG: TimelineItem[] = [
  {
    date: "2019.5", kind: "会社", head: "スタジオサイタマ合同会社を設立",
    text: "中学・高校・大学からの友人と始めました。最初の自社ブランド「SUGOI SAITAMA」から、サウナと釣りの企画が生まれています。",
    links: [{ label: "会社概要", href: "/company/" }, { label: "SUGOI SAITAMA", href: "/projects/sugoi-saitama/" }],
  },
  {
    date: "2019–2020", kind: "サウナ", head: "渋谷の屋上で、ポップアップサウナを開く",
    text: "神泉のビルの屋上で「ツカノマノスゴイサウナ」を企画し、運営しました。",
    links: [{ label: "ツカノマノスゴイサウナ", href: "/projects/tsukanoma-no-sugoi-sauna/" }],
  },
  {
    date: "2020", kind: "和竿", head: "和竿のブランド「WAZAO-IPPON」を始める",
    text: "埼玉県川口市の和竿職人との出会いがきっかけです。テーマは「なんなら釣れなくてもいい。」",
    links: [{ label: "WAZAO-IPPON（取り組みの紹介）", href: "/projects/wazao-ippon/" }, { label: "活動の記録（2020〜2026年）", href: "/projects/wazao-ippon/log/" }, { label: "WAZAO-IPPONの公式サイト", href: "https://wazao-ippon.com/" }],
  },
  {
    date: "2020–2025", kind: "開発", head: "VRの会社「ハコスコ」を、外から支える",
    text: "かつて在籍した会社の開発マネジメントを、スタジオサイタマとして支援しました。2023年に同社が大日本印刷のグループ会社になった後は、統合にも伴走しました。",
    links: [{ label: "ハコスコ", href: "/projects/hacosco/" }],
  },
  {
    date: "2022.1", kind: "出展", head: "釣りフェスティバルに、初めて出展",
    text: "トラウトルアー用の和竿を紹介しました。この年はオンラインでの開催で、2023年からは毎年、会場にWAZAO-IPPONのブースを出しています。",
    links: [{ label: "活動の記録（2022年）", href: "/projects/wazao-ippon/log/#y2022" }],
  },
  {
    date: "2022.7", kind: "協働", head: "ドラマ「ちょい釣りダンディ」の制作に関わる",
    text: "釣りの漫画を原作にした、BSテレ東の全12話のドラマです。タナゴ釣りの回に使う竿と小道具を探しました。",
    links: [{ label: "活動の記録（2022年）", href: "/projects/wazao-ippon/log/#y2022" }, wazao("editorials/tanakichi-to-saonaka-2022", "WAZAO-IPPONの公式サイトの記事（道具を借りに行った日）")],
  },
  {
    date: "2025", kind: "AI", head: "日々の会話を録音しはじめる",
    text: "話したことを文字にして貯め、AIが仕事の手がかりに使えるように整えています。",
    links: [{ label: "声の記録", href: "/ai/voice/" }],
  },
  {
    date: "2026", kind: "AI", head: "AIエージェント「サイ坊」を育てはじめる",
    text: "2019年に生まれたサイのキャラクターを、SlackやLINEで仕事を進めるAIエージェントにしました。",
    links: [{ label: "サイ坊", href: "/ai/saibo/" }],
  },
  {
    date: "2026", kind: "開発", head: "Bentenのプロダクトの開発を支援",
    text: "人の主観や暗黙知を仕事に生かす会社「Benten」から業務委託を受けて、会話を記録するアプリやデータの基盤の、企画と設計、開発に加わっています。",
    links: [{ label: "Benten", href: "/projects/benten/" }],
  },
  {
    date: "2026.1", kind: "出展", head: "釣りフェス2026「壁｜REAL ≒ FAKE ≒ LURE」",
    text: "各地で拾った本当の言葉と、つくった「嘘」の情景を並べた壁を見せました。", place: "パシフィコ横浜",
    links: [wazao("editorials/tsuri-fes-2026")],
  },
  {
    date: "2026.5", kind: "ポッドキャスト", head: "「ノンストップ・シリコンバレー」を始める",
    text: "2012年にシリコンバレーで出会ったHiroshiと、雑談しながら問いかけ合う番組です。",
    links: [{ label: "ノンストップ・シリコンバレー", href: "/projects/nonstop-silicon-valley/" }],
  },
  {
    date: "2026.11", kind: "展示", head: "ニューヨークで「THE LONG WAY AROUND」を開く",
    text: "旅の写真、旅をともにした和竿と釣り道具、上下2巻の写真集を、3日間並べました。", place: "ニューヨーク",
    links: [{ label: "展示の報告と写真", href: "/news/wazao-ippon-new-york/" }, wazao("editorials/the-long-way-around-new-york")],
  },
]

// テレビ・新聞・雑誌・ウェブの掲載と、寄稿、登壇（古い順）。外のページは、開いて中身を確かめたものだけを載せる。
// テレビの紹介は、放送の記録が外に無いので、このサイトのサウナのページと、会社の note（2020年4月）の記述を出どころにしている。
// url は、検索向けの項目に入れる記事の場所（about: 本人が取材を受けた記事、by: 本人が書いた記事）。
export type PressItem = TimelineItem & { work?: { url: string; name: string; published: string; publisher: string; role: "about" | "by" } }
export const REPRESENTATIVE_PRESS: PressItem[] = [
  {
    date: "2019.11–2020.2", kind: "テレビ", head: "ツカノマノスゴイサウナが、テレビのニュース番組で紹介される",
    text: "日本テレビの「news zero」（2019年11月20日）のほか、NHKとテレビ朝日のニュース番組でも取り上げられました。",
    links: [{ label: "ツカノマノスゴイサウナ", href: "/projects/tsukanoma-no-sugoi-sauna/" }, { label: "代表が会社のnoteに書いた記事「サイタマのポテンシャルと起業」", href: "https://note.com/studiosaitama/n/n852919bf1531" }],
  },
  {
    date: "2021.1.22", kind: "掲載", head: "AXISのWebマガジン「日本伝統の釣りスタイルを味わえる 竹を素材とする「和竿」」",
    text: "WAZAO-IPPONのオンラインストアを開いたことが、デザインの雑誌のサイトで紹介されました。",
    links: [{ label: "AXISの記事", href: "https://www.axismag.jp/posts/2021/01/329866.html" }],
  },
  {
    date: "2021", kind: "講座", head: "母校の栄東中学・高等学校で、全10回の講座",
    text: "生徒がWAZAO-IPPONを題材に、SNSと動画の使い方を考えました。", place: "埼玉県さいたま市",
  },
  {
    date: "2023.2.23", kind: "取材", head: "BRUTUS.jp「竹の和竿をルアーロッドに。〈WAZAO-IPPON〉が考える、情緒ある釣り道とは」",
    text: "WAZAO-IPPONを始めた1人として、取材を受けました。",
    links: [{ label: "BRUTUS.jpの記事", href: "https://brutus.jp/post-200318/" }],
    work: { url: "https://brutus.jp/post-200318/", name: "竹の和竿をルアーロッドに。〈WAZAO-IPPON〉が考える、情緒ある釣り道とは", published: "2023-02-23", publisher: "BRUTUS.jp", role: "about" },
  },
  {
    date: "2023.2.23", kind: "寄稿", head: "BRUTUS.jp「腰のくびれに民藝の大家も惚れた？日本固有のルアー、薩摩烏賊餌木の魅力」",
    text: "鹿児島県枕崎市の餌木の工房を訪ねて、記事を書きました。",
    links: [{ label: "BRUTUS.jpの記事", href: "https://brutus.jp/post-200491/" }],
    work: { url: "https://brutus.jp/post-200491/", name: "腰のくびれに民藝の大家も惚れた？日本固有のルアー、薩摩烏賊餌木の魅力", published: "2023-02-23", publisher: "BRUTUS.jp", role: "by" },
  },
  {
    date: "2023.3–", kind: "連載", head: "釣り雑誌「つり情報」の連載に参加",
    text: "東京湾のトラフグやタイを、和竿で狙いました。", place: "東京湾",
    links: [wazao("editorials/tokyo-bay-fugu-kattou", "WAZAO-IPPONの公式サイトの記事（トラフグ）")],
  },
  {
    date: "2023.5.30", kind: "掲載", head: "Hot-Dog PRESSの特集「日本のハンドメイド図鑑」",
    links: [wazao("editorials/hot-dog-press-feature")],
  },
  {
    date: "2023.7.6", kind: "取材", head: "BRUTUS.jp「北海道・旭川〜北見の旅。川、湖、海で4種のトラウトに出会う釣行」",
    text: "和竿を持って、旭川から女満別まで2泊3日の取材に出ました。", place: "北海道",
    links: [{ label: "BRUTUS.jpの記事", href: "https://brutus.jp/post-244284/" }, wazao("editorials/brutus-hokkaido-2023", "WAZAO-IPPONの公式サイトの記事（取材の3日間）")],
    work: { url: "https://brutus.jp/post-244284/", name: "北海道・旭川〜北見の旅。川、湖、海で4種のトラウトに出会う釣行", published: "2023-07-06", publisher: "BRUTUS.jp", role: "about" },
  },
  {
    date: "2023.9.23", kind: "登壇", head: "第10回ソウゾウの森会議に、ゲストスピーカーとして参加",
    text: "テーマは「源流域の生態系からこれからの秋田を再考する」。イワナの映画を見たあと、源流から秋田を考える話し合いに加わりました。", place: "秋田県湯沢市",
    links: [{ label: "開催の報告（秋田 COI-NEXT ソウゾウの森プロジェクト）", href: "https://akita-souzounomori.com/media/post-140/" }, wazao("editorials/akita-sozo-no-mori-2023")],
  },
  {
    date: "2024.7", kind: "掲載", head: "『North Angler's』2024年7月号",
    text: "北海道の釣り人の連載で、和竿での釣りが紹介されました。",
  },
  {
    date: "2024.8.19", kind: "掲載", head: "WWDJAPANの読者プレゼント",
    text: "ファッションのサイトで、和竿を2名に贈る企画が載りました。",
    links: [wazao("editorials/wwd-present", "WAZAO-IPPONの公式サイトの記事（企画のお知らせ）")],
  },
  {
    date: "2025.2.19", kind: "掲載", head: "Dig-it「世界唯一の“渓流ルアー和竿”が登場！」",
    text: "渓流のルアー釣りのための和竿「Inheritor」の受注生産を始めたことが、記事になりました。",
    links: [{ label: "Dig-itの記事", href: "https://dig-it.media/lightning/article/859135/" }],
  },
  {
    date: "2026.11", kind: "執筆", head: "写真集『THE LONG WAY AROUND』",
    text: "旅で撮りためた写真を上下2巻にまとめ、文を書きました。",
    links: [{ label: "写真集を並べた展示", href: "/news/wazao-ippon-new-york/" }],
  },
]

// 本人が note に書いた記事（新しい順）。題は記事のまま（頭の絵文字だけ外した）。
export const REPRESENTATIVE_NOTES = [
  { date: "2025-04-17", title: "打ち合わせAI運用、たぶん現時点で最強の型ができた。", url: "https://note.com/chiakikato31/n/n4c31d91437c7" },
  { date: "2025-04-17", title: "AIディグの螺旋の向こうに、最強がある。", url: "https://note.com/chiakikato31/n/n24f2f5faeb26" },
  { date: "2021-01-27", title: "パタゴニアのショートムービー『完全なる釣り人』を見て欲しい", url: "https://note.com/chiakikato31/n/n6ffb64261bd7" },
  { date: "2021-01-13", title: "アジリティを追求することと急いでやることは同じようで全然違う。", url: "https://note.com/chiakikato31/n/ne91de05ed8f9" },
  { date: "2021-01-08", title: "この際だからはっきり言わせてもらうけど、鮭（サケ）も鱒（マス）も、サケです。", url: "https://note.com/chiakikato31/n/n1f11c51647d7" },
  { date: "2021-01-07", title: "ライブ配信をローコストなコンテンツ発信手段として見直してる", url: "https://note.com/chiakikato31/n/n002691a361a1" },
  { date: "2021-01-06", title: "車の運転時間が長すぎて、気付いたらNetflixを聞いていた話 | プレ自動運転時代のコンテンツ再考", url: "https://note.com/chiakikato31/n/n66c5b32dd359" },
  { date: "2020-04-28", title: "サイタマのポテンシャルと起業", url: "https://note.com/studiosaitama/n/n852919bf1531", note: "会社のnoteに書いた記事" },
] as const

// 書いているもの・話しているものの入口。
export const REPRESENTATIVE_CHANNELS = [
  { label: "note（加藤千晃）", href: "https://note.com/chiakikato31", text: "釣りの話と、AIを使った仕事の進め方を書いています。" },
  { label: "WAZAO-IPPONの読み物", href: "https://wazao-ippon.com/editorials", text: "職人の工房、各地の釣り、展示の記録を書いています。" },
  { label: "ノンストップ・シリコンバレー", href: "/projects/nonstop-silicon-valley/", text: "ポッドキャスト。Apple PodcastsとSpotifyで聴けます。" },
] as const
