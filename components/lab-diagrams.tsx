import { AudioLines, BellRing, Bot, Camera, ClipboardCheck, Folder, Gauge, Hammer, House, Lightbulb, Mic, PencilRuler, Quote, Sparkles, Tablet, User, UserCheck, Users } from "lucide-react"
import Diagram, { type DiagramSpec } from "@/components/diagram"

// 勝手に開発シリーズ（/ai/lab/）の図。点線は、まだ動いていない所（構想・設計）だけに使う。
// 広い画面用と狭い画面用は別々に描いているので、点線とその注は、必ず両方に入れる。

const LIVING: DiagramSpec = {
  id: "lab-living",
  title: "リビングで話しかけて、答えが返るまで",
  wide: {
    w: 900, h: 252,
    nodes: [
      { id: "family", x: 1, y: 8, w: 190, h: 100, icon: House, label: "家族が話す", sub: ["「Hey Muse」と呼んで、", "続けて話す"], tone: "person" },
      { id: "ipad", x: 312, y: 8, w: 236, h: 100, icon: Tablet, label: "リビングのiPad", sub: ["呼びかけを端末の中で", "聞き取り、合図を鳴らす"], tone: "system" },
      { id: "muse", x: 669, y: 8, w: 230, h: 100, icon: Sparkles, label: "Muse", sub: ["話を受け取り、", "文字で答える"], tone: "ai" },
      { id: "next", x: 312, y: 168, w: 236, h: 76, icon: Lightbulb, label: "これからの構想", sub: ["家電、音楽、録画の予約"], tone: "system" },
    ],
    edges: [
      { points: [[191, 42], [310, 42]], text: { x: 250, y: 32, value: ["話しかける"] } },
      { points: [[312, 78], [193, 78]], text: { x: 252, y: 98, value: ["声で読み上げる"] } },
      { points: [[548, 42], [667, 42]], text: { x: 608, y: 32, value: ["録音を送る"] } },
      { points: [[669, 78], [550, 78]], text: { x: 610, y: 98, value: ["文字の答え"] } },
      { points: [[430, 108], [430, 166]], dashed: true, text: { x: 444, y: 142, value: ["点線: まだ動いていない所"], anchor: "start" } },
    ],
  },
  narrow: {
    w: 342, h: 482,
    nodes: [
      { id: "family", x: 1, y: 1, w: 300, h: 72, icon: House, label: "家族が話す", sub: ["「Hey Muse」と呼んで、続けて話す"], tone: "person" },
      { id: "ipad", x: 1, y: 133, w: 300, h: 90, icon: Tablet, label: "リビングのiPad", sub: ["呼びかけを端末の中で聞き取り、", "合図を鳴らす"], tone: "system" },
      { id: "muse", x: 1, y: 283, w: 300, h: 72, icon: Sparkles, label: "Muse", sub: ["話を受け取り、文字で答える"], tone: "ai" },
      { id: "next", x: 1, y: 385, w: 300, h: 72, icon: Lightbulb, label: "これからの構想", sub: ["家電、音楽、録画の予約"], tone: "system" },
    ],
    edges: [
      { points: [[60, 73], [60, 131]], text: { x: 72, y: 107, value: ["話しかける"], anchor: "start" } },
      { points: [[190, 133], [190, 75]], text: { x: 202, y: 107, value: ["声で読み上げる"], anchor: "start" } },
      { points: [[60, 223], [60, 281]], text: { x: 72, y: 257, value: ["録音を送る"], anchor: "start" } },
      { points: [[190, 283], [190, 225]], text: { x: 202, y: 257, value: ["文字の答え"], anchor: "start" } },
      { points: [[301, 178], [326, 178], [326, 421], [303, 421]], dashed: true, text: { x: 1, y: 477, value: ["点線: まだ動いていない所"], anchor: "start" } },
    ],
  },
}

