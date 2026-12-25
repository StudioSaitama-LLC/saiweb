import AutoPhrases from "@/components/auto-phrases"
import CornerMark from "@/components/corner-mark"
import ExternalLink from "@/components/external-link"
import ZoomImage from "@/components/zoom-image"

// 読み物のページ（勝手に開発シリーズ、没企画シリーズ）で使う、見出しと短い説明の並び、画像、小見出し。
export const ROW = "grid grid-cols-1 gap-1 border-b border-blue-500/25 py-5 md:grid-cols-[17rem_1fr] md:items-baseline md:gap-8"
export const NOTE_TEXT = "font-japanese font-normal text-[13px] md:text-[14px] leading-[1.7] text-slate-600"

const TEXT_LINK = "japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700"

// 見出しと短い説明の並び。行き先（href）のある行は、行全体がそのページへのリンクになる（リンクの文字は見出しだけ）。
// 行き先のある行と無い行が混ざる並びでは、無い行の見出しを本文の色にする（押せないものを、押せそうに見せない）。
// id を渡すと、その行へ # で移れる。
export function Points({ items }: { items: { head: string; text: string; href?: string; id?: string }[] }) {
  // 見出しの欄は、広い画面で 16 字ほど。
  const head = (text: string) => <AutoPhrases text={text} max={14} />
  return (
    <dl className="max-w-4xl border-t border-blue-500/25">
      {items.map((item) => (
        <div key={item.head} id={item.id} className={`${ROW}${item.id ? " scroll-mt-28" : ""}${item.href ? " relative transition-colors hover:bg-blue-50/60" : ""}`}>
          <dt className={`japanese-text text-[16px] md:text-[17px] leading-[1.7] [word-break:auto-phrase] ${item.href ? "text-blue-600" : "text-slate-800"}`}>
            {item.href ? <a href={item.href} className="underline underline-offset-4 after:absolute after:inset-0 hover:text-blue-700">{head(item.head)}</a> : head(item.head)}
          </dt>
          <dd className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

// 画面の絵や写真。押すと、大きく見られる（絵の右下に「＋」の印）。
// 窓の中では、元の絵の横幅（width）より大きくは広げない。元の絵が囲み（既定は 768px）より小さい時は、
// className で囲みを元の幅より狭くする（そうしないと、押した時に、ページの中より小さく出る）。
// href を渡すと、絵を押した時にその先（デモなど、外のページ）が別のタブで開き、説明の終わりにも同じ先への文字のリンクを置く。
// 外のページが開くことが押す前に分かるように、絵の右下に印を重ね、読み上げにも伝える。
// 絵のリンクは、キーボードでは止まらない（同じ先への文字のリンクがすぐ下にあるため）。
export function Shot({ src, alt, caption, width, height, className = "max-w-3xl pt-4", href, hrefLabel = "デモで開く" }: { src: string; alt: string; caption: string; width: number; height: number; className?: string; href?: string; hrefLabel?: string }) {
  const imgClass = "h-auto w-full rounded-2xl border border-blue-500/25"
  return (
    <figure className={className}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1} className="group relative block transition-opacity hover:opacity-90">
          <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className={imgClass} />
          <CornerMark kind="out" />
          <span className="sr-only">（別のタブで開きます）</span>
        </a>
      ) : (
        // 絵の説明（alt）は文で終わるものがあるので、ボタンの名前は「…を大きく見る」とつなげず、後ろに添える。
        <ZoomImage photo={{ src, alt, caption, width, height }} className="rounded-2xl" imgClassName={imgClass} label={`${alt}（押すと大きく見られます）`} />
      )}
      <figcaption className="mt-3 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">
        {caption}
        {href ? (
          <>
            {" "}
            <ExternalLink href={href} className="whitespace-nowrap text-blue-600 underline underline-offset-4 hover:text-blue-700">{hrefLabel}</ExternalLink>
          </>
        ) : null}
      </figcaption>
    </figure>
  )
}

export const Sub = ({ children }: { children: string }) => <h3 className="pt-6 japanese-text text-[17px] md:text-[18px] text-slate-800">{children}</h3>

// 外のページ（当時のプレスリリース、デモなど）へのリンクの並び。
export function OutLinks({ links }: { links: { label: string; href: string }[] }) {
  const linkClass = `inline-flex min-h-[44px] items-center text-[15px] md:text-[16px] leading-[1.6] ${TEXT_LINK}`
  return (
    <ul className="flex flex-col gap-x-8 gap-y-2 pt-1 sm:flex-row sm:flex-wrap">
      {links.map((link) => (
        <li key={link.href}>
          {link.href.startsWith("http") ? (
            <ExternalLink href={link.href} className={linkClass}>{link.label}</ExternalLink>
          ) : (
            <a href={link.href} className={linkClass}>{link.label}</a>
          )}
        </li>
      ))}
    </ul>
  )
}

// ページの頭に置く、中身の一覧（目次）。押すとその節へ移る。節が 5 つ以上ある長いページに置く。
// numbered: 節に番号があるページでは、同じ番号を左に出す。state・since は、右に添える短い説明（いまの状態・時期・件数など）。
// compact: 幅の狭い所（横に並べた列）に置く時に、説明を名前の下に回す。
// 右端の「↓」は、同じページの下へ移る印（ほかのページへ移るリンクと見分けるため）。
// 名前の欄は、いちばん狭い時（画面の幅 375px）で 16 字ほど。言葉のまとまりの途中では折らない。
export type IndexItem = { id: string; name: string; state?: string; since?: string }

export function StoryIndex({ items, numbered = true, compact = false, label = "このページの目次", className = "mt-10 max-w-4xl" }: { items: readonly IndexItem[]; numbered?: boolean; compact?: boolean; label?: string; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ol role="list" className="border-t border-blue-500/25">
        {items.map((item, i) => (
          <li key={item.id} className="border-b border-blue-500/25">
            <a href={`#${item.id}`} className="group flex min-h-[48px] items-baseline gap-x-3 py-3.5">
              {numbered ? <span aria-hidden="true" className="w-7 shrink-0 text-[15px] font-bold text-blue-400">{String(i + 1).padStart(2, "0")}</span> : null}
              <span className={`flex min-w-0 flex-1 flex-col gap-x-6 gap-y-0.5 ${compact ? "" : "sm:flex-row sm:items-baseline"}`}>
                <span className={`flex-1 japanese-text text-[16px] leading-[1.6] text-blue-600 underline-offset-4 group-hover:underline [word-break:auto-phrase] ${compact ? "" : "md:text-[18px]"}`}><AutoPhrases text={item.name} max={14.5} /></span>
                {item.state || item.since ? (
                  <span className={`shrink-0 font-japanese text-[13px] text-slate-700 ${compact ? "" : "sm:text-[14px]"}`}>
                    {item.state ? <span className="font-bold text-blue-700">{item.state}</span> : null}
                    {item.since ? <span className={item.state ? "ml-3" : ""}>{item.since}</span> : null}
                  </span>
                ) : null}
              </span>
              <span aria-hidden="true" className="shrink-0 text-[15px] leading-none text-blue-400">↓</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

// 同じページの中の、年や種類のまとまりへ移るリンクの並び（長い一覧の頭に置く）。note は、名前に添える件数など。
export function JumpLinks({ label, items, className = "mt-6" }: { label: string; items: readonly { id: string; name: string; note?: string }[]; className?: string }) {
  return (
    <nav aria-label={label} className={className}>
      <ul role="list" className="flex flex-wrap items-center gap-2">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`} className="inline-flex min-h-[44px] items-baseline gap-2 rounded-full border border-blue-500/40 bg-white px-4 py-2.5 japanese-text text-[15px] leading-none text-blue-700 transition-colors hover:border-blue-600 hover:text-blue-800">
              {item.name}
              {item.note ? <span className="font-japanese font-normal text-[13px] text-slate-600">{item.note}</span> : null}
              <span aria-hidden="true" className="text-[13px] text-blue-400">↓</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
