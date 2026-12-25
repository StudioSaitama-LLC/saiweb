import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { SITE_MENU, type MenuKey } from "@/lib/site"

// 見つからないページには Next が自動で noindex を入れる。layout の robots（index, follow）を引き継ぐと
// 食い違う 2 本になるので、null で外して自動の noindex 1 本だけにする。
export const metadata: Metadata = {
  title: "ページが見つかりません",
  robots: null,
}

// トップへ戻らなくても、よく見られるページへ移れるように並べる。名前と行き先は、メニューと同じ一覧から引く。
const LINK_KEYS: readonly MenuKey[] = ["projects", "ai", "news"]
const LINKS = SITE_MENU.filter((item) => LINK_KEYS.includes(item.key))

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main" className="hero-gradient min-h-screen overflow-x-hidden overflow-x-clip">
        <div className="max-w-7xl mx-auto px-6 pt-40 pb-24">
          <p className="hilowave-text text-left text-[clamp(40px,16vw,200px)]">404</p>
          <h1 className="mt-8 text-[24px] md:text-[36px] text-blue-500 font-bold japanese-text">ページが見つかりません</h1>
          <p className="mt-6 font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            お探しのページは移動したか、削除された可能性があります。
          </p>
          <div className="mt-10">
            <a href="/" className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-bold px-10 py-4 rounded-full shadow-lg transition-all duration-300 japanese-text">
              トップページへ
            </a>
          </div>
          <nav aria-label="ほかのページ" className="mt-10">
            <ul role="list" className="flex flex-col gap-x-8 gap-y-1 sm:flex-row sm:flex-wrap">
              {LINKS.map((item) => (
                <li key={item.key}>
                  <a href={item.path} className="inline-flex min-h-[44px] items-center japanese-text text-[16px] text-blue-600 underline underline-offset-4 hover:text-blue-700">
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <Footer />
    </>
  )
}