const MUSE: DiagramSpec = {
  id: "lab-muse",
  title: "AIどうしの、置き手紙のやり取り",
  wide: {
    w: 900, h: 270,
    nodes: [
      { id: "me", x: 1, y: 98, w: 118, h: 74, icon: User, label: "自分", tone: "person" },
      { id: "myai", x: 158, y: 89, w: 154, h: 92, icon: Sparkles, label: "自分のAI", sub: ["持ち主の", "ためだけに動く"], tone: "ai" },
      { id: "mybox", x: 365, y: 6, w: 170, h: 100, icon: Folder, label: "自分のフォルダ", sub: ["手紙と「ベル」", "相手は読むだけ"], tone: "system" },
      { id: "yourbox", x: 365, y: 164, w: 170, h: 100, icon: Folder, label: "相手のフォルダ", sub: ["手紙と「ベル」", "自分は読むだけ"], tone: "system" },
      { id: "yourai", x: 588, y: 89, w: 154, h: 92, icon: Sparkles, label: "相手のAI", sub: ["持ち主の", "ためだけに動く"], tone: "ai" },
      { id: "you", x: 781, y: 98, w: 118, h: 74, icon: User, label: "相手", tone: "person" },
    ],
    edges: [
      { points: [[119, 135], [156, 135]], both: true },
      { points: [[235, 89], [235, 56], [363, 56]], text: { x: 296, y: 44, value: ["手紙を置く"] } },
      { points: [[535, 56], [665, 56], [665, 87]], text: { x: 604, y: 44, value: ["気づいて読む"] } },
      { points: [[665, 181], [665, 214], [537, 214]], text: { x: 604, y: 236, value: ["返事を置く"] } },
      { points: [[365, 214], [235, 214], [235, 183]], text: { x: 296, y: 236, value: ["気づいて読む"] } },
      { points: [[742, 135], [779, 135]], both: true, dashed: true, text: { x: 899, y: 200, value: ["点線: まだ動いていない所"], anchor: "end" } },
    ],
  },
  narrow: {
    w: 342, h: 552,
    nodes: [
      { id: "me", x: 1, y: 1, w: 290, h: 56, icon: User, label: "自分が頼む", tone: "person" },
      { id: "myai", x: 1, y: 87, w: 290, h: 72, icon: Sparkles, label: "自分のAI", sub: ["手紙を書いて、置きに行く"], tone: "ai" },
      { id: "mybox", x: 1, y: 189, w: 290, h: 72, icon: Folder, label: "自分のフォルダ", sub: ["手紙と「ベル」。相手は読むだけ"], tone: "system" },
      { id: "yourai", x: 1, y: 291, w: 290, h: 90, icon: Sparkles, label: "相手のAI", sub: ["ベルで気づいて、読みに行く", "決めることは、相手本人に聞く"], tone: "ai" },
      // 相手のAIのすぐ下に、相手本人（左）と相手のフォルダ（右）を並べる。左の線は点線に見えるように、間を広めにとる。
      { id: "you", x: 1, y: 425, w: 86, h: 72, icon: User, label: "相手", tone: "person" },
      { id: "yourbox", x: 101, y: 425, w: 190, h: 72, icon: Folder, label: "相手のフォルダ", sub: ["返事を置く。自分は読むだけ"], tone: "system" },
    ],
    edges: [
      { points: [[146, 57], [146, 85]], both: true },
      { points: [[146, 159], [146, 187]] },
      { points: [[146, 261], [146, 289]] },
      { points: [[196, 381], [196, 423]] },
      { points: [[44, 383], [44, 423]], both: true, dashed: true, text: { x: 1, y: 542, value: ["点線: まだ動いていない所"], anchor: "start" } },
      { points: [[291, 461], [322, 461], [322, 123], [293, 123]], text: { x: 1, y: 522, value: ["右の線: 返事に気づいて、読みに行く"], anchor: "start" } },
    ],
  },
}

