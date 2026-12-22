import type { ReactNode } from "react"

export type TimelineItem = {
  date: string // 画面に出す日付（例 "2019.11.1"）
  head: string
  text?: string
  kind?: string // 種類（展示、釣り行など）
  place?: string
  links?: { label: string; href: string }[]
  image?: { src: string; alt: string; width: number; height: number }
}

// 日付の順に並べる年表。左に日付と線、右に題と文、写真がある件は右端（狭い幅では文の下）に添える。
export default function Timeline<T extends TimelineItem>({ items, className = "mt-10", render }: { items: readonly T[]; className?: string; render?: (item: T) => ReactNode }) {
  return (
    <ol role="list" className={`border-l-2 border-blue-200 ${className}`}>
      {items.map((item) => (
        <li key={`${item.date}${item.head}`} className="relative pb-9 pl-6 last:pb-0 md:pl-8">
          <span aria-hidden="true" className="absolute -left-[7px] top-[9px] h-3 w-3 rounded-full border-2 border-white bg-blue-500" />
          <div className={item.image ? "md:grid md:grid-cols-[minmax(0,1fr)_240px] md:gap-8" : ""}>
            <div>
              <p className="flex flex-wrap items-baseline gap-x-3 font-japanese text-[14px] leading-[1.8] text-blue-700">
                <span className="font-bold">{item.date}</span>
                {item.kind ? <span className="rounded-full bg-blue-100 px-2.5 text-[12px]">{item.kind}</span> : null}
                {item.place ? <span className="text-[13px] text-slate-600">{item.place}</span> : null}
              </p>
              <h3 className="mt-1 japanese-text text-[16px] md:text-[17px] leading-[1.65] text-slate-800 [word-break:auto-phrase]">{item.head}</h3>
              {item.text ? <p className="mt-1.5 font-japanese font-normal text-[15px] leading-[1.8] text-slate-700">{item.text}</p> : null}
              {item.links ? (
                <ul className="mt-1.5 flex flex-wrap gap-x-6">
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="inline-flex min-h-[32px] items-center japanese-text text-[14px] text-blue-600 underline underline-offset-4 hover:text-blue-700">
                        {link.label}{link.href.startsWith("http") ? " ↗" : ""}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
              {render?.(item)}
            </div>
            {item.image ? <img src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" decoding="async" className={`mt-4 w-full max-w-[340px] rounded-xl object-cover md:mt-1 ${item.image.width > item.image.height * 1.6 ? "h-auto" : "aspect-[4/3]"}`} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}
