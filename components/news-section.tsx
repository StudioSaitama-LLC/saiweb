import { NEWS, NEWS_ARCHIVE } from "@/lib/news"

const dateLabel = (date: string) => date.replaceAll("-", ".")

// トップの NEWS の節。お知らせ（いまは配信済みのプレスリリース）を新しい順に並べる。
export default function NewsSection() {
  return (
    <section id="news" aria-labelledby="news-heading" className="w-full max-w-7xl mx-auto px-6 mt-32 scroll-mt-28">
      <h2 id="news-heading">
        <span aria-hidden="true" className="hilowave-text block text-left text-[clamp(40px,16vw,256px)]">NEWS</span>
        <span className="sr-only">お知らせ（NEWS）</span>
      </h2>
      <ul className="mt-14 border-t border-blue-500/25">
        {NEWS.map((item) => {
          // サイトの中のお知らせ（/news/<slug>/）は同じタブで、PR TIMES は別のタブで開く。
          const internal = item.href.startsWith("/")
          return (
            <li key={item.href} className="border-b border-blue-500/25">
              <a
                href={item.href}
                {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                className={`group grid grid-cols-1 gap-x-6 gap-y-2 py-6 items-baseline ${item.image ? "md:grid-cols-[130px_150px_1fr_200px]" : "md:grid-cols-[130px_150px_1fr]"}`}
              >
                {item.date ? (
                  <time dateTime={item.date} className="font-bold text-blue-700 text-[15px]">{dateLabel(item.date)}</time>
                ) : (
                  <span className="font-bold text-blue-700 text-[15px]">{item.dateLabel}</span>
                )}
                <span className="text-[12px] font-extrabold tracking-[0.08em] text-blue-600">{item.kind}</span>
                <span className="japanese-text text-[17px] md:text-[19px] leading-[1.7] text-blue-600">
                  <span className="group-hover:underline underline-offset-4">{item.title}</span>
                  {item.sub ? <span className="block mt-1 font-japanese font-normal text-[14px] leading-[1.8] text-slate-800">{item.sub}</span> : null}
                  {internal ? null : <span className="sr-only">（PR TIMES・別のタブで開きます）</span>}
                </span>
                {item.image ? (
                  <img src={item.image.src} alt="" width={item.image.width} height={item.image.height} loading="lazy" decoding="async" className="mt-2 aspect-[3/2] w-full rounded-2xl object-cover object-[50%_40%] md:mt-0 md:self-center" />
                ) : null}
              </a>
            </li>
          )
        })}
      </ul>
      <p className="mt-8">
        <a href={NEWS_ARCHIVE.href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
          {NEWS_ARCHIVE.label}
        </a>
      </p>
    </section>
  )
}