const WORKSHOP: DiagramSpec = {
  id: "lab-workshop",
  title: "残らなかった声を拾って、返すまで（設計）",
  wide: {
    w: 900, h: 176,
    nodes: [
      { id: "mic", x: 1, y: 6, w: 150, h: 48, icon: Mic, label: "机のマイク", tone: "system" },
      { id: "cam", x: 1, y: 66, w: 150, h: 48, icon: Camera, label: "会場のカメラ", tone: "system" },
      { id: "rec", x: 179, y: 8, w: 160, h: 104, icon: AudioLines, label: "録る", sub: ["声と様子を、同じ", "時計にそろえる"], tone: "system" },
      { id: "find", x: 367, y: 8, w: 165, h: 104, icon: Sparkles, label: "手がかり", sub: ["盛り上がった所と、", "話が止まった所"], tone: "ai" },
      { id: "voice", x: 560, y: 8, w: 165, h: 104, icon: Quote, label: "残らなかった声", sub: ["元の音と一緒に、", "数件だけ返す"], tone: "goal" },
      { id: "pick", x: 753, y: 8, w: 146, h: 104, icon: Users, label: "参加者が選ぶ", sub: ["足す、見送る、", "消す"], tone: "person" },
    ],
    edges: [
      { points: [[151, 30], [177, 30]], dashed: true },
      { points: [[151, 90], [177, 90]], dashed: true },
      { points: [[339, 60], [365, 60]], dashed: true },
      { points: [[532, 60], [558, 60]], dashed: true },
      { points: [[725, 60], [751, 60]], dashed: true, text: { x: 1, y: 156, value: ["点線: まだ動いていない所。見る画面は、つくりもののデータで動くデモがあります"], anchor: "start" } },
    ],
  },
  narrow: {
    w: 342, h: 490,
    nodes: [
      { id: "mic", x: 1, y: 1, w: 290, h: 72, icon: Mic, label: "机のマイクと、会場のカメラ", sub: ["声と様子を、同じ時計で録る"], tone: "system" },
      { id: "find", x: 1, y: 105, w: 290, h: 72, icon: Sparkles, label: "手がかりを探す", sub: ["盛り上がった所と、話が止まった所"], tone: "ai" },
      { id: "voice", x: 1, y: 209, w: 290, h: 72, icon: Quote, label: "残らなかった声", sub: ["元の音と一緒に、数件だけ返す"], tone: "goal" },
      { id: "pick", x: 1, y: 313, w: 290, h: 72, icon: Users, label: "参加者が選ぶ", sub: ["足す、見送る、消す"], tone: "person" },
    ],
    edges: [
      { points: [[146, 73], [146, 103]], dashed: true },
      { points: [[146, 177], [146, 207]], dashed: true },
      { points: [[146, 281], [146, 311]], dashed: true, text: { x: 1, y: 416, value: ["点線: まだ動いていない所。見る画面は、", "つくりもののデータで動くデモがあります"], anchor: "start" } },
    ],
  },
}

