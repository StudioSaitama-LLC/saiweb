import AutoPhrases from "@/components/auto-phrases"
import type { NewsItem } from "@/lib/news"

export const dateLabel = (date: string) => date.replaceAll("-", ".")

// お知らせ 1 件の行。トップの NEWS の節と、お知らせの一覧（/news/）、記事の終わりの「ほかのお知らせ」で使う。
export default function NewsRow({ item }: { item: NewsItem }) {
  // サイトの中のお知らせ（/news/<slug>/）は同じタブで、PR TIMES は別のタブで開く。
  // 行の全体が 1 本のリンクなので、移る印は題のすぐ後ろに置く（サイトの中は「→」、外は「↗」。改行しない空白でつなぎ、印だけが次の行に落ちないようにする）。
  const internal = item.href.startsWith("/")
  // 題と副題のまとまりの長さの上限（全角の字数）。写真のある行は、4 列に並びはじめる幅 768px の時に、題の欄がいちばん狭い（題で 9 字、副題で 12 字ほど）。
  // 写真の無い行がいちばん狭いのは、幅 375px の画面（題で 19 字、副題で 23 字ほど）。どちらも、それより 1 割ほど小さくする。
  const max = item.image ? { title: 8, sub: 10.5 } : { title: 17, sub: 20 }
  return (
    <li className="border-b border-blue-500/25">
      <a
        href={item.href}
        {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        className={`group grid grid-cols-1 gap-x-6 gap-y-2 py-6 items-baseline ${item.image ? "md:grid-cols-[130px_150px_minmax(0,1fr)_200px]" : "md:grid-cols-[130px_150px_minmax(0,1fr)]"}`}
      >
        {item.date ? (
          <time dateTime={item.date} className="font-bold text-blue-700 text-[15px]">{dateLabel(item.date)}</time>
        ) : (
          <span className="font-bold text-blue-700 text-[15px]">{item.dateLabel}</span>
        )}
        <span className="text-[12px] font-extrabold tracking-[0.08em] text-blue-600">{item.kind}</span>
        <span className="[overflow-wrap:anywhere] japanese-text text-[17px] md:text-[19px] leading-[1.7] text-blue-600 [word-break:auto-phrase]">
          <span className="group-hover:underline underline-offset-4"><AutoPhrases text={item.title} max={max.title} /></span>
          <span aria-hidden="true">{"\u00a0"}{internal ? "→" : "↗"}</span>
          {item.sub ? <span className="block mt-1 font-japanese font-normal text-[14px] leading-[1.8] text-slate-800"><AutoPhrases text={item.sub} max={max.sub} /></span> : null}
          {internal ? null : <span className="sr-only">（PR TIMES・別のタブで開きます）</span>}
        </span>
        {item.image ? (
          <img src={item.image.src} alt="" width={item.image.width} height={item.image.height} loading="lazy" decoding="async" className="mt-2 aspect-[3/2] w-full rounded-2xl object-cover object-[50%_40%] md:mt-0 md:self-center" />
        ) : null}
      </a>
    </li>
  )
}
