import { Archive, BookOpen, Bot, Briefcase, Camera, ClipboardCheck, Clock, CodeXml, Database, FileText, FolderGit2, Globe, Hand, History, LibraryBig, Mail, MessageCircle, Mic, Newspaper, Package, Presentation, Quote, Send, ShieldCheck, Sparkles, TvMinimalPlay, User, UserCheck, Users, Wrench } from "lucide-react"
import { SaunaMap, SaunaRooftop } from "@/components/sauna-diagrams"
import Diagram, { ArrowHead, type DiagramSpec } from "@/components/diagram"

const TOEI: DiagramSpec = {
  id: "toei",
  title: "サイトを直して公開する仕組みの全体図",
  wide: {
    w: 900, h: 314, top: 62,
    zones: [{ x: 338, y: 92, w: 368, h: 190, label: "GitHub（公開の作業を受け持つ）" }],
    nodes: [
      { id: "vp", x: 1, y: 88, w: 138, h: 60, icon: User, label: "副社長が頼む", tone: "person" },
      { id: "ai", x: 163, y: 76, w: 152, h: 84, icon: Sparkles, label: "自分のAI", sub: ["MuseやChatGPTが", "原稿を直す"], tone: "ai" },
      { id: "line", x: 1, y: 229, w: 138, h: 74, icon: MessageCircle, label: "LINEで頼む", sub: ["困りごとの相談も"], tone: "person" },
      { id: "sai", x: 163, y: 215, w: 152, h: 102, icon: Bot, label: "サイ坊", sub: ["スタジオサイタマのAI", "直したページを見せ、", "返事を受けて公開へ"], tone: "ai" },
      { id: "hub", x: 354, y: 134, w: 150, h: 106, icon: FolderGit2, label: "サイトの原本", sub: ["変更の申請を受け、", "履歴を残す"], tone: "system" },
      { id: "act", x: 540, y: 134, w: 150, h: 106, icon: ShieldCheck, label: "自動の検査", sub: ["GitHub Actionsが", "組み立てて調べる"], tone: "system" },
      { id: "site", x: 745, y: 134, w: 154, h: 106, icon: Globe, label: "本番のサイト", sub: ["申請を取り込むと", "自動で反映する"], tone: "goal" },
    ],
    edges: [
      { points: [[139, 118], [161, 118]] },
      { points: [[139, 266], [161, 266]] },
      { points: [[315, 118], [327, 118], [327, 170], [352, 170]] },
      { points: [[315, 266], [327, 266], [327, 204], [352, 204]] },
      { points: [[504, 187], [538, 187]] },
      { points: [[690, 187], [743, 187]] },
      { points: [[868, 134], [868, 98], [776, 98], [776, 132]], dashed: true, text: { x: 899, y: 84, value: ["自動で確かめ、失敗なら元に戻す"], anchor: "end" } },
      { points: [[822, 242], [822, 340], [429, 340], [429, 242]], dashed: true, both: true, text: { x: 625, y: 364, value: ["30分ごとに、中身が同じかを比べる"] } },
    ],
  },
  narrow: {
    w: 342, h: 676,
    zones: [{ x: 1, y: 222, w: 290, h: 248, label: "GitHub（公開の作業を受け持つ）", labelX: 17 }],
    nodes: [
      { id: "vp", x: 1, y: 1, w: 160, h: 62, icon: User, label: "副社長が頼む", tone: "person" },
      { id: "ai", x: 1, y: 94, w: 160, h: 102, icon: Sparkles, label: "自分のAI", sub: ["MuseやChatGPTが", "原稿を直す"], tone: "ai" },
      { id: "line", x: 181, y: 1, w: 160, h: 62, icon: MessageCircle, label: "LINEで頼む", sub: ["困りごとの相談も"], tone: "person" },
      { id: "sai", x: 181, y: 94, w: 160, h: 102, icon: Bot, label: "サイ坊", sub: ["スタジオサイタマのAI", "直したページを見せ、", "返事を受けて公開へ"], tone: "ai" },
      { id: "hub", x: 17, y: 274, w: 258, h: 74, icon: FolderGit2, label: "サイトの原本", sub: ["変更の申請を受け、履歴を残す"], tone: "system" },
      { id: "act", x: 17, y: 380, w: 258, h: 74, icon: ShieldCheck, label: "自動の検査", sub: ["GitHub Actionsが組み立てて調べる"], tone: "system" },
      { id: "site", x: 17, y: 510, w: 258, h: 92, icon: Globe, label: "本番のサイト", sub: ["申請を取り込むと自動で反映する。", "自動で確かめ、失敗なら元に戻す"], tone: "goal" },
    ],
    edges: [
      { points: [[81, 63], [81, 92]] },
      { points: [[261, 63], [261, 92]] },
      { points: [[81, 196], [81, 220]] },
      { points: [[261, 196], [261, 220]] },
      { points: [[146, 348], [146, 378]] },
      { points: [[146, 454], [146, 508]] },
      { points: [[277, 556], [318, 556], [318, 311], [277, 311]], dashed: true, both: true, text: { x: 17, y: 630, value: ["点線: 30分ごとに、原本と本番の", "中身が同じかを比べる"], anchor: "start" } },
    ],
  },
}

