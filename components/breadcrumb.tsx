import { COMPANY } from "@/lib/site"

// 下のページの頭に置く現在地（パンくず）。parents は、トップといまのページの間にあるページ。
export default function Breadcrumb({ current, parents = [] }: { current: string; parents?: readonly { path: string; name: string }[] }) {
  return (
    <nav aria-label="現在地" className="text-sm text-blue-700 japanese-text">
      <ol className="flex flex-wrap items-center gap-2">
        {[{ path: "/", name: COMPANY.name }, ...parents].map((page) => (
          <li key={page.path} className="flex items-center gap-2">
            {/* 見た目と行の高さは変えずに、押せる高さだけを上下に広げる（透明な面）。 */}
            <a href={page.path} className="relative underline underline-offset-4 hover:text-blue-800 after:absolute after:inset-x-0 after:-inset-y-3 after:content-['']">
              {page.name}
            </a>
            <span aria-hidden="true">›</span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  )
}
