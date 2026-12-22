"use client"

import { Mail, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { AI_PAGES, BSIDE_PAGES } from "@/lib/site"

// current: いま開いているページ（取り組みの一覧と個別のページでは "projects"、声の記録とサイ坊では "ai"、落書き帳では "bside"）。
// aiPage: 「埼玉のAI」の中の、いま開いているページの住所。bsidePage: 「B面」の中の、いま開いているページの住所。
export default function Navbar({ onHome = false, current, aiPage, bsidePage }: { onHome?: boolean; current?: "projects" | "ai" | "bside" | "company"; aiPage?: (typeof AI_PAGES)[number]["path"]; bsidePage?: (typeof BSIDE_PAGES)[number]["path"] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // トップでは同じページの中の移動（#…）、下のページからはトップへ（/#…）。
  // トップで /#… にすると、?utm_source=… 付きで来た人が入力中の問い合わせが、ページの読み直しで消える。
  const home = onHome ? "" : "/"
  const closeMenu = () => setIsMenuOpen(false)
  const items = [
    { key: "projects", label: "PROJECTS", labelJa: "取り組み・実績", href: "/projects/" },
    { key: "ai", label: "SAI", labelJa: "埼玉のAI", href: "/ai/" },
    { key: "bside", label: "B-SIDE", labelJa: "B面", href: `${home}#b-side` },
    { key: "company", label: "COMPANY", labelJa: "会社概要", href: "/company/" },
    { key: "news", label: "NEWS", labelJa: "お知らせ", href: `${home}#news` },
  ]
  const contact = { label: "CONTACT", labelJa: "お問い合わせ", href: `${home}#contact` }
  // 中のページを開いている時、親の「埼玉のAI」は「いまのページ」ではなく「いまいるまとまり」と伝える。
  const ariaCurrent = (key: string) => (current === key ? { "aria-current": key === "bside" || (aiPage && aiPage !== "/ai/") ? ("true" as const) : ("page" as const) } : {})
  // メニューの下に並べる中のページ（勝手に開発シリーズは、埼玉のAIの下にだけ出す）。
  const children: Record<string, { path: string; name: string }[]> = {
    ai: AI_PAGES.filter((page) => page.path !== "/ai/"),
    bside: BSIDE_PAGES.filter((page) => page.path !== "/ai/lab/"),
  }
  const openPage = aiPage ?? bsidePage
  // 下へ送った後とメニューを開いた時は、後ろの青いカードや文字に紛れないように、地を白くする。
  const solid = scrolled || isMenuOpen ? "nav-pill-solid" : ""

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div className={`nav-pill ${solid} rounded-full px-8 py-4 flex items-center justify-between min-w-fit transition-all duration-300`}>
        <a href={`${home}#top`} onClick={closeMenu} className="text-blue-600 font-semibold text-lg tracking-wide whitespace-nowrap">STUDIO SAITAMA</a>

        {/* Desktop Navigation */}
        <nav aria-label="メインメニュー" className="hidden lg:flex items-center gap-1 ml-8">
          {items.map((item) => (
            <a
              key={item.key}
              href={item.href}
              {...ariaCurrent(item.key)}
              className={`px-4 py-2 rounded-full text-[15px] whitespace-nowrap japanese-text transition-colors ${current === item.key ? "bg-blue-200 text-blue-900" : "text-blue-700 hover:bg-blue-50 hover:text-blue-800"}`}
            >
              {item.labelJa}
            </a>
          ))}
          {/* 塗りの色は「いまいる場所」だけに使う。お問い合わせは枠だけにして、現在地と見分けがつくようにする。 */}
          <a href={contact.href} className="ml-3 flex items-center gap-2 px-5 py-2 rounded-full border border-blue-600 text-blue-700 text-[15px] whitespace-nowrap japanese-text transition-colors hover:bg-blue-600 hover:text-white">
            <Mail size={16} aria-hidden="true" />
            {contact.labelJa}
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          className="lg:hidden ml-6 text-blue-700 hover:text-blue-800 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {/* 閉じる時も要素は消さずに隠す（hidden）。押したリンクがその場でページから外れないので、どのブラウザでも移動が確実に起きる。 */}
      <nav id="site-menu" aria-label="メインメニュー" hidden={!isMenuOpen} className="lg:hidden mt-2 nav-pill nav-pill-solid rounded-2xl px-6 py-4 min-w-[200px]">
        <ul>
          {[...items, { key: "contact", ...contact }].map((item) => (
            <li key={item.key}>
              <a href={item.href} onClick={closeMenu} {...ariaCurrent(item.key)} className={`-mx-2 flex min-h-[44px] items-center gap-3 rounded-xl px-3 ${current === item.key ? "bg-blue-100" : ""}`}>
                <span className="w-[92px] text-sm font-bold tracking-[0.06em] text-blue-600">{item.label}</span>
                <span className="text-[15px] text-gray-700 whitespace-nowrap japanese-text">{item.labelJa}</span>
              </a>
              {children[item.key] ? (
                <ul className="ml-[104px] pl-1">
                  {children[item.key].map((page) => (
                    <li key={page.path}>
                      <a href={page.path} onClick={closeMenu} aria-current={openPage === page.path ? "page" : undefined} className={`flex min-h-[44px] items-center text-[15px] whitespace-nowrap japanese-text ${openPage === page.path ? "text-blue-800 underline underline-offset-4" : "text-gray-700"}`}>
                        {page.name}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
