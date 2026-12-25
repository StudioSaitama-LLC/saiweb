import type { ReactNode } from "react"
import AutoPhrases from "@/components/auto-phrases"
import { ZoomGroup, ZoomTile } from "@/components/image-dialog"
import { KeepWords } from "@/components/project-card"
import ZoomImage from "@/components/zoom-image"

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

// 魚の形（いくつかの絵で使う）。
const FISH = "M18 50c14-22 44-26 62-8l14-12c-4 14-4 26 0 40L80 58c-18 18-48 14-62-8Z"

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
              <span className="text-[#ffe08a]">{what}</span><AutoPhrases text={rest} max={14} />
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

// 2021年 竹の繊維で竿をつくる
const BAMBOO: { label: string; art: ReactNode }[] = [
  { label: "竹を切る", art: <g stroke="#2f7d57" strokeWidth="5" fill="#8fd0a8"><rect x="28" y="10" width="18" height="80" rx="5" /><rect x="54" y="18" width="18" height="72" rx="5" /><path d="M28 38h18M28 64h18M54 46h18M54 70h18" /></g> },
  { label: "繊維までほぐす", art: <g stroke="#2f7d57" strokeWidth="3.5" fill="none" strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${14 + i * 14} 12c-14 18 16 26 2 42s12 20 2 34`} />)}</g> },
  { label: "材料にかためる", art: <g stroke="#2f7d57" strokeWidth="4" fill="#d8efdf"><path d="M50 14 86 32 50 50 14 32Z" /><path d="M14 32v34l36 18V50ZM86 32v34L50 84V50Z" /></g> },
  { label: "竿にする", art: <g stroke="#94a3b8" strokeWidth="4" fill="none" strokeDasharray="7 7" strokeLinecap="round"><path d="M12 88C40 70 70 44 90 10" /><path d="M90 10c2 22 0 40-6 60" /></g> },
]
export function BambooFlow() {
  return (
    <Figure caption="やろうとしたことの順番。点線の所には、たどり着いていません。">
      <ol role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BAMBOO.map((step, i) => (
          <li key={step.label} className={`flex flex-col items-center rounded-2xl border bg-white px-3 py-5 ${i === 3 ? "border-dashed border-slate-400" : "border-blue-500/25"}`}>
            <svg viewBox="0 0 100 100" className="h-24 w-24" aria-hidden="true">{step.art}</svg>
            <p className={`mt-3 text-center japanese-text text-[15px] leading-[1.5] ${i === 3 ? "text-slate-600" : "text-blue-600"}`}>{i + 1}. {step.label}</p>
          </li>
        ))}
      </ol>
    </Figure>
  )
}


// 2022年 NFTの会員証
export function MemberCard() {
  return (
    <Figure className="max-w-[440px] pt-2" caption="会員証の想像図。当時の絵は残っていないので、今回描きました。">
      <svg viewBox="0 0 440 276" role="img" aria-label="紺色の会員証の絵。左に和竿と魚、右に「WAZAO-IPPON 会員証」と「No.0001」の文字" className="h-auto w-full">
        <defs><linearGradient id="member-card-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#0d1b4c" /><stop offset="0.55" stopColor="#2563eb" /><stop offset="1" stopColor="#f2789f" /></linearGradient></defs>
        <rect width="440" height="276" rx="22" fill="url(#member-card-bg)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-10 ${150 + i * 22}q60 -26 120 0t120 0 120 0 120 0`} fill="none" stroke="#fff" strokeOpacity="0.16" strokeWidth="2" />)}
        <path d="M34 236C88 190 150 110 176 34" fill="none" stroke="#ffe08a" strokeWidth="6" strokeLinecap="round" />
        <path d="M176 34c10 40 8 74-2 104" fill="none" stroke="#fff" strokeWidth="2" />
        <g transform="translate(120 132) rotate(-60 50 50) scale(0.82)"><path d={FISH} fill="#fff" /><circle cx="33" cy="46" r="4" fill="#0d1b4c" /></g>
        <text x="238" y="66" fill="#fff" fontSize="24" fontWeight="700">WAZAO-IPPON</text>
        <text x="238" y="98" fill="#fff" fontSize="20" fontWeight="700">会員証</text>
        <text x="238" y="234" fill="#fff" fontSize="26" fontWeight="700">No.0001</text>
      </svg>
    </Figure>
  )
}

