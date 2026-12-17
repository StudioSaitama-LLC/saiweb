import type { ReactNode } from "react"

// 没企画シリーズ（/projects/botsu/）の図と絵。当時の絵が残っていない企画は、当時の案の言葉から、ここで描いている。
const CAPTION = "mt-3 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600"
const CARD = "rounded-2xl border border-blue-500/25 bg-white"

function Figure({ caption, children, className = "pt-2" }: { caption: string; children: ReactNode; className?: string }) {
  return (
    <figure className={className}>
      {children}
      <figcaption className={CAPTION}>{caption}</figcaption>
    </figure>
  )
}

// 2021年 青春取り戻しカンパニー
const YOUTH = [
  ["和竿、", "釣り文化の青春を取り戻す。"],
  ["サウナ、", "バブルの青春を取り戻す。"],
  ["ヤシの木、", "アメリカに憧れた青春を取り戻す。"],
  ["ローカル中小企業、", "親父の青春を取り戻す。"],
  ["僕たち、", "埼玉での青春を取り戻す。"],
]
export function YouthPoster() {
  return (
    <Figure caption="2021年3月19日、午前4時52分の書き込みから。">
      <div className="rounded-2xl bg-blue-600 px-6 py-8 text-white md:px-10 md:py-10">
        <ul className="space-y-3 md:space-y-2">
          {YOUTH.map(([what, rest]) => (
            <li key={what} className="japanese-text text-[18px] md:text-[23px] leading-[1.6] [word-break:auto-phrase]">
              <span className="text-[#ffe08a]">{what}</span>{rest}
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  )
}

// 2021年 釣り占いアプリ
const SPREAD = [
  { head: "深める", items: ["ほかの竿師にも会いに行く", "記事と動画を増やす"] },
  { head: "広げる", items: ["海外（TENKARA、アジアのヘラやタナゴ）", "釣り占いアプリ", "アパレル、網、糸、ルアー"] },
  { head: "下げる", items: ["和竿の手入れ", "サブスク", "返品、レンタル", "ライブで相談"] },
]
export function SpreadBoard() {
  return (
    <Figure caption="2021年4月7日、午後8時24分の表から。「下げる」は、敷居を下げること。">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {SPREAD.map((col) => (
          <div key={col.head} className={`${CARD} px-5 py-5`}>
            <p className="japanese-text text-[18px] text-blue-600">{col.head}</p>
            <ul className="mt-3 space-y-2">
              {col.items.map((item) => (
                <li key={item} className={`font-japanese text-[15px] leading-[1.6] ${item === "釣り占いアプリ" ? "-mx-2 rounded-lg bg-[#ffe08a] px-2 py-1 font-bold text-slate-900" : "text-slate-800"}`}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Figure>
  )
}

// 2022年 マレー語の投稿
export function MalayPost() {
  return (
    <Figure caption="2022年3月1日、午後8時55分に書いた文です（写真は、その1週間後に枕崎で撮った餌木の木型）。">
      <div className={`${CARD} grid overflow-hidden sm:grid-cols-[1fr_1.1fr]`}>
        <img src="/images/wazao-log/2022-egi.webp" alt="枕崎の工房に並ぶ、削りかけの餌木" loading="lazy" decoding="async" className="aspect-[4/3] h-full w-full object-cover" />
        <div className="px-5 py-5 md:px-7">
          <p lang="ms" className="text-[16px] leading-[1.75] text-slate-800">“Egi” ialah gewang tradisional untuk menangkap sotong.</p>
          <p className="mt-2 font-japanese text-[14px] leading-[1.7] text-slate-600">「餌木」は、イカを釣るための、昔ながらの疑似餌です。</p>
          <p lang="ms" className="mt-5 text-[16px] leading-[1.75] text-slate-800">Yang ini adalah buatan tangan terbaik oleh tukang Jepun.</p>
          <p className="mt-2 font-japanese text-[14px] leading-[1.7] text-slate-600">これは、日本の職人が手でつくった、最高の1本です。</p>
        </div>
      </div>
    </Figure>
  )
}

// 2022年 グッズの表
const GOODS: { name: string; verdict: string; art: ReactNode }[] = [
  { name: "カセットテープ", verdict: "売り物ではない", art: <><rect x="8" y="20" width="84" height="54" rx="7" /><rect x="22" y="32" width="56" height="20" rx="4" /><circle cx="36" cy="42" r="5" /><circle cx="64" cy="42" r="5" /><path d="M28 74l6-12h32l6 12" /></> },
  { name: "ピンオンリール", verdict: "重複しているので不要", art: <><circle cx="50" cy="34" r="22" /><circle cx="50" cy="34" r="8" /><path d="M50 56v20M42 76h16l-3 14H45Z" /></> },
  { name: "灰皿", verdict: "やるなら、ポケット灰皿", art: <><path d="M14 46h72c0 22-14 34-36 34S14 68 14 46Z" /><path d="M58 46 84 22M84 22c4-4 0-8 4-12" /></> },
  { name: "足袋", verdict: "そのうち検討", art: <><path d="M30 12h32v40c10 4 26 8 26 22v10H30Z" /><path d="M72 62v22M30 34h10M30 46h10" /></> },
  { name: "配送に耐える竿ケース", verdict: "そのうち検討", art: <><rect x="4" y="60" width="104" height="18" rx="9" transform="rotate(-35 50 60)" /><path d="M24 64l12 16M70 32l12 16" /></> },
  { name: "重さを量るはかり", verdict: "そのうち検討", art: <><path d="M50 8v14M30 22h40v36H30Z" /><path d="M38 34h24M38 44h14M50 58v12c0 14 16 14 16 4" /></> },
]
export function GoodsBoard() {
  return (
    <Figure caption="2022年10月25日の表から、6つ。">
      <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {GOODS.map((g, i) => (
          <li key={g.name} className={`${CARD} flex flex-col items-center px-3 pb-5 pt-5 text-center`}>
            <svg viewBox="0 0 100 100" className="h-20 w-20" aria-hidden="true" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">{g.art}</svg>
            <p className="mt-2 japanese-text text-[15px] leading-[1.5] text-slate-800 [word-break:auto-phrase]">{g.name}</p>
            <p className={`mt-3 rounded-md border-2 px-2 py-1 japanese-text text-[13px] leading-[1.45] [word-break:auto-phrase] ${i < 3 ? "-rotate-3 border-[#c2410c] text-[#c2410c]" : "border-slate-400 text-slate-600"}`}>{g.verdict}</p>
          </li>
        ))}
      </ul>
    </Figure>
  )
}

// 2024年 煙の部屋の29分
const SMOKE = [
  { at: "23:27", text: "部屋をつくる。社内のメンバー5人を呼ぶ" },
  { at: "23:37", text: "「言葉の一つ一つが熱い」" },
  { at: "23:39", text: "キセルの古いしゃれを読む" },
  { at: "23:52", text: "「ニッチだが、骨太」" },
  { at: "23:56", text: "最後の書き込み。「マス寄りの通攻めみたいな感じを狙いたい」" },
]
export function SmokeTimeline() {
  return (
    <Figure caption="2024年9月3日の夜。書いているのは、ずっと加藤ひとりです。">
      <div className="grid gap-x-6 rounded-2xl bg-slate-800 px-5 py-6 text-white sm:grid-cols-[7rem_1fr] md:px-8">
        <svg viewBox="0 0 110 260" className="hidden h-full max-h-[270px] w-full sm:block" aria-hidden="true" fill="none" strokeLinecap="round">
          <path d="M60 206c-26-30 26-46 2-78s30-44 4-78 10-30 4-44" stroke="#cbd5e1" strokeWidth="7" strokeOpacity="0.55" />
          <path d="M78 202c-14-24 18-40 4-66" stroke="#cbd5e1" strokeWidth="5" strokeOpacity="0.35" />
          <path d="M6 232h62" stroke="#ffe08a" strokeWidth="6" /><path d="M66 232c0 10 6 14 14 14s14-6 14-14v-14H66Z" fill="#ffe08a" stroke="#ffe08a" strokeWidth="3" />
        </svg>
        <ol role="list" className="divide-y divide-white/20">
          {SMOKE.map((s) => (
            <li key={s.at} className="grid grid-cols-[4.5rem_1fr] items-baseline gap-3 py-3">
              <span className="text-[17px] font-bold text-[#ffe08a]">{s.at}</span>
              <span className="font-japanese text-[15px] md:text-[16px] leading-[1.7]">{s.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </Figure>
  )
}
