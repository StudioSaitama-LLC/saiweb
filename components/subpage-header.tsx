import { COMPANY } from "@/lib/site"

// 下のページの頭。現在地（パンくず）・大きな英字・ページの見出し（h1）を並べる。
export default function SubpageHeader({ eyebrow, title, current }: { eyebrow: string; title: string; current: string }) {
  return (
    <header className="max-w-7xl mx-auto px-6 pt-36 md:pt-44">
      <nav aria-label="現在地" className="text-sm text-blue-700 japanese-text">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <a href="/" className="underline underline-offset-4 hover:text-blue-800">
              {COMPANY.name}
            </a>
          </li>
          <li aria-hidden="true">›</li>
          <li aria-current="page">{current}</li>
        </ol>
      </nav>
      <p className="hilowave-text mt-10 text-left text-[clamp(40px,14vw,200px)]">{eyebrow}</p>
      <h1 className="mt-8 text-[24px] sm:text-[28px] md:text-[40px] text-blue-500 font-bold japanese-text [font-feature-settings:'palt']">{title}</h1>
    </header>
  )
}
