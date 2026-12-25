import { AI_PAGES, BSIDE_HOME, BSIDE_PAGES } from "@/lib/site"

type Tab = { path: string; label: string }

// 同じまとまりのページを行き来する並び。それぞれのページの頭の、現在地のすぐ下に置く。
// 先頭は、まとまりの入口（親）。中のページ（丸い枠）と見分けがつくように、「‹」を付けた文字のリンクにする。
// いま開いているページは、塗りで示す。狭い画面では 2 行に折り返し、全部の行き先がいつも見えるようにする（横へ送る形にしない）。
// 名前は、メニューやフッターと同じものを出す（縮めた名前にすると、別のページに見える）。
function Tabs({ label, parent, pages, current }: { label: string; parent: Tab; pages: readonly Tab[]; current: string }) {
  return (
    <nav aria-label={label} className="mt-6">
      <ul role="list" className="flex flex-wrap items-center gap-x-2 gap-y-2">
        <li>
          {/* 「‹」と名前は、改行しない空白でつないで 1 つのまとまりにする（別の箱にすると、下線が 2 本に切れる）。 */}
          <a href={parent.path} className="inline-flex min-h-[44px] items-center pr-2 text-[14px] sm:text-[15px] whitespace-nowrap japanese-text text-blue-700 underline underline-offset-4 hover:text-blue-900">
            <span>
              <span aria-hidden="true">{"‹\u00a0"}</span>
              {parent.label}
            </span>
          </a>
        </li>
        {pages.map((page) => {
          const here = page.path === current
          return (
            <li key={page.path}>
              <a
                href={page.path}
                aria-current={here ? "page" : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-full border px-4 text-[14px] sm:text-[15px] whitespace-nowrap japanese-text transition-colors ${here ? "border-blue-600 bg-blue-600 text-white" : "border-blue-500/40 bg-white/70 text-blue-700 hover:border-blue-600 hover:bg-white hover:text-blue-800"}`}
              >
                {page.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

// 「埼玉のAI、略してサイ」の中のページの並び。入口の /ai/ には置かない（入口では、絵つきのカードで中のページを見せる）。
export function AiTabs({ current }: { current: (typeof AI_PAGES)[number]["path"] }) {
  const [home, ...pages] = AI_PAGES
  return <Tabs label="埼玉のAIのページ" parent={{ path: home.path, label: home.name }} pages={pages.map((page) => ({ path: page.path, label: page.name }))} current={current} />
}

// B面のページの並び。B面の入口は、トップの節。
export function BSideTabs({ current }: { current: (typeof BSIDE_PAGES)[number]["path"] }) {
  return <Tabs label="B面のページ" parent={{ path: BSIDE_HOME.path, label: BSIDE_HOME.name }} pages={BSIDE_PAGES.map((page) => ({ path: page.path, label: page.name }))} current={current} />
}