// 2022年 マレー語の投稿
export function MalayPost() {
  return (
    <Figure caption="2022年3月1日、午後8時55分に書いた文です（写真は、その1週間後に枕崎で撮った餌木の木型）。">
      {/* 写真は、押すと大きく見られる。箱の角の丸みは、写真のボタンの側に付ける（箱で切り抜くと、キーボードで選んだ時の輪郭が切れる）。 */}
      <div className={`${CARD} grid sm:grid-cols-[1fr_1.1fr]`}>
        <ZoomImage photo={{ src: "/images/wazao-log/2022-egi.webp", alt: "餌木の木型を手に持つ職人の手元", caption: "枕崎で撮った、餌木の木型（2022年3月）。", width: 640, height: 480 }} className="h-full overflow-hidden rounded-t-[15px] sm:rounded-l-[15px] sm:rounded-tr-none" imgClassName="aspect-[4/3] h-full w-full object-cover" />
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
            {/* 名前と判子の欄は、いちばん狭い時（画面の幅 375px）で 9 字ほど。言葉のまとまりの途中では折らない。 */}
            <p className="mt-2 japanese-text text-[15px] leading-[1.5] text-slate-800 [word-break:auto-phrase] caption-balance"><AutoPhrases text={g.name} max={8} /></p>
            <p className={`mt-3 rounded-md border-2 px-2 py-1 japanese-text text-[13px] leading-[1.45] [word-break:auto-phrase] ${i < 3 ? "-rotate-3 border-[#c2410c] text-[#c2410c]" : "border-slate-400 text-slate-600"}`}><AutoPhrases text={g.verdict} max={7.5} /></p>
          </li>
        ))}
      </ul>
    </Figure>
  )
}

// 2022年 AIの絵で埋めるブース
// size は、元の画像の 1 辺（px。どれも正方形）。
const BOOTH = [
  { src: "/images/rakugaki/rhino-psyche-1.webp", alt: "うずまき模様の、紫とオレンジのサイの絵", size: 500 },
  { src: "/images/botsu/booth/sea-1.webp", alt: "しぶきを上げて海を泳ぐサイの、写真のような絵", size: 420 },
  { src: "/images/rakugaki/rhino-psyche-2.webp", alt: "うずまき模様の、黒いサイの絵", size: 500 },
  { src: "/images/botsu/booth/sea-2.webp", alt: "水面から顔を出したサイの、写真のような絵", size: 420 },
  { src: "/images/botsu/booth/sea-3.webp", alt: "波を分けて進むサイの、写真のような絵", size: 420 },
  { src: "/images/rakugaki/rhino-psyche-3.webp", alt: "うずまき模様の、黄色いサイの絵", size: 500 },
  { src: "/images/botsu/booth/sea-4.webp", alt: "正面から泳いでくるサイの、写真のような絵", size: 420 },
  { src: "/images/rakugaki/rhino-psyche-4.webp", alt: "うずまき模様の、緑とオレンジのサイの絵", size: 500 },
]
// 4 列に並べた時の、四すみの絵の角の丸み（並び全体を丸い箱で切り抜くと、キーボードで選んだ時の輪郭が切れるので、絵の側に付ける）。
const BOOTH_COLS = 4
const boothCorner = (i: number) =>
  [i === 0 ? "rounded-tl-2xl" : "", i === BOOTH_COLS - 1 ? "rounded-tr-2xl" : "", i === BOOTH.length - BOOTH_COLS ? "rounded-bl-2xl" : "", i === BOOTH.length - 1 ? "rounded-br-2xl" : ""].filter(Boolean).join(" ")
// 絵は、押すと大きく見られる（8 枚を、前後に送れる）。
export function BoothWall() {
  return (
    <Figure caption="その夜にAIが描いたサイから8枚。うずまき模様は社内のメンバー、海を泳ぐサイは加藤の指示です。">
      <ZoomGroup images={BOOTH.map((b) => ({ src: b.src, alt: b.alt, width: b.size }))}>
        <div className="grid grid-cols-4 gap-1">
          {BOOTH.map((b, i) => (
            <ZoomTile key={b.src} index={i} small label={`${b.alt}を大きく見る`} className={`overflow-hidden ${boothCorner(i)}`}>
              <img src={b.src} alt={b.alt} width={b.size} height={b.size} loading="lazy" decoding="async" className="aspect-square w-full object-cover" />
            </ZoomTile>
          ))}
        </div>
      </ZoomGroup>
    </Figure>
  )
}