const MANAKA_UPDATE: DiagramSpec = {
  id: "manaka-update",
  title: "Slackで頼んで、サイトが更新されるまで",
  wide: {
    w: 900, h: 190,
    nodes: [
      { id: "ask", x: 1, y: 20, w: 158, h: 92, icon: Send, label: "担当者", sub: ["Slackに書いて頼む"], tone: "person" },
      { id: "ai", x: 189, y: 20, w: 158, h: 92, icon: Sparkles, label: "AI", sub: ["データの更新案を出す"], tone: "ai" },
      { id: "data", x: 565, y: 20, w: 158, h: 92, icon: Database, label: "データ", sub: ["番組・記事・道具"], tone: "system" },
      { id: "check", x: 377, y: 20, w: 158, h: 92, icon: UserCheck, label: "人が確かめる", sub: ["よければ公開する"], tone: "person" },
      { id: "site", x: 753, y: 20, w: 146, h: 92, icon: Globe, label: "間｜MA", sub: ["データからページ", "を組み立てる"], tone: "goal" },
    ],
    edges: [
      { points: [[159, 66], [187, 66]] },
      { points: [[347, 66], [375, 66]] },
      { points: [[535, 66], [563, 66]] },
      { points: [[723, 66], [751, 66]] },
      { points: [[456, 112], [456, 152], [80, 152], [80, 114]], dashed: true, text: { x: 268, y: 178, value: ["直したい所があれば、また頼む"] } },
    ],
  },
  narrow: {
    w: 342, h: 524,
    nodes: [
      { id: "ask", x: 1, y: 1, w: 258, h: 72, icon: Send, label: "担当者", sub: ["Slackに書いて頼む"], tone: "person" },
      { id: "ai", x: 1, y: 105, w: 258, h: 72, icon: Sparkles, label: "AI", sub: ["データの更新案を出す"], tone: "ai" },
      { id: "data", x: 1, y: 313, w: 258, h: 72, icon: Database, label: "データ", sub: ["番組・記事・道具"], tone: "system" },
      { id: "check", x: 1, y: 209, w: 258, h: 72, icon: UserCheck, label: "人が確かめる", sub: ["よければ公開する"], tone: "person" },
      { id: "site", x: 1, y: 417, w: 258, h: 72, icon: Globe, label: "間｜MA", sub: ["データからページを組み立てる"], tone: "goal" },
    ],
    edges: [
      { points: [[130, 73], [130, 103]] },
      { points: [[130, 177], [130, 207]] },
      { points: [[130, 281], [130, 311]] },
      { points: [[130, 385], [130, 415]] },
      { points: [[259, 245], [302, 245], [302, 37], [261, 37]], dashed: true, text: { x: 1, y: 512, value: ["点線: 直したい所があれば、また頼む"], anchor: "start" } },
    ],
  },
}

const INFAS: DiagramSpec = {
  id: "infas",
  title: "商談の記録を次の提案に生かす、スタジオサイタマの業務用の仕組み",
  wide: {
    w: 900, h: 310,
    zones: [{ x: 712, y: 60, w: 187, h: 232, label: "営業の仕事" }],
    nodes: [
      { id: "voice", x: 1, y: 62, w: 170, h: 82, icon: Mic, label: "商談・会議", sub: ["音声デバイスで記録"], tone: "person" },
      { id: "ai", x: 222, y: 62, w: 190, h: 82, icon: Sparkles, label: "AI", sub: ["文字に起こし、要点と", "次にやることをまとめる"], tone: "ai" },
      { id: "mail", x: 1, y: 182, w: 170, h: 52, icon: Mail, label: "メール", tone: "system" },
      { id: "deal", x: 1, y: 252, w: 170, h: 52, icon: Briefcase, label: "案件の情報", tone: "system" },
      { id: "log", x: 463, y: 126, w: 186, h: 100, icon: Clock, label: "取引先ごとの経緯", sub: ["時系列で見る", "過去の商談を探す"], tone: "system" },
      { id: "prep", x: 727, y: 96, w: 157, h: 52, icon: Presentation, label: "提案資料の準備", tone: "goal" },
      { id: "mailout", x: 727, y: 160, w: 157, h: 52, icon: Send, label: "連絡", tone: "goal" },
      { id: "check", x: 727, y: 224, w: 157, h: 52, icon: ClipboardCheck, label: "進み具合の確認", tone: "goal" },
    ],
    edges: [
      { points: [[171, 103], [220, 103]] },
      { points: [[412, 103], [556, 103], [556, 124]] },
      { points: [[171, 208], [461, 208]] },
      { points: [[171, 278], [436, 278], [436, 208], [461, 208]] },
      { points: [[649, 176], [710, 176]] },
      { points: [[806, 60], [806, 28], [86, 28], [86, 60]], dashed: true, text: { x: 450, y: 16, value: ["次の商談へ"] } },
    ],
  },
  narrow: {
    w: 342, h: 644,
    zones: [{ x: 1, y: 401, w: 290, h: 206, label: "営業の仕事" }],
    nodes: [
      { id: "voice", x: 1, y: 1, w: 290, h: 66, icon: Mic, label: "商談・会議", sub: ["音声デバイスで記録"], tone: "person" },
      { id: "ai", x: 1, y: 99, w: 290, h: 84, icon: Sparkles, label: "AI", sub: ["文字に起こし、要点と", "次にやることをまとめる"], tone: "ai" },
      { id: "mail", x: 1, y: 211, w: 138, h: 48, icon: Mail, label: "メール", tone: "system" },
      { id: "deal", x: 153, y: 211, w: 138, h: 48, icon: Briefcase, label: "案件の情報", tone: "system" },
      { id: "log", x: 1, y: 303, w: 290, h: 66, icon: Clock, label: "取引先ごとの経緯", sub: ["時系列で見る・過去の商談を探す"], tone: "system" },
      { id: "prep", x: 17, y: 437, w: 258, h: 46, icon: Presentation, label: "提案資料の準備", tone: "goal" },
      { id: "mailout", x: 17, y: 491, w: 258, h: 46, icon: Send, label: "連絡", tone: "goal" },
      { id: "check", x: 17, y: 545, w: 258, h: 46, icon: ClipboardCheck, label: "進み具合の確認", tone: "goal" },
    ],
    edges: [
      { points: [[146, 67], [146, 97]] },
      { points: [[146, 183], [146, 301]] },
      { points: [[70, 259], [70, 301]] },
      { points: [[222, 259], [222, 301]] },
      { points: [[146, 369], [146, 399]] },
      { points: [[291, 504], [320, 504], [320, 34], [293, 34]], dashed: true, text: { x: 1, y: 632, value: ["点線: 次の商談へ"], anchor: "start" } },
    ],
  },
}

