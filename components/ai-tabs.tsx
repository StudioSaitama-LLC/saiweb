import { AI_PAGES } from "@/lib/site"

// 「埼玉のAI、略してサイ」の中のページを行き来する並び。それぞれのページの頭の、現在地のすぐ下に置く。
export default function AiTabs({ current }: { current: (typeof AI_PAGES)[number]["path"] }) {
  return (
    <nav aria-label="埼玉のAIのページ" className="mt-6 border-b border-blue-500/25">
      <ul className="flex flex-wrap gap-x-4 sm:gap-x-9">
        {AI_PAGES.map((page) => (
          <li key={page.path}>
            <a
              href={page.path}
              aria-current={page.path === current ? "page" : undefined}
              className={`-mb-px flex min-h-[44px] items-center border-b-2 text-[14px] sm:text-[15px] md:text-[16px] whitespace-nowrap japanese-text transition-colors ${page.path === current ? "border-blue-600 text-blue-800" : "border-transparent text-blue-600 hover:border-blue-300 hover:text-blue-800"}`}
            >
              {page.tab}
              {page.note ? <span className="hidden sm:inline">{page.note}</span> : null}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
