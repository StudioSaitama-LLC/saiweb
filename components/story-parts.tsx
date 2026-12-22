
// 読み物のページ（勝手に開発シリーズ、没企画シリーズ）で使う、見出しと短い説明の並び、画像、小見出し。
export const ROW = "grid grid-cols-1 gap-1 border-b border-blue-500/25 py-5 md:grid-cols-[17rem_1fr] md:items-baseline md:gap-8"
export const NOTE_TEXT = "font-japanese font-normal text-[13px] md:text-[14px] leading-[1.7] text-slate-600"

const TEXT_LINK = "japanese-text text-blue-600 underline underline-offset-4 hover:text-blue-700"

export function Points({ items }: { items: { head: string; text: string; href?: string; id?: string }[] }) {
  return (
    <dl className="max-w-4xl border-t border-blue-500/25">
      {items.map((item) => (
        <div key={item.head} id={item.id} className={`${ROW}${item.id ? " scroll-mt-28" : ""}`}>
          <dt className="japanese-text text-[16px] md:text-[17px] leading-[1.7] text-blue-600 [word-break:auto-phrase]">
            {item.href ? <a href={item.href} className="underline underline-offset-4 hover:text-blue-700">{item.head}</a> : item.head}
          </dt>
          <dd className="font-japanese font-normal text-[15px] md:text-[16px] leading-[1.75] text-slate-800">{item.text}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Shot({ src, alt, caption, width, height, className = "max-w-3xl pt-4" }: { src: string; alt: string; caption: string; width: number; height: number; className?: string }) {
  return (
    <figure className={className}>
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" className="h-auto w-full rounded-2xl border border-blue-500/25" />
      <figcaption className="mt-3 font-japanese font-normal text-[13px] leading-[1.7] text-slate-600">{caption}</figcaption>
    </figure>
  )
}

export const Sub = ({ children }: { children: string }) => <h3 className="pt-6 japanese-text text-[17px] md:text-[18px] text-slate-800">{children}</h3>

// 外のページ（当時のプレスリリース、デモなど）へのリンクの並び。
export function OutLinks({ links }: { links: { label: string; href: string }[] }) {
  return (
    <ul className="flex flex-col gap-x-8 gap-y-2 pt-1 sm:flex-row sm:flex-wrap">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`inline-flex min-h-[44px] items-center text-[15px] md:text-[16px] leading-[1.6] ${TEXT_LINK}`}>
            {link.label}{link.href.startsWith("http") ? " ↗" : ""}
          </a>
        </li>
      ))}
    </ul>
  )
}

// 読み物の頭に置く、中身の一覧（名前・いまの状態・時期）。押すとその節へ移る。
export function StoryIndex({ items }: { items: readonly { id: string; name: string; state: string; since: string }[] }) {
  return (
    <ol role="list" className="mt-10 max-w-4xl border-t border-blue-500/25">
      {items.map((item, i) => (
        <li key={item.id} className="border-b border-blue-500/25">
          <a href={`#${item.id}`} className="group flex min-h-[44px] flex-col gap-x-6 gap-y-1 py-4 sm:flex-row sm:items-baseline">
            <span aria-hidden="true" className="w-7 shrink-0 text-[15px] font-bold text-blue-400">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 japanese-text text-[17px] md:text-[18px] leading-[1.6] text-blue-600 group-hover:underline underline-offset-4">{item.name}</span>
            <span className="shrink-0 font-japanese text-[14px] text-slate-700">
              <span className="font-bold text-blue-700">{item.state}</span>
              <span className="ml-3">{item.since}</span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  )
}