// Benten: 事業とプロダクトの主体は Benten。自社は業務委託で支える側に描く。
const BENTEN: DiagramSpec = {
  id: "benten",
  title: "記録が、仕事で使える知識になるまで",
  wide: {
    w: 900, h: 352,
    zones: [
      { x: 1, y: 1, w: 898, h: 218, label: "Bentenが手がけること" },
      { x: 1, y: 254, w: 898, h: 96, label: "スタジオサイタマの支援（業務委託）" },
    ],
    nodes: [
      { id: "meet", x: 17, y: 40, w: 160, h: 46, icon: Users, label: "会議", tone: "person" },
      { id: "voice", x: 17, y: 98, w: 160, h: 46, icon: Mic, label: "音声デバイス", tone: "person" },
      { id: "chat", x: 17, y: 156, w: 160, h: 46, icon: MessageCircle, label: "チャット", tone: "person" },
      { id: "data", x: 232, y: 74, w: 186, h: 94, icon: Database, label: "データにする", sub: ["記録を集めて", "読み出せる形にする"], tone: "system" },
      { id: "know", x: 465, y: 74, w: 186, h: 94, icon: LibraryBig, label: "知識をためる", sub: ["人の主観や暗黙知を", "拾い上げる"], tone: "system" },
      { id: "ai", x: 698, y: 74, w: 186, h: 94, icon: Sparkles, label: "AIが使う", sub: ["ためた知識を", "現場の仕事に生かす"], tone: "goal" },
      { id: "s1", x: 17, y: 290, w: 204, h: 44, icon: Presentation, label: "企画と設計", tone: "system" },
      { id: "s2", x: 238, y: 290, w: 204, h: 44, icon: CodeXml, label: "開発", tone: "system" },
      { id: "s3", x: 459, y: 290, w: 204, h: 44, icon: BookOpen, label: "使い始めの案内", tone: "system" },
      { id: "s4", x: 680, y: 290, w: 204, h: 44, icon: Wrench, label: "改善", tone: "system" },
    ],
    edges: [
      { points: [[177, 63], [204, 63], [204, 121], [230, 121]] },
      { points: [[177, 121], [230, 121]] },
      { points: [[177, 179], [204, 179], [204, 121], [230, 121]] },
      { points: [[418, 121], [463, 121]] },
      { points: [[651, 121], [696, 121]] },
      { points: [[450, 254], [450, 221]] },
    ],
  },
  narrow: {
    w: 342, h: 602,
    zones: [
      { x: 1, y: 1, w: 340, h: 398, label: "Bentenが手がけること" },
      { x: 1, y: 434, w: 340, h: 166, label: "スタジオサイタマの支援（業務委託）" },
    ],
    nodes: [
      { id: "rec", x: 17, y: 38, w: 308, h: 66, icon: Mic, label: "日々の記録", sub: ["会議・音声デバイス・チャット"], tone: "person" },
      { id: "data", x: 17, y: 132, w: 308, h: 66, icon: Database, label: "データにする", sub: ["記録を集めて、読み出せる形にする"], tone: "system" },
      { id: "know", x: 17, y: 226, w: 308, h: 66, icon: LibraryBig, label: "知識をためる", sub: ["人の主観や暗黙知を拾い上げる"], tone: "system" },
      { id: "ai", x: 17, y: 320, w: 308, h: 66, icon: Sparkles, label: "AIが使う", sub: ["ためた知識を、現場の仕事に生かす"], tone: "goal" },
      { id: "s1", x: 17, y: 472, w: 162, h: 50, icon: Presentation, label: "企画と設計", tone: "system" },
      { id: "s2", x: 191, y: 472, w: 134, h: 50, icon: CodeXml, label: "開発", tone: "system" },
      { id: "s3", x: 17, y: 534, w: 162, h: 50, icon: BookOpen, label: "使い始めの案内", tone: "system" },
      { id: "s4", x: 191, y: 534, w: 134, h: 50, icon: Wrench, label: "改善", tone: "system" },
    ],
    edges: [
      { points: [[171, 104], [171, 130]] },
      { points: [[171, 198], [171, 224]] },
      { points: [[171, 292], [171, 318]] },
      { points: [[171, 434], [171, 401]] },
    ],
  },
}

