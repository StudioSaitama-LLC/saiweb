import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

// 見つからないページには Next が自動で noindex を入れる。layout の robots（index, follow）を引き継ぐと
// 食い違う 2 本になるので、null で外して自動の noindex 1 本だけにする。
export const metadata: Metadata = {
  title: "ページが見つかりません",
  robots: null,
}

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="hero-gradient min-h-screen overflow-x-hidden">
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
        </div>
      </main>
      <Footer />
    </>
  )
}
