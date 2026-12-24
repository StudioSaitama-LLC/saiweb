// AIで試してきたことの年表（/ai/trials/ の「年表」と、/ai/ の入口）。続いているものも、やめたものも、年の順（古い順）に並べる。
// くわしい話があるものは href の先に書く（href が無いものは、ここに書いた文で全部）。state は、記録で確かめられる所まで。
// going は、いまも使っているか、つくり続けているもの。botsu は、没企画シリーズ（/projects/botsu/）の「AIの没企画」にも載せるもの
// （going が false でも、役目を終えただけのものは没企画に入れない）。
// id は、年表の中のその件の場所（/ai/trials/#t-saibo など）に使う名前。件を足しても、並びを変えても、前からある件の id は変えない
// （保存したリンクや、人に送ったリンクが、別の件を指さないように）。
export type AiTrial = { id: string; when: string; name: string; state: string; text: string; href?: string; going: boolean; botsu?: boolean }

// 「2025年春」「2026年6月」から、年を取り出す。
export const trialYear = (trial: AiTrial) => Number(trial.when.slice(0, 4))

export const AI_TRIALS: AiTrial[] = [
  { id: "minutes", when: "2024年9月", name: "打ち合わせを録って、AIに議事録を書かせる", state: "道具を替えて、続けている", text: "会議を録音すると議事録ができる道具を入れて、要約を打ち合わせの共有に使うようにしました。録音の記録をAIの手がかりにしはじめるのは、次の年です。", going: true },
  { id: "voice", when: "2025年春", name: "話したことを録って、AIの手がかりにする", state: "毎日使っている", text: "代表の加藤が、会議の録音から始めて、秋からは日々の会話も録って貯め、AIから読めるようにしました。", href: "/ai/voice/", going: true },
  { id: "saikyo", when: "2025年4月", name: "AIが書く連載「今週の最強」", state: "記録は2本まで", text: "AIに記事を書いてもらい、noteに載せました。", href: "/ai/lab/#saikyo", going: false, botsu: true },
  { id: "site-2025", when: "2025年5月", name: "会社のサイトを、AIの道具で自分たちでつくる", state: "1年半使った", text: "メンバーがAIの道具で試作し、自分たちでつくり直して、6月に公開しました。2026年12月に、もう一度つくり直しました。", going: false },
  { id: "uranai", when: "2025年11月", name: "古今東西の占いを集めたアプリ", state: "構想のまま", text: "占いをまとめる案と、会話の記録から「いつもの自分とのずれ」を読む案を考えていました。", href: "/ai/lab/#uranai", going: false, botsu: true },
  { id: "docs-github", when: "2026年4月", name: "会社の書類も、GitHubで管理する", state: "続けている", text: "議事録や企画書も文章のデータにして、プログラムと同じ置き場（GitHub）で管理することにしました。仕事は、課題を書く、作業する、報告する、の順にそろえています。できあがった資料は、いまは共有ドライブに置いています。", going: true },
  { id: "articles", when: "2026年4月", name: "記事の編集ツールをやめて、AIに頼んで載せる", state: "続けている", text: "自社の竹の釣り竿の通販サイトで、記事編集のサービスを使うのをやめました。本文と写真を渡すと、AIが記事のページを足します。", going: true },
  { id: "wazao-knowledge", when: "2026年4月", name: "和竿の知識を、AIが読める形にまとめる", state: "続けている", text: "文書、記録、掲載された記事、SNSの投稿を文章にまとめて、AIが読むための知識の置き場にしました。", going: true },
  { id: "saibo", when: "2026年6月", name: "サイ坊", state: "毎日働いている", text: "SlackやLINEの会話に入って、頼まれた仕事を進めるAIエージェントです。", href: "/ai/saibo/", going: true },
  { id: "glass", when: "2026年6月", name: "スマートグラスのサイ坊", state: "会話ができた", text: "眼鏡に話しかけると、返事がレンズに文字で出ます。", going: true },
  { id: "local-ai", when: "2026年6月", name: "会社のMacの中だけで動くAIを研究する", state: "10月で止まっている", text: "メンバーが、会社のMacで大きめのAIを動かして、ふだんの道具からつないで使う実験をしました。分かったことは、書いて残してあります。", going: false },
  { id: "team", when: "2026年7月", name: "仕事を、AIどうしで分ける", state: "毎日使っている", text: "考えるAI、つくるAI、確かめるAIを分けています。つくったAIには、自分の仕事に合格を出させません。", href: "/ai/lab/#team", going: true },
  { id: "wiki", when: "2026年7月", name: "会話の記録から、AIが社内のWikiに書き足す", state: "続けている", text: "会議や会話の記録をAIが読んで、社内のWikiにまとめます。はじめは、書き込まない試し運転から動かしました。", going: true },
  { id: "watch", when: "2026年9月", name: "腕時計のサイ坊", state: "試作で止まっている", text: "腕時計のサイ坊と話すアプリの試作です。実際の腕時計では、まだ動かしていません。", href: "/ai/lab/#watch", going: false, botsu: true },
  { id: "x-posts", when: "2026年9月", name: "サイ坊がXを読んで、投稿の文を毎日つくる", state: "社内で様子を見ている", text: "サイ坊が、Xの投稿や動画の中身を読めるようにしました。10月の終わりからは、投稿の文を毎日つくらせています。外には、まだ出していません。", going: true },
  { id: "kanban", when: "2026年10月", name: "みんなのAIに仕事を配る、カンバン", state: "3週間でやめた", text: "仕事のカードを貼って、手の空いたAIに配る仕組みです。チャットで頼めば仕事は始まるので、カードは遠回りでした。", href: "/ai/lab/#kanban", going: false, botsu: true },
  { id: "chat-log", when: "2026年10月", name: "AIとの会話を残して、あとで探す", state: "続けている", text: "代表の加藤とAIの会話の記録を定期的に写して残し、なぜそうつくったのかを、あとから引けるようにしました。", going: true },
  { id: "site-check", when: "2026年10月", name: "サイトを測って、直す案をAIに出させる", state: "続けている", text: "メンバーがつくった仕組みです。公開しているサイトの数字を機械で測り、直したほうがよい所を洗い出して、直す案をAIに書かせます。反映の前には、確かめる段を置いています。", going: true },
  { id: "backup-brain", when: "2026年10月", name: "手元のAIを、サイ坊の予備の頭脳にする", state: "試した所まで", text: "メンバーが、手元のMacで動くAIを、サイ坊の頭脳の代わりにする実験をしました。1つめのAIは遅すぎてあきらめ、別のAIに替えると、返事が返ってきました。予備になら使えそうだ、という提案までで止まっています。", going: false },
  { id: "living", when: "2026年11月", name: "リビングに、家族みんなのAIを置く", state: "試作が動いた", text: "「Hey Muse」と呼ぶと、iPadが声で答えます。", href: "/ai/lab/#living", going: true },
  { id: "requests", when: "2026年11月", name: "社内の要望を、AIが要件にして、つくる所まで進める", state: "続けている", text: "Slackに出た要望をAIが要件にまとめ、別のAIがつくって、確かめられる形まで進めます。", going: true },
  { id: "remote-mac", when: "2026年11月", name: "パソコンを閉じても、会社のMacのAIが仕事を続ける", state: "続けている", text: "AIの仕事を、手元のパソコンではなく、会社に置いたMacで動かすようにしました。パソコンを閉じても仕事は続き、出先のスマートフォンからも頼めます。", going: true },
  { id: "duty", when: "2026年11月", name: "止まった仕組みの知らせを、AIの当番が片付ける", state: "続けている", text: "仕組みの異常の知らせを1か所に集め、AIの「当番」が見て、原因を調べます。止まった仕事を動かし直し、不具合には直す案をつくります。直しを実際に使いはじめるかどうかなど、判断が要ることは人に聞きます。", going: true },
  { id: "muse", when: "2026年12月", name: "夫婦それぞれのAIに、用事を取り次がせる", state: "片側で実験中", text: "AIどうしが、置き手紙のようにやり取りする仕組みを試しています。", href: "/ai/lab/#muse", going: true },
  { id: "workshop", when: "2026年12月", name: "ワークショップで、残らなかった声を拾う", state: "デモが動いている", text: "4つのテーブルの話を、同時に見渡す画面のデモです。", href: "/ai/lab/#workshop", going: true },
  { id: "site-2026", when: "2026年12月", name: "会社のサイトを、AIとつくり直す", state: "12月22日に公開", text: "AIと案を何枚もつくり、気づいた所を書き込んで直しながら、仕上げました。いま開いている、このサイトです。", going: true },
]