const REALITY: DiagramSpec = {
  id: "reality",
  title: "記録を引き継ぎ、足していく流れ",
  wide: {
    w: 900, h: 208,
    nodes: [
      { id: "old", x: 1, y: 1, w: 196, h: 72, icon: Archive, label: "それまでのサイト", sub: ["レクチャーの記録87本"], tone: "system" },
      { id: "ask", x: 1, y: 120, w: 196, h: 72, icon: FileText, label: "運営メンバー", sub: ["原稿と画像を渡す"], tone: "person" },
      { id: "ai", x: 240, y: 120, w: 196, h: 72, icon: Sparkles, label: "AI", sub: ["記事のページをつくる"], tone: "ai" },
      { id: "check", x: 479, y: 120, w: 196, h: 72, icon: UserCheck, label: "人が確かめる", sub: ["よければ公開する"], tone: "person" },
      { id: "site", x: 719, y: 106, w: 180, h: 100, icon: Globe, label: "新しいサイト", sub: ["研究所のお知らせと", "レクチャーの記録"], tone: "goal" },
    ],
    edges: [
      { points: [[197, 37], [809, 37], [809, 104]], text: { x: 503, y: 24, value: ["見た目とURLを変えずに引き継ぐ"] } },
      { points: [[197, 156], [238, 156]] },
      { points: [[436, 156], [477, 156]] },
      { points: [[675, 156], [717, 156]] },
    ],
  },
  narrow: {
    w: 342, h: 520,
    nodes: [
      { id: "old", x: 1, y: 1, w: 290, h: 88, icon: Archive, label: "それまでのサイト", sub: ["レクチャーの記録87本を、", "見た目とURLを変えずに引き継ぐ"], tone: "system" },
      { id: "ask", x: 1, y: 117, w: 290, h: 68, icon: FileText, label: "運営メンバー", sub: ["原稿と画像を渡す"], tone: "person" },
      { id: "ai", x: 1, y: 217, w: 290, h: 68, icon: Sparkles, label: "AI", sub: ["記事のページをつくる"], tone: "ai" },
      { id: "check", x: 1, y: 317, w: 290, h: 68, icon: UserCheck, label: "人が確かめる", sub: ["よければ公開する"], tone: "person" },
      { id: "site", x: 1, y: 417, w: 290, h: 88, icon: Globe, label: "新しいサイト", sub: ["研究所のお知らせと", "レクチャーの記録"], tone: "goal" },
    ],
    edges: [
      { points: [[291, 45], [320, 45], [320, 461], [293, 461]] },
      { points: [[146, 185], [146, 215]] },
      { points: [[146, 285], [146, 315]] },
      { points: [[146, 385], [146, 415]] },
    ],
  },
}

// 現実科学研究所: 軸になる言葉から趣意書をつくり、そこから立ち上げの言葉をそろえる。
const REALITY_MANIFEST: DiagramSpec = {
  id: "reality-manifest",
  title: "「意志と責任」から、研究所の開設まで",
  wide: {
    w: 900, h: 236,
    zones: [{ x: 496, y: 1, w: 214, h: 226, label: "趣意書に合わせて整える" }],
    nodes: [
      { id: "axis", x: 1, y: 66, w: 196, h: 108, icon: Quote, label: "意志と責任", sub: ["いちばん大切にする", "ことを、言葉にする"], tone: "person" },
      { id: "doc", x: 244, y: 66, w: 206, h: 108, icon: FileText, label: "設立趣意書", sub: ["スタジオサイタマが第1稿", "藤井氏が仕上げる"], tone: "system" },
      { id: "press", x: 511, y: 40, w: 184, h: 50, icon: Newspaper, label: "プレスリリース", tone: "system" },
      { id: "top", x: 511, y: 100, w: 184, h: 50, icon: Globe, label: "トップページ", tone: "system" },
      { id: "page", x: 511, y: 160, w: 184, h: 50, icon: BookOpen, label: "趣意書のページ", tone: "system" },
      { id: "open", x: 757, y: 66, w: 142, h: 108, icon: LibraryBig, label: "開設", sub: ["2026年7月"], tone: "goal" },
    ],
    edges: [
      { points: [[197, 120], [242, 120]] },
      { points: [[450, 120], [494, 120]] },
      { points: [[710, 120], [755, 120]] },
    ],
  },
  narrow: {
    w: 342, h: 560,
    zones: [{ x: 1, y: 229, w: 290, h: 206, label: "趣意書に合わせて整える" }],
    nodes: [
      { id: "axis", x: 1, y: 1, w: 290, h: 72, icon: Quote, label: "意志と責任", sub: ["いちばん大切にすることを、言葉にする"], tone: "person" },
      { id: "doc", x: 1, y: 105, w: 290, h: 92, icon: FileText, label: "設立趣意書", sub: ["スタジオサイタマが第1稿を書き、", "藤井氏が仕上げる"], tone: "system" },
      { id: "press", x: 17, y: 265, w: 258, h: 46, icon: Newspaper, label: "プレスリリース", tone: "system" },
      { id: "top", x: 17, y: 319, w: 258, h: 46, icon: Globe, label: "トップページ", tone: "system" },
      { id: "page", x: 17, y: 373, w: 258, h: 46, icon: BookOpen, label: "趣意書のページ", tone: "system" },
      { id: "open", x: 1, y: 467, w: 290, h: 72, icon: LibraryBig, label: "開設", sub: ["2026年7月"], tone: "goal" },
    ],
    edges: [
      { points: [[146, 73], [146, 103]] },
      { points: [[146, 197], [146, 227]] },
      { points: [[146, 435], [146, 465]] },
    ],
  },
}