// 2023年 餌木の企画書
const LEVELS = [
  { lv: "Lev.01", text: "いまある薩摩と石垣の餌木を、そのまま売る。" },
  { lv: "Lev.02", text: "大島紬や、昔のデニムを巻く。" },
  { lv: "Lev.03", text: "布に匂いを染み込ませる。200メートル先まで飛ばす。「イカ曳きの夢を乗せて、海の彼方まで無限に飛ぶ餌木」。" },
  { lv: "Lev.04", text: "「エギングの持つ祈り性」から考える。" },
]
const EGI = <><path d="M16 56C24 34 52 28 78 40c8 4 10 10 4 14-18 14-48 18-66 2Z" /><path d="M16 56 6 46M16 56 4 58M16 56 8 68" /><circle cx="70" cy="43" r="2.5" /><path d="M44 58l6 14h8l-2-16" /></>
const PRAYERS: { name: string; art: ReactNode }[] = [
  { name: "結界を張るロープ", art: <><path d="M16 20v66M84 20v66" /><path d="M16 34c20 16 48 16 68 0" strokeWidth="6" /><path d="M34 44l-4 12 8 2-4 14M64 44l-4 12 8 2-4 14" /></> },
  { name: "イカと餌木の正月飾り", art: <><circle cx="50" cy="40" r="26" strokeWidth="7" strokeDasharray="9 5" /><path d="M50 28c8 8 8 20 0 28-8-8-8-20 0-28ZM44 56l-4 14M50 58v16M56 56l4 14" /><path d="M36 66 28 88M64 66l8 22" /></> },
  { name: "釣ったイカを撮る、祠", art: <><path d="M12 40 50 14l38 26H12ZM22 40v46h56V40" /><rect x="36" y="50" width="28" height="36" /><path d="M50 56c5 5 5 12 0 18-5-6-5-13 0-18ZM46 74l-2 8M54 74l2 8" /></> },
  { name: "数珠の玉を埋めた餌木", art: <>{EGI}<circle cx="34" cy="50" r="4" fill="#2563eb" /><circle cx="47" cy="47" r="4" fill="#2563eb" /><circle cx="60" cy="47" r="4" fill="#2563eb" /></> },
  { name: "エギングアイドル", art: <><circle cx="50" cy="32" r="13" /><path d="M36 30c-8 2-12 10-10 20M64 30c8 2 12 10 10 20M44 45 34 70h32L56 45M34 70l-4 10h40l-4-10M42 80v10M58 80v10M58 52l16-10 6-12" /><circle cx="82" cy="26" r="4" /><path d="M14 14l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" /></> },
  { name: "餌木神社", art: <><path d="M10 22c26 8 54 8 80 0M18 40h64M28 26v62M72 26v62M50 28v12" strokeWidth="5" /></> },
]
export function EgiPlan() {
  return (
    <Figure caption="2023年9月の企画書から。下の6つの絵は、言葉をもとに今回描きました。">
      <ol role="list" className="overflow-hidden rounded-2xl border border-blue-500/25">
        {LEVELS.map((l, i) => (
          <li key={l.lv} className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[6rem_1fr] sm:items-baseline md:px-7" style={{ background: ["#ffffff", "#eef4ff", "#dbe8ff", "#c3d8ff"][i] }}>
            <span className="text-[19px] font-bold text-blue-700">{l.lv}</span>
            <span className="font-japanese text-[15px] md:text-[16px] leading-[1.7] text-slate-800">{l.text}</span>
          </li>
        ))}
        <li className="bg-[#c3d8ff] px-5 pb-6 md:px-7">
          <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {PRAYERS.map((p) => (
              <li key={p.name} className="flex flex-col items-center rounded-xl bg-white px-3 py-4 text-center">
                <svg viewBox="0 0 100 100" className="h-20 w-20" aria-hidden="true" fill="none" stroke="#2563eb" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">{p.art}</svg>
                {/* 名前の欄は、いちばん狭い時（画面の幅 375px）で 8 字ほど。 */}
                <p className="mt-2 japanese-text text-[14px] leading-[1.5] text-slate-800 [word-break:auto-phrase] caption-balance"><AutoPhrases text={p.name} max={7} /></p>
              </li>
            ))}
          </ul>
        </li>
      </ol>
    </Figure>
  )
}