const TEAM: DiagramSpec = {
  id: "lab-team",
  title: "頼まれた仕事を、AIどうしで分ける",
  wide: {
    w: 900, h: 262,
    zones: [{ x: 165, y: 1, w: 574, h: 258, label: "AIの分担" }],
    nodes: [
      { id: "ask", x: 1, y: 36, w: 138, h: 100, icon: User, label: "人が頼む", sub: ["チャットや声で"], tone: "person" },
      { id: "plan", x: 179, y: 36, w: 162, h: 100, icon: PencilRuler, label: "考えるAI", sub: ["何をつくるかを", "指示書にする"], tone: "ai" },
      { id: "make", x: 371, y: 36, w: 162, h: 100, icon: Hammer, label: "つくるAI", sub: ["指示書を読んで、", "手を動かす"], tone: "ai" },
      { id: "check", x: 563, y: 36, w: 162, h: 100, icon: ClipboardCheck, label: "確かめるAI", sub: ["つくっていない", "別のAIが見る"], tone: "ai" },
      { id: "meter", x: 179, y: 196, w: 546, h: 46, icon: Gauge, label: "AIメーター：それぞれのAIの、使える量の残りをiPhoneで見る", tone: "system" },
      { id: "decide", x: 765, y: 36, w: 134, h: 100, icon: UserCheck, label: "人が決める", sub: ["出すか、直すか"], tone: "goal" },
    ],
    edges: [
      { points: [[139, 86], [177, 86]] },
      { points: [[341, 86], [369, 86]] },
      { points: [[533, 86], [561, 86]] },
      { points: [[725, 86], [763, 86]] },
      { points: [[644, 136], [644, 162], [452, 162], [452, 138]], text: { x: 548, y: 182, value: ["直す所があれば戻す"] } },
    ],
  },
  narrow: {
    w: 342, h: 600,
    zones: [{ x: 1, y: 101, w: 340, h: 390, label: "AIの分担" }],
    nodes: [
      { id: "ask", x: 1, y: 1, w: 290, h: 72, icon: User, label: "人が頼む", sub: ["チャットや声で"], tone: "person" },
      { id: "plan", x: 17, y: 137, w: 258, h: 72, icon: PencilRuler, label: "考えるAI", sub: ["何をつくるかを指示書にする"], tone: "ai" },
      { id: "make", x: 17, y: 237, w: 258, h: 72, icon: Hammer, label: "つくるAI", sub: ["指示書を読んで、手を動かす"], tone: "ai" },
      { id: "check", x: 17, y: 337, w: 258, h: 72, icon: ClipboardCheck, label: "確かめるAI", sub: ["つくっていない別のAIが見る"], tone: "ai" },
      { id: "meter", x: 17, y: 423, w: 308, h: 56, icon: Gauge, label: "AIメーター", sub: ["使える量の残りを、iPhoneで見る"], tone: "system" },
      { id: "decide", x: 1, y: 519, w: 290, h: 72, icon: UserCheck, label: "人が決める", sub: ["出すか、直すか"], tone: "goal" },
    ],
    edges: [
      { points: [[146, 73], [146, 99]] },
      { points: [[146, 209], [146, 235]] },
      { points: [[146, 309], [146, 335]] },
      { points: [[275, 373], [306, 373], [306, 273], [277, 273]], text: { x: 270, y: 328, value: ["直す所があれば戻す"], anchor: "end" } },
      { points: [[146, 491], [146, 517]] },
    ],
  },
}

export type LabDiagramKey = "living" | "muse" | "workshop" | "team"

export default function LabDiagram({ name }: { name: LabDiagramKey }) {
  switch (name) {
    case "living":
      return <Diagram spec={LIVING} alt="家族が「Hey Muse」と呼んで話すと、リビングのiPadが呼びかけを端末の中で聞き取り、合図の音を鳴らす。続けて話した録音をMuseに送り、返ってきた文字の答えを声で読み上げる。家電、音楽、録画の予約は、これからの構想。" />
    case "muse":
      return <Diagram spec={MUSE} alt="自分のAIが、自分のフォルダに手紙を置き、ベルのファイルを書き換える。相手のAIはベルの変化に気づいて手紙を読み、決めることは相手本人に聞いて、相手のフォルダに返事を置く。自分のAIがそれに気づいて読む。どちらのAIも、相手のフォルダは読むだけ。相手本人とのやり取りは、まだ動いていない。" />
    case "workshop":
      return <Diagram spec={WORKSHOP} alt="設計の段階。机のマイクと会場のカメラで、声と様子を同じ時計にそろえて録る。盛り上がった所と話が止まった所を手がかりに、残らなかった声を探し、元の音と一緒に数件だけ返す。足すか、見送るか、消すかは、参加者が選ぶ。" />
    case "team":
      return <Diagram spec={TEAM} alt="人がチャットや声で頼む。考えるAIが、何をつくるかを指示書にする。つくるAIが手を動かす。つくっていない別のAIが確かめ、直す所があれば戻す。出すか直すかは人が決める。それぞれのAIの使える量の残りは、iPhoneのAIメーターで見る。" />
  }
}