// 埼玉のAI: 業務はAIへ、人はその先へ。
const AI_BEYOND: DiagramSpec = {
  id: "ai-beyond",
  title: "業務はAIへ、人はその先へ",
  wide: {
    w: 900, h: 206,
    nodes: [
      { id: "ai", x: 1, y: 8, w: 264, h: 112, icon: Sparkles, label: "AIに任せる", sub: ["集める、まとめる、つくる、", "知らせるといった、決まった処理"], tone: "ai" },
      { id: "time", x: 318, y: 8, w: 264, h: 112, icon: Clock, label: "空いた時間を使う", sub: ["言葉になっていないものが出てくる", "会話や場をつくる"], tone: "system" },
      { id: "human", x: 635, y: 8, w: 264, h: 112, icon: Users, label: "人が向き合う", sub: ["会社だけが持つ感覚、", "現場の人しか知らない事情、", "判断の機微、無駄に見える話"], tone: "goal" },
    ],
    edges: [
      { points: [[265, 64], [316, 64]] },
      { points: [[582, 64], [633, 64]] },
      { points: [[767, 120], [767, 162], [133, 162], [133, 122]], dashed: true, text: { x: 450, y: 190, value: ["言葉になったものが、AIの新しい手がかりになる"] } },
    ],
  },
  narrow: {
    w: 342, h: 424,
    nodes: [
      { id: "ai", x: 1, y: 1, w: 290, h: 90, icon: Sparkles, label: "AIに任せる", sub: ["集める、まとめる、つくる、", "知らせるといった、決まった処理"], tone: "ai" },
      { id: "time", x: 1, y: 125, w: 290, h: 90, icon: Clock, label: "空いた時間を使う", sub: ["言葉になっていないものが出てくる", "会話や場をつくる"], tone: "system" },
      { id: "human", x: 1, y: 249, w: 290, h: 108, icon: Users, label: "人が向き合う", sub: ["会社だけが持つ感覚、", "現場の人しか知らない事情、", "判断の機微、無駄に見える話"], tone: "goal" },
    ],
    edges: [
      { points: [[146, 91], [146, 123]] },
      { points: [[146, 215], [146, 247]] },
      { points: [[291, 303], [322, 303], [322, 46], [293, 46]], dashed: true, text: { x: 1, y: 388, value: ["点線: 言葉になったものが、AIの新しい", "手がかりになる"], anchor: "start" } },
    ],
  },
}

// サイ坊: 頼まれてから、届けるまで。
const SAIBO_JOB: DiagramSpec = {
  id: "saibo-job",
  title: "頼まれてから、届けるまで",
  wide: {
    w: 900, h: 178,
    nodes: [
      { id: "ask", x: 1, y: 8, w: 154, h: 92, icon: MessageCircle, label: "人が頼む", sub: ["SlackやLINEの", "グループで"], tone: "person" },
      { id: "take", x: 187, y: 8, w: 154, h: 92, icon: Hand, label: "受け取る", sub: ["受け取った印を", "すぐに付ける"], tone: "ai" },
      { id: "work", x: 373, y: 8, w: 154, h: 92, icon: Bot, label: "仕事をする", sub: ["判断が要る所は、", "人に聞く"], tone: "ai" },
      { id: "check", x: 559, y: 8, w: 154, h: 92, icon: ClipboardCheck, label: "確かめる", sub: ["長い仕事は、別の", "AIが中身を見る"], tone: "ai" },
      { id: "send", x: 745, y: 8, w: 154, h: 92, icon: Send, label: "届ける", sub: ["頼まれた会話に", "戻って返す"], tone: "goal" },
    ],
    edges: [
      { points: [[155, 54], [185, 54]] },
      { points: [[341, 54], [371, 54]] },
      { points: [[527, 54], [557, 54]] },
      { points: [[713, 54], [743, 54]] },
      { points: [[636, 100], [636, 138], [450, 138], [450, 102]], dashed: true, text: { x: 543, y: 164, value: ["足りなければ、やり直す"] } },
    ],
  },
  narrow: {
    w: 342, h: 512,
    nodes: [
      { id: "ask", x: 1, y: 1, w: 290, h: 72, icon: MessageCircle, label: "人が頼む", sub: ["SlackやLINEのグループで"], tone: "person" },
      { id: "take", x: 1, y: 105, w: 290, h: 72, icon: Hand, label: "受け取る", sub: ["受け取った印を、すぐに付ける"], tone: "ai" },
      { id: "work", x: 1, y: 209, w: 290, h: 72, icon: Bot, label: "仕事をする", sub: ["判断が要る所は、人に聞く"], tone: "ai" },
      { id: "check", x: 1, y: 313, w: 290, h: 72, icon: ClipboardCheck, label: "確かめる", sub: ["長い仕事は、別のAIが中身を見る"], tone: "ai" },
      { id: "send", x: 1, y: 417, w: 290, h: 72, icon: Send, label: "届ける", sub: ["頼まれた会話に戻って返す"], tone: "goal" },
    ],
    edges: [
      { points: [[146, 73], [146, 103]] },
      { points: [[146, 177], [146, 207]] },
      { points: [[146, 281], [146, 311]] },
      { points: [[146, 385], [146, 415]] },
      { points: [[291, 349], [322, 349], [322, 245], [293, 245]], dashed: true, text: { x: 1, y: 506, value: ["点線: 足りなければ、やり直す"], anchor: "start" } },
    ],
  },
}

