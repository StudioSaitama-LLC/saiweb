import { Bot, MessageCircle, SquareKanban, Sparkles, User, UserCheck } from "lucide-react"
import Diagram, { type DiagramSpec } from "@/components/diagram"

// 没企画シリーズ（/projects/botsu/）の図。上が、つくってやめたカンバン。下が、いまのやり方。
const KANBAN: DiagramSpec = {
  id: "botsu-kanban",
  title: "カンバンに貼って配るやり方と、いまのやり方",
  wide: {
    w: 900, h: 334,
    zones: [
      { x: 1, y: 1, w: 898, h: 164, label: "つくって、やめたやり方" },
      { x: 1, y: 189, w: 898, h: 144, label: "いまのやり方" },
    ],
    nodes: [
      { id: "card", x: 17, y: 46, w: 196, h: 92, icon: User, label: "人がカードを貼る", sub: ["頼みたい仕事を", "書いておく"], tone: "person" },
      { id: "board", x: 336, y: 46, w: 224, h: 92, icon: SquareKanban, label: "みんなのカンバン", sub: ["だれのAIが何をして", "いるかが並ぶ"], tone: "system" },
      { id: "ai", x: 683, y: 46, w: 200, h: 92, icon: Bot, label: "手の空いたAI", sub: ["カードを取って、", "作業を進める"], tone: "ai" },
      { id: "chat", x: 17, y: 232, w: 196, h: 82, icon: MessageCircle, label: "チャットで頼む", sub: ["いつもの会話の中で"], tone: "person" },
      { id: "saibo", x: 336, y: 232, w: 224, h: 82, icon: Sparkles, label: "サイ坊やほかのAI", sub: ["その場で受けて、進める"], tone: "ai" },
      { id: "decide", x: 683, y: 232, w: 200, h: 82, icon: UserCheck, label: "人が確かめる", sub: ["記録はGitHubに残る"], tone: "goal" },
    ],
    edges: [
      { points: [[213, 74], [334, 74]], text: { x: 274, y: 64, value: ["貼る"] } },
      { points: [[336, 110], [215, 110]], text: { x: 276, y: 130, value: ["見に行く"] } },
      { points: [[560, 74], [681, 74]], text: { x: 621, y: 64, value: ["取っていく"] } },
      { points: [[683, 110], [562, 110]], text: { x: 623, y: 130, value: ["結果を貼る"] } },
      { points: [[213, 273], [334, 273]] },
      { points: [[560, 273], [681, 273]] },
    ],
  },
  narrow: {
    w: 342, h: 716,
    zones: [
      { x: 1, y: 1, w: 340, h: 388, label: "つくって、やめたやり方" },
      { x: 1, y: 409, w: 340, h: 306, label: "いまのやり方" },
    ],
    nodes: [
      { id: "card", x: 17, y: 40, w: 290, h: 72, icon: User, label: "人がカードを貼る", sub: ["頼みたい仕事を書いておく"], tone: "person" },
      { id: "board", x: 17, y: 172, w: 290, h: 72, icon: SquareKanban, label: "みんなのカンバン", sub: ["だれのAIが何をしているかが並ぶ"], tone: "system" },
      { id: "ai", x: 17, y: 304, w: 290, h: 72, icon: Bot, label: "手の空いたAI", sub: ["カードを取って、作業を進める"], tone: "ai" },
      { id: "chat", x: 17, y: 448, w: 290, h: 56, icon: MessageCircle, label: "チャットで頼む", tone: "person" },
      { id: "saibo", x: 17, y: 532, w: 290, h: 56, icon: Sparkles, label: "サイ坊たちが受けて、進める", tone: "ai" },
      { id: "decide", x: 17, y: 616, w: 290, h: 72, icon: UserCheck, label: "人が確かめる", sub: ["記録はGitHubに残る"], tone: "goal" },
    ],
    edges: [
      { points: [[76, 112], [76, 170]], text: { x: 88, y: 146, value: ["貼る"], anchor: "start" } },
      { points: [[206, 172], [206, 114]], text: { x: 218, y: 146, value: ["見に行く"], anchor: "start" } },
      { points: [[76, 244], [76, 302]], text: { x: 88, y: 278, value: ["取っていく"], anchor: "start" } },
      { points: [[206, 304], [206, 246]], text: { x: 218, y: 278, value: ["結果を貼る"], anchor: "start" } },
      { points: [[162, 504], [162, 530]] },
      { points: [[162, 588], [162, 614]] },
    ],
  },
}

export default function KanbanDiagram() {
  return <Diagram spec={KANBAN} alt="やめたやり方。人が、頼みたい仕事のカードをみんなのカンバンに貼る。手の空いたAIがカードを取っていき、作業を進めて、結果を同じカードに貼る。人は、カンバンを見に行って確かめる。いまのやり方。人がチャットで頼むと、サイ坊やほかのAIがその場で受けて進め、人が確かめる。記録はGitHubに残る。" />
}