// 2023年 書かれなかった読み物の題。big の「/」は、折ってよい所（画面には出ない）。欄は、いちばん狭い時（画面の幅 375px）で 7 字。
const TITLES: { small?: string; big: string; bg: string; fg: string; accent: string; art: ReactNode }[] = [
  { small: "エクストリーム on the ストリーム", big: "寝かし/つけたら、/俺は行く", bg: "#0d1b4c", fg: "#fff", accent: "#ffe08a", art: <><path d="M66 12a26 26 0 1 0 22 40 22 22 0 0 1-22-40Z" fill="#ffe08a" stroke="none" /><path d="M14 80q14-10 28 0t28 0 28 0" /></> },
  { small: "エクストリーム on the ストリーム", big: "夕方には/お迎えに/行かないと/いけない", bg: "#f08a4b", fg: "#1f1300", accent: "#5c2600", art: <><circle cx="50" cy="46" r="34" /><path d="M50 46V68M50 46h20" /></> },
  { big: "海外の餌木/ フィリピン編", bg: "#c81e4b", fg: "#fff", accent: "#ffd9e2", art: <><path d="M12 56c10-16 34-20 50-12 9 5 16 7 24 3-7 13-20 18-34 18-17 2-32 0-40-9z" /><circle cx="27" cy="53" r="2.5" /><path d="M27 64l4 11h8l1-9M50 53c5 6 11 6 16 2" /><path d="M86 47c-9-1-12-9-9-16M86 47c8-2 11-9 8-16M86 47V28" /></> },
  { big: "レイク/トラウト/修行", bg: "#1f6f5c", fg: "#fff", accent: "#bff0df", art: <><path d="M6 60 34 22l16 22 14-16 30 32Z" /><path d="M10 74h80M22 86h56" /></> },
  { big: "魚を/使った/しめ飾り", bg: "#fff3c9", fg: "#3b2a00", accent: "#8a5a00", art: <><circle cx="50" cy="34" r="22" strokeDasharray="9 5" strokeWidth="8" /><path d="M40 54 32 90M50 56v34M60 54l8 36" /></> },
  { big: "日本最古の/リール/メーカー", bg: "#dbe8ff", fg: "#0d1b4c", accent: "#1d4ed8", art: <><circle cx="46" cy="48" r="32" /><circle cx="46" cy="48" r="12" /><path d="M46 48 74 20h14M46 16v20M46 60v20M14 48h20M58 48h20" /></> },
]
export function TitleWall() {
  return (
    <Figure caption="当時の表にあったのは、題だけです。表紙の絵は、今回描きました。">
      <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {TITLES.map((t) => (
          <li key={t.big} className="flex aspect-[4/5] flex-col justify-between rounded-lg p-4 md:p-5" style={{ background: t.bg, color: t.fg }}>
            <p className="min-h-[1.5em] japanese-text text-[12px] md:text-[13px] leading-[1.5] [word-break:auto-phrase]" style={{ color: t.accent }}>{t.small ? <AutoPhrases text={t.small} max={7.5} /> : null}</p>
            {/* 題の行が多い表紙でも、絵が点のようにつぶれないように、最小の高さを取る。 */}
            <svg viewBox="0 0 100 100" className="mx-auto my-2 min-h-[56px] w-full flex-1" aria-hidden="true" fill="none" stroke={t.accent} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{t.art}</svg>
            <p className="japanese-text text-[18px] md:text-[23px] leading-[1.45] [text-wrap:balance] [word-break:auto-phrase]"><KeepWords text={t.big.split("/").join("")} breaks={t.big} soft /></p>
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

// 2024年 カードゲーム KEEP CASTER
const CARDS: { name: string; note?: string; bg: string; art: ReactNode }[] = [
  { name: "浮きスプーンの謎", note: "餌釣りなのか、ルアーフィッシングなのか、ウキ釣りなのか。（中略）よくわからない。", bg: "#2b6cb0", art: <><ellipse cx="60" cy="46" rx="15" ry="28" fill="#e2e8f0" /><circle cx="60" cy="26" r="4" fill="#2b6cb0" /><path d="M60 74c0 14 14 14 14 3" stroke="#fff" strokeWidth="3" fill="none" /><text x="92" y="40" fontSize="30" fontWeight="700" fill="#ffe08a">?</text><text x="14" y="66" fontSize="22" fontWeight="700" fill="#ffe08a">?</text></> },
  { name: "宇宙からの導き", bg: "#1e1b4b", art: <><circle cx="60" cy="40" r="20" fill="#f2789f" /><ellipse cx="60" cy="40" rx="38" ry="9" fill="none" stroke="#ffe08a" strokeWidth="4" transform="rotate(-18 60 40)" />{[[14, 16], [104, 18], [20, 70], [98, 72], [80, 10]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill="#fff" />)}<path d="M60 62v30" stroke="#fff" strokeWidth="2" strokeDasharray="4 5" /></> },
  { name: "アキアジ（ブナ毛モード）", note: "3年の時を経て、故郷に戻ってきた鮭。どれだけ体力を減らしても、遡上することをやめない。", bg: "#7a2e3a", art: <><path d="M0 24q15-10 30 0t30 0 30 0 30 0M0 84q15-10 30 0t30 0 30 0 30 0" stroke="#bfdbfe" strokeWidth="4" fill="none" /><g transform="translate(8 -2) rotate(-14 50 50)"><path d={FISH} fill="#d97757" /><path d="M36 38c4 8 4 16 0 24M50 34c4 10 4 20 0 32M64 36c4 8 4 18 0 28" stroke="#5c1a24" strokeWidth="4" fill="none" /><circle cx="28" cy="47" r="3.5" fill="#fff" /></g></> },
  { name: "竿鬼の一振り", bg: "#9b1c31", art: <><path d="M16 92C44 70 84 40 106 8" stroke="#ffe08a" strokeWidth="6" strokeLinecap="round" fill="none" /><path d="M36 58c0-16 10-24 22-24s22 8 22 24-10 24-22 24-22-8-22-24Z" fill="#fff" /><path d="M40 40 34 20l14 14M76 40l6-20-14 14" fill="#ffe08a" /><path d="M46 54l8 4M70 54l-8 4M48 70c6 5 14 5 20 0" stroke="#9b1c31" strokeWidth="3.5" strokeLinecap="round" fill="none" /></> },
  { name: "素人の竹竿", bg: "#3f6b3a", art: <><path d="M18 90 C38 66 34 58 58 48 S86 28 100 12" stroke="#e7d28a" strokeWidth="8" strokeLinecap="round" fill="none" /><path d="M33 68l10 5M56 44l5 10M80 30l6 8" stroke="#3f6b3a" strokeWidth="3" /><path d="M100 12c4 22-4 40 2 62" stroke="#fff" strokeWidth="2" fill="none" /><path d="M96 74h12l-2 14h-8Z" fill="#8b5e34" /></> },
  { name: "鮭の大介", note: "コインを3回投げて、表が出た数だけ、場のサポート札を捨てる。", bg: "#c2541b", art: <><g transform="translate(6 -2) scale(1.08)"><path d={FISH} fill="#ffd2b8" /><path d="M34 60c12 6 26 4 38-6" stroke="#c2541b" strokeWidth="3" fill="none" /><circle cx="33" cy="46" r="3.5" fill="#3b1300" /></g><path d="M44 22l6-12 8 9 8-9 6 12Z" fill="#ffe08a" /></> },
]
export function KeepCasterCards() {
  return (
    <Figure caption="41枚の案から、6枚。カードの絵は残っていないので、名前をもとに今回描きました。「鮭の大介」の文は、短く直しています。">
      <ul role="list" className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CARDS.map((c) => (
          <li key={c.name} className="flex flex-col rounded-xl border-[5px] border-[#e9c46a] p-2.5" style={{ background: c.bg }}>
            <p className="rounded-md bg-white/95 px-2 py-1.5 japanese-text text-[14px] md:text-[16px] leading-[1.4] text-slate-900 caption-balance"><AutoPhrases text={c.name} max={7} /></p>
            <svg viewBox="0 0 120 100" className="my-2 w-full flex-1 rounded-md bg-black/15" aria-hidden="true">{c.art}</svg>
            <p className="min-h-[5.4em] rounded-md bg-white/90 px-2 py-1.5 font-japanese text-[12px] leading-[1.55] text-slate-800 caption-balance">{c.note ? <AutoPhrases text={c.note} max={8.3} /> : <span className="text-slate-500"><AutoPhrases text="（説明は、空欄のまま）" max={8.3} /></span>}</p>
          </li>
        ))}
      </ul>
    </Figure>
  )
}