// サイ坊: 話したことが巡る、サイ🦏クル。
const SAIBO_CYCLE: DiagramSpec = {
  id: "saibo-cycle",
  title: "話したことが巡る道すじ",
  wide: {
    w: 900, h: 326,
    image: { href: "/images/saibo/saibo-run.webp", x: 390, y: 98, w: 120, h: 130 },
    nodes: [
      { id: "talk", x: 336, y: 1, w: 228, h: 74, icon: Users, label: "人が話す・頼む", sub: ["関心、得意なこと、困りごと"], tone: "person" },
      { id: "take", x: 651, y: 126, w: 228, h: 74, icon: Bot, label: "サイ坊が受け取る", sub: ["会話に入って、発言を読む"], tone: "ai" },
      { id: "keep", x: 336, y: 251, w: 228, h: 74, icon: LibraryBig, label: "会社の記憶になる", sub: ["会社ごとに分けて、書きためる"], tone: "system" },
      { id: "back", x: 21, y: 126, w: 228, h: 74, icon: Send, label: "場に返す", sub: ["答えや仕事、提案にして"], tone: "goal" },
    ],
    edges: [
      { points: [[564, 38], [765, 38], [765, 124]], radius: 60 },
      { points: [[765, 200], [765, 288], [566, 288]], radius: 60 },
      { points: [[336, 288], [135, 288], [135, 202]], radius: 60 },
      { points: [[135, 126], [135, 38], [334, 38]], radius: 60 },
    ],
  },
  narrow: {
    w: 342, h: 436,
    image: { href: "/images/saibo/saibo-run.webp", x: 125, y: 226, w: 92, h: 100 },
    nodes: [
      { id: "talk", x: 61, y: 1, w: 220, h: 74, icon: Users, label: "人が話す・頼む", sub: ["関心、得意なこと、困りごと"], tone: "person" },
      { id: "take", x: 181, y: 122, w: 160, h: 92, icon: Bot, label: "受け取る", sub: ["サイ坊が会話に", "入って、発言を読む"], tone: "ai" },
      { id: "keep", x: 61, y: 344, w: 220, h: 74, icon: LibraryBig, label: "会社の記憶になる", sub: ["会社ごとに分けて、書きためる"], tone: "system" },
      { id: "back", x: 1, y: 122, w: 160, h: 92, icon: Send, label: "場に返す", sub: ["答えや仕事、", "提案にして"], tone: "goal" },
    ],
    edges: [
      { points: [[281, 38], [312, 38], [312, 120]], radius: 28 },
      { points: [[312, 214], [312, 381], [283, 381]], radius: 28 },
      { points: [[61, 381], [30, 381], [30, 216]], radius: 28 },
      { points: [[30, 122], [30, 38], [59, 38]], radius: 28 },
    ],
  },
}

// 声の記録: どの AI からも、同じ記録を読みに行く。
const VOICE_HUB: DiagramSpec = {
  id: "voice-hub",
  title: "集める場所はひとつ、使うAIは自由に",
  wide: {
    w: 900, h: 296,
    zones: [
      { x: 1, y: 1, w: 236, h: 294, label: "集めるもの" },
      { x: 663, y: 1, w: 236, h: 294, label: "ふだん使うAI" },
    ],
    nodes: [
      { id: "life", x: 17, y: 42, w: 204, h: 50, icon: Mic, label: "日々の会話の録音", tone: "person" },
      { id: "meet", x: 17, y: 104, w: 204, h: 50, icon: Users, label: "会議の録音", tone: "person" },
      { id: "chat", x: 17, y: 166, w: 204, h: 50, icon: MessageCircle, label: "チャット", tone: "person" },
      { id: "work", x: 17, y: 228, w: 204, h: 50, icon: History, label: "AIとの作業の履歴", tone: "person" },
      { id: "hub", x: 344, y: 96, w: 212, h: 104, icon: LibraryBig, label: "ひとつの記録", sub: ["整えたまとめと、", "もとの文字や音声"], tone: "goal" },
      { id: "gpt", x: 679, y: 42, w: 204, h: 50, icon: Sparkles, label: "ChatGPT", tone: "ai" },
      { id: "claude", x: 679, y: 104, w: 204, h: 50, icon: Sparkles, label: "Claude", tone: "ai" },
      { id: "grok", x: 679, y: 166, w: 204, h: 50, icon: Sparkles, label: "Grok", tone: "ai" },
      { id: "muse", x: 679, y: 228, w: 204, h: 50, icon: Sparkles, label: "Muse", tone: "ai" },
    ],
    edges: [
      { points: [[237, 148], [342, 148]], text: { x: 290, y: 136, value: ["集める"] } },
      { points: [[663, 148], [558, 148]], text: { x: 610, y: 118, value: ["必要なときに", "読みに行く"] } },
    ],
  },
  narrow: {
    w: 342, h: 500,
    zones: [
      { x: 1, y: 1, w: 340, h: 152, label: "集めるもの" },
      { x: 1, y: 347, w: 340, h: 152, label: "ふだん使うAI" },
    ],
    nodes: [
      { id: "life", x: 13, y: 36, w: 152, h: 46, icon: Mic, label: "会話の録音", tone: "person" },
      { id: "meet", x: 177, y: 36, w: 152, h: 46, icon: Users, label: "会議の録音", tone: "person" },
      { id: "chat", x: 13, y: 94, w: 152, h: 46, icon: MessageCircle, label: "チャット", tone: "person" },
      { id: "work", x: 177, y: 94, w: 152, h: 46, icon: History, label: "AIとの作業", tone: "person" },
      { id: "hub", x: 36, y: 207, w: 270, h: 84, icon: LibraryBig, label: "ひとつの記録", sub: ["整えたまとめと、もとの文字や音声"], tone: "goal" },
      { id: "gpt", x: 13, y: 382, w: 152, h: 46, icon: Sparkles, label: "ChatGPT", tone: "ai" },
      { id: "claude", x: 177, y: 382, w: 152, h: 46, icon: Sparkles, label: "Claude", tone: "ai" },
      { id: "grok", x: 13, y: 440, w: 152, h: 46, icon: Sparkles, label: "Grok", tone: "ai" },
      { id: "muse", x: 177, y: 440, w: 152, h: 46, icon: Sparkles, label: "Muse", tone: "ai" },
    ],
    edges: [
      { points: [[171, 153], [171, 205]], text: { x: 184, y: 183, value: ["集める"], anchor: "start" } },
      { points: [[171, 347], [171, 293]], text: { x: 184, y: 325, value: ["必要なときに読みに行く"], anchor: "start" } },
    ],
  },
}

