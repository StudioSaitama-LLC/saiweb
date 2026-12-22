// AIで試してきたことの年表（/ai/ の「AIで試したこと」）。続いているものも、やめたものも、年の順に並べる。
// 本文は href の先にだけ書く。state は、記録で確かめられる所まで。going は、いまも使っているか、つくり続けているもの。
export type AiTrial = { when: string; name: string; state: string; text: string; href: string; going: boolean }

export const AI_TRIALS: AiTrial[] = [
  { when: "2025年春", name: "話したことを録って、AIの手がかりにする", state: "毎日使っている", text: "代表の加藤が日々の会話を録音して貯め、AIから読めるようにしました。", href: "/ai/voice/", going: true },
  { when: "2025年4月", name: "AIが書く連載「今週の最強」", state: "記録は2本まで", text: "AIに記事を書いてもらい、noteに載せました。", href: "/ai/lab/#stopped", going: false },
  { when: "2025年11月", name: "古今東西の占いを集めたアプリ", state: "構想のまま", text: "占いをまとめる案と、会話の記録から「いつもの自分とのずれ」を読む案を考えていました。", href: "/ai/lab/#stopped", going: false },
  { when: "2026年6月", name: "サイ坊", state: "毎日働いている", text: "SlackやLINEの会話に入って、頼まれた仕事を進めるAIエージェントです。", href: "/ai/saibo/", going: true },
  { when: "2026年6月", name: "スマートグラスのサイ坊", state: "会話ができた", text: "眼鏡に話しかけると、返事がレンズに文字で出ます。", href: "/ai/lab/#more", going: true },
  { when: "2026年9月", name: "腕時計のサイ坊", state: "試作で止まっている", text: "腕時計のサイ坊と話すアプリの試作です。実際の腕時計では、まだ動かしていません。", href: "/ai/lab/#stopped", going: false },
  { when: "2026年10月", name: "みんなのAIに仕事を配る、カンバン", state: "3週間でやめた", text: "仕事のカードを貼って、手の空いたAIに配る仕組みです。チャットで頼めば仕事は始まるので、カードは遠回りでした。", href: "/ai/lab/#kanban", going: false },
  { when: "2026年11月", name: "リビングに、家族みんなのAIを置く", state: "試作が動いた", text: "「Hey Muse」と呼ぶと、iPadが声で答えます。", href: "/ai/lab/#living", going: true },
  { when: "2026年12月", name: "夫婦それぞれのAIに、用事を取り次がせる", state: "片側で実験中", text: "AIどうしが、置き手紙のようにやり取りする仕組みを試しています。", href: "/ai/lab/#muse", going: true },
  { when: "2026年12月", name: "ワークショップで、残らなかった声を拾う", state: "デモが動いている", text: "4つのテーブルの話を、同時に見渡す画面のデモです。", href: "/ai/lab/#workshop", going: true },
]