// まなか: 声が言葉になり、積み重なるまで。音の波 → 言葉 → 置き場。
const BARS = [10, 22, 40, 66, 44, 26, 58, 92, 70, 48, 30, 54, 84, 120, 88, 52, 34, 62, 96, 60, 38, 24, 46, 70, 42, 22, 12]
const WORDS: [string, number, number, number][] = [["無駄", 384, 150, 70], ["内省", 478, 120, 70], ["間", 440, 196, 56], ["密", 532, 182, 56], ["音の言葉", 478, 246, 96]]
const STORE = [["文章", FileText], ["写真", Camera], ["言葉", Quote], ["番組", TvMinimalPlay], ["記事", Newspaper], ["道具", Package]] as const

function Voice({ narrow = false }: { narrow?: boolean }) {
  const id = narrow ? "voice-narrow" : "voice-wide"
  const heads = [["話す", "会議も収録も録音する"], ["問う・言い換える・組み立てる", "合う言葉を探し、関係をまとめる"], ["留める・積み重ねる", "公開して、データで持つ"]]
  const at = narrow ? [[0, 20], [0, 224], [0, 478]] : [[14, 62], [338, 62], [646, 62]]
  const wave = narrow ? [40, 128] : [14, 190]
  const move = narrow ? [-310, 146] : [0, 0]
  const store = narrow ? [0, 516] : [646, 112]
  return (
    <svg viewBox={narrow ? "0 0 342 730" : "0 36 900 336"} className={`h-auto w-full font-japanese ${narrow ? "max-w-[26rem] lg:hidden" : "hidden lg:block"}`} aria-hidden="true">
      <defs><ArrowHead id={id} /></defs>
      {heads.map(([head, text], i) => (
        <g key={head}>
          <text x={at[i][0]} y={at[i][1]} fontSize="17" fontWeight="700" fill="#1f2937">{head}</text>
          <text x={at[i][0]} y={at[i][1] + 23} fontSize="12.5" fill="#475569">{text}</text>
        </g>
      ))}
      {BARS.map((h, i) => (
        <rect key={i} x={wave[0] + i * 9.4} y={wave[1] - h / 2} width="4.6" height={h} rx="2.3" fill={i > 20 ? "#a4c1ff" : i % 3 === 0 ? "#81a4ff" : "#2563eb"} />
      ))}
      <path d={narrow ? "M258 196 V238" : "M284 190 H340"} fill="none" stroke="#5b7fc7" strokeWidth="1.6" markerEnd={`url(#${id})`} />
      <g transform={`translate(${move[0]} ${move[1]})`}>
        <path d="M419 150 Q450 140 478 136 M512 136 Q552 150 560 180 M468 212 H532 M486 230 Q500 236 512 246" fill="none" stroke="#a4c1ff" strokeWidth="1.5" strokeDasharray="4 4" />
        {WORDS.map(([word, x, y, w]) => (
          <g key={word}>
            <rect x={x} y={y} width={w} height="34" rx="17" fill={word === "間" ? "#2563eb" : "#eef4ff"} stroke="#2563eb" strokeWidth="1.4" />
            <text x={x + w / 2} y={y + 22.5} fontSize="15" fontWeight="700" textAnchor="middle" fill={word === "間" ? "#fff" : "#1f2937"}>{word}</text>
          </g>
        ))}
      </g>
      <path d={narrow ? "M258 438 V484" : "M604 190 H634"} fill="none" stroke="#5b7fc7" strokeWidth="1.6" markerEnd={`url(#${id})`} />
      {STORE.map(([label, Icon], i) => {
        const x = store[0] + (i % 3) * (narrow ? 112 : 86)
        const y = store[1] + Math.floor(i / 3) * 84
        const w = narrow ? 102 : 78
        return (
          <g key={label}>
            <rect x={x + 1} y={y} width={w} height="74" rx="10" fill="#fff" stroke="#a4c1ff" strokeWidth="1.4" />
            <Icon x={x + 1 + w / 2 - 11} y={y + 13} width={22} height={22} color="#2563eb" strokeWidth={1.7} />
            <text x={x + 1 + w / 2} y={y + 56} fontSize="13.5" fontWeight="700" textAnchor="middle" fill="#1f2937">{label}</text>
          </g>
        )
      })}
      {narrow ? (
        <>
          <path d="M328 595 H332 Q338 595 338 589 V134 Q338 128 332 128 H304" fill="none" stroke="#5b7fc7" strokeWidth="1.6" strokeDasharray="5 5" markerEnd={`url(#${id})`} />
          <text x="0" y="714" fontSize="12.5" fontWeight="500" fill="#475569">点線: 積み重ねた言葉を持って、また話す</text>
        </>
      ) : (
        <>
          <path d="M772 280 V326 Q772 336 762 336 H150 Q140 336 140 326 V262" fill="none" stroke="#5b7fc7" strokeWidth="1.6" strokeDasharray="5 5" markerEnd={`url(#${id})`} />
          <text x="456" y="362" fontSize="12.5" fontWeight="500" textAnchor="middle" fill="#475569">積み重ねた言葉を持って、また話す</text>
        </>
      )}
    </svg>
  )
}

function ManakaVoice() {
  return (
    <figure className="mt-10 max-w-4xl">
      <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800">声が言葉になり、積み重なるまで</figcaption>
      <div role="img" aria-label="話したことを録音し、問いかけと言い換えで言葉にし、番組や記事として公開しながら、文章・写真・言葉・番組・記事・道具のデータとして積み重ね、それを持ってまた話す。" className="mt-6">
        <Voice />
        <Voice narrow />
      </div>
    </figure>
  )
}

// まなか: 言葉の移り変わり。
function ManakaWords() {
  const words = [["無駄", "2025年", "10月"], ["内省", "2026年", "1月"], ["間", "2026年", "2〜3月"], ["密と間", "2026年", "5月"], ["写真と音の言葉", "2026年", "8〜9月"]]
  return (
    <figure className="mt-10 max-w-4xl">
      <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800">中心にあった言葉の移り変わり（5つ）</figcaption>
      <ol role="list" className="relative mt-6 grid grid-cols-5 before:absolute before:left-[10%] before:right-[10%] before:top-[31px] max-[359px]:before:top-[26px] before:h-[1.5px] before:bg-blue-300 before:content-[''] md:before:top-[51px]">
        {words.map(([word, year, month]) => (
          <li key={word} className="relative flex flex-col items-center text-center">
            <span className={`flex h-[62px] w-[62px] max-[359px]:h-[52px] max-[359px]:w-[52px] items-center justify-center rounded-full border-[1.5px] border-blue-600 japanese-text text-[14px] leading-tight md:h-[102px] md:w-[102px] md:text-[20px] ${word === "間" ? "bg-blue-600 text-white" : "bg-white text-slate-800"}`}>
              <span>{word === "写真と音の言葉" ? <span className="block text-[12px] max-[359px]:text-[11px] md:text-[18px]">写真と<br />音の言葉</span> : word}</span>
            </span>
            <span className="mt-3 font-japanese text-[12px] leading-[1.5] text-slate-600 md:text-[14px]">{year}<br className="md:hidden" />{month}</span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

export type DiagramKey = "toei-publish" | "manaka-words" | "manaka-voice" | "manaka-update" | "infas-sales" | "ai-beyond" | "saibo-job" | "saibo-cycle" | "voice-hub" | "benten-flow" | "reality-flow" | "reality-manifest" | "sauna-rooftop" | "sauna-map"

export default function ProjectDiagram({ name }: { name: DiagramKey }) {
  switch (name) {
    case "toei-publish":
      return <Diagram spec={TOEI} alt="副社長が自分のAIに頼むか、LINEでサイ坊に頼むと、AIが原稿を直し、GitHubにあるサイトの原本へ変更を申請する。GitHub Actionsが検査し、申請を取り込むと本番のサイトに自動で反映する。自動で確かめて、失敗したら元に戻し、30分ごとに原本と本番のサイトの中身が同じかを比べる。LINEでは困りごとの相談もできる。" />
    case "manaka-update":
      return <Diagram spec={MANAKA_UPDATE} alt="担当者がSlackで頼むと、AIがデータの更新案を出し、人が確かめてから番組・記事・道具のデータに入れ、サイトのページを組み立てて公開する。" />
    case "infas-sales":
      return <Diagram spec={INFAS} alt="スタジオサイタマが自分たちの業務用につくった仕組み。商談や会議の音声をAIが文字に起こして要点と次にやることをまとめ、メールや案件の情報と合わせて取引先ごとの経緯にし、提案資料の準備、連絡、進み具合の確認に使い、次の商談につなげる。" />
    case "benten-flow":
      return <Diagram spec={BENTEN} alt="Bentenは、会議・音声デバイス・チャットの記録をデータにし、人の主観や暗黙知を拾って知識としてため、AIが現場の仕事に生かせるようにする。スタジオサイタマは業務委託を受けて、企画と設計、開発、使い始めの案内、改善を支援する。" />
    case "reality-flow":
      return <Diagram spec={REALITY} alt="それまでのサイトのレクチャーの記録87本は、見た目とURLを変えずに新しいサイトへ引き継いだ。新しい記事は、運営メンバーが原稿と画像を渡すとAIがページをつくり、人が確かめてから公開する。" />
    case "reality-manifest":
      return <Diagram spec={REALITY_MANIFEST} alt="はじめに、いちばん大切にすることを「意志と責任」という言葉にした。それをもとに設立趣意書をつくり、スタジオサイタマが第1稿を書き、藤井氏が仕上げた。プレスリリース、トップページ、趣意書のページの言葉を趣意書に合わせて整え、2026年7月に研究所が開設された。" />
    case "ai-beyond":
      return <Diagram spec={AI_BEYOND} alt="集める、まとめる、つくる、知らせるといった決まった処理をAIに任せる。空いた時間で、まだ言葉になっていないものが出てくる会話や場をつくる。人は、会社だけが持つ感覚、現場の人しか知らない事情、判断の機微、無駄に見える話に向き合う。言葉になったものが、AIの新しい手がかりになる。" />
    case "saibo-job":
      return <Diagram spec={SAIBO_JOB} alt="人がSlackやLINEのグループで頼む。サイ坊が、受け取った印をすぐに付ける。仕事をし、判断が要る所は人に聞く。長い仕事は別のAIが中身を確かめ、足りなければやり直す。頼まれた会話に戻って届ける。" />
    case "saibo-cycle":
      return <Diagram spec={SAIBO_CYCLE} alt="人が話す、または頼む。サイ坊が会話に入って受け取る。会社ごとに分けた記憶になる。答えや仕事、提案にして場に返す。それがまた、次の会話を生む。" />
    case "voice-hub":
      return <Diagram spec={VOICE_HUB} alt="日々の会話の録音、会議の録音、チャット、AIとの作業の履歴を、ひとつの記録に集める。記録には、整えたまとめと、もとの文字や音声が入っている。ChatGPT、Claude、Grok、Museが、必要なときに同じ記録を読みに行く。" />
    case "sauna-rooftop":
      return <SaunaRooftop />
    case "sauna-map":
      return <SaunaMap />
    case "manaka-voice":
      return <ManakaVoice />
    case "manaka-words":
      return <ManakaWords />
  }
}
