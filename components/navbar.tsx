"use client"

import { ChevronDown, Mail, Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { AI_PAGES, BSIDE_PAGES, CONTACT_MENU, SITE_MENU, type MenuKey } from "@/lib/site"

// current: いま開いているページのまとまり（取り組みの一覧と個別のページでは "projects"、埼玉のAIの中のページでは "ai"、
// 没企画シリーズ・サイ図鑑・落書き帳では "bside"、お知らせの一覧と記事では "news"）。
// inner: 一覧の下の個別のページ（お知らせの記事・取り組みの個別のページ・活動の記録）で渡す印。
// aiPage: 「埼玉のAI」の中の、いま開いているページの住所。bsidePage: 「B面」の中の、いま開いているページの住所。
export default function Navbar({ onHome = false, current, inner = false, aiPage, bsidePage }: { onHome?: boolean; current?: MenuKey; inner?: boolean; aiPage?: (typeof AI_PAGES)[number]["path"]; bsidePage?: (typeof BSIDE_PAGES)[number]["path"] }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // 広い画面で、中のページの一覧を開いているまとまり。opened は、ポインターを重ねて開いたか（hover）、ボタンで開いたか（click）。
  const [openKey, setOpenKey] = useState<MenuKey | null>(null)
  const opened = useRef<"hover" | "click" | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // 開いたメニューは、Esc キーと、メニューの外を押した時に閉じる。Esc の時は、開いたボタンへ戻る。
  useEffect(() => {
    if (!isMenuOpen && openKey === null) return
    const close = () => {
      setIsMenuOpen(false)
      setOpenKey(null)
      opened.current = null
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (isMenuOpen) menuButton.current?.focus()
      else if (openKey) document.getElementById(`menu-toggle-${openKey}`)?.focus()
      close()
    }
    const onDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close()
    }
    document.addEventListener("keydown", onKey)
    document.addEventListener("pointerdown", onDown)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.removeEventListener("pointerdown", onDown)
    }
  }, [isMenuOpen, openKey])

  // トップでは同じページの中の移動（#…）、下のページからはトップへ（/#…）。
  // トップで /#… にすると、?utm_source=… 付きで来た人が入力中の問い合わせが、ページの読み直しで消える。
  const href = (path: string) => (onHome && path.startsWith("/#") ? path.slice(1) : path)
  const closeMenu = () => setIsMenuOpen(false)
  const closeSub = (key: MenuKey) => {
    setOpenKey((now) => (now === key ? null : now))
    opened.current = null
  }
  // 中のページや個別のページを開いている時、親の項目は「いまのページ」ではなく「いまいるまとまり」と伝える。
  const ariaCurrent = (key: string) => (current === key ? { "aria-current": key === "bside" || inner || (aiPage && aiPage !== "/ai/") ? ("true" as const) : ("page" as const) } : {})
  const openPage = aiPage ?? bsidePage
  // 下へ送った後とメニューを開いた時は、後ろの青いカードや文字に紛れないように、地を白くする。
  const solid = scrolled || isMenuOpen || openKey !== null ? "nav-pill-solid" : ""
  const tone = (key: MenuKey) => (current === key ? "bg-blue-200 text-blue-900" : "text-blue-700 hover:bg-blue-50 hover:text-blue-800")

  return (
    <div
      ref={root}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50"
      // Tab でメニューの外へ出たら、狭い画面のメニューを閉じる（開いたままだと、移った先のリンクを覆う）。
      // 移り先が分からない時（null）は閉じない。ブラウザーによっては、メニューの中を押した時も null になる。
      onBlur={(event) => {
        const next = event.relatedTarget as Node | null
        if (next && !event.currentTarget.contains(next)) setIsMenuOpen(false)
      }}
    >
      <div className={`nav-pill ${solid} rounded-full px-8 py-4 flex items-center justify-between min-w-fit transition-all duration-300`}>
        {/* 押せる高さは 44px（内側の余白と同じだけ外へ戻すので、メニューの高さは変わらない）。 */}
        <a href={href("/#top")} onClick={closeMenu} className="-my-2 py-2 text-blue-600 font-semibold text-lg tracking-wide whitespace-nowrap">STUDIO SAITAMA</a>

        {/* 広い画面のメニュー。中のページを持つまとまり（埼玉のAI・B面）は、名前の横のボタンで一覧が開く。
            名前そのものは、まとまりの入口へのリンクのまま残す。ポインターを重ねても開く。 */}
        <nav aria-label="メインメニュー" className="hidden lg:flex items-center gap-1 ml-8">
          {SITE_MENU.map((item) => {
            if (item.children.length === 0) {
              return (
                <a key={item.key} href={href(item.path)} {...ariaCurrent(item.key)} className={`px-4 py-2 rounded-full text-[15px] whitespace-nowrap japanese-text transition-colors ${tone(item.key)}`}>
                  {item.name}
                </a>
              )
            }
            const open = openKey === item.key
            return (
              <div
                key={item.key}
                className="relative"
                onMouseEnter={() => {
                  if (openKey === item.key) return
                  opened.current = "hover"
                  setOpenKey(item.key)
                }}
                onMouseLeave={() => {
                  if (opened.current === "hover") closeSub(item.key)
                }}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget as Node | null)) closeSub(item.key)
                }}
              >
                <div className={`flex items-center rounded-full transition-colors ${tone(item.key)}`}>
                  <a href={href(item.path)} {...ariaCurrent(item.key)} className="py-2 pl-4 pr-1 text-[15px] whitespace-nowrap japanese-text">
                    {item.name}
                  </a>
                  <button
                    type="button"
                    id={`menu-toggle-${item.key}`}
                    aria-expanded={open}
                    aria-controls={`submenu-${item.key}`}
                    aria-label={`${item.name}の中のページ`}
                    className="flex h-9 w-8 items-center justify-center rounded-full"
                    onClick={() => {
                      // 重ねて開いた一覧をボタンで押した時は、閉じずに開いたままにする。
                      if (open && opened.current === "click") return closeSub(item.key)
                      opened.current = "click"
                      setOpenKey(item.key)
                    }}
                  >
                    <ChevronDown size={16} aria-hidden="true" className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {/* 上の余白（pt-3）は、名前から一覧へポインターを動かす間に閉じないようにするための通り道。 */}
                <div id={`submenu-${item.key}`} hidden={!open} className="absolute left-0 top-full pt-3">
                  <ul aria-label={`${item.name}の中のページ`} className="nav-pill nav-pill-solid min-w-[15rem] rounded-2xl p-2">
                    {item.children.map((page) => (
                      <li key={page.path}>
                        <a
                          href={page.path}
                          aria-current={openPage === page.path ? "page" : undefined}
                          className={`flex min-h-[44px] items-center rounded-xl px-4 text-[15px] whitespace-nowrap japanese-text transition-colors ${openPage === page.path ? "bg-blue-100 text-blue-900" : "text-blue-700 hover:bg-blue-50 hover:text-blue-800"}`}
                        >
                          {page.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
          {/* 塗りの色は「いまいる場所」だけに使う。お問い合わせは枠だけにして、現在地と見分けがつくようにする。 */}
          <a href={href(CONTACT_MENU.path)} className="ml-3 flex items-center gap-2 px-5 py-2 rounded-full border border-blue-600 text-blue-700 text-[15px] whitespace-nowrap japanese-text transition-colors hover:bg-blue-600 hover:text-white">
            <Mail size={16} aria-hidden="true" />
            {CONTACT_MENU.name}
          </a>
        </nav>

        {/* 狭い画面のメニューを開くボタン。押せる範囲は 44px 四方（絵は 24px のまま、位置も変えない）。 */}
        <button
          ref={menuButton}
          type="button"
          aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          className="lg:hidden -my-2 -mr-2.5 ml-3.5 flex h-11 w-11 items-center justify-center rounded-full text-blue-700 hover:text-blue-800 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </div>

      {/* 狭い画面のメニュー。背の低い画面では、メニューの中だけを送れる（site-menu。app/globals.css）。 */}
      {/* 閉じる時も要素は消さずに隠す（hidden）。押したリンクがその場でページから外れないので、どのブラウザでも移動が確実に起きる。 */}
      <nav id="site-menu" aria-label="メインメニュー" hidden={!isMenuOpen} className="site-menu lg:hidden mt-2 nav-pill nav-pill-solid rounded-2xl px-6 py-4 min-w-[200px]">
        <ul>
          {[...SITE_MENU, { key: "contact", ...CONTACT_MENU, children: [] }].map((item) => (
            <li key={item.key}>
              <a href={href(item.path)} onClick={closeMenu} {...ariaCurrent(item.key)} className={`-mx-2 flex min-h-[44px] items-center gap-3 rounded-xl px-3 ${current === item.key ? "bg-blue-100" : ""}`}>
                <span className="w-[92px] text-sm font-bold tracking-[0.06em] text-blue-600">{item.label}</span>
                <span className="text-[15px] text-gray-700 whitespace-nowrap japanese-text">{item.name}</span>
              </a>
              {/* 中のページは、親の名前より一段下げ、左に線を引いて、親子と分かるようにする。 */}
              {item.children.length > 0 ? (
                <ul className="mb-1 ml-[104px] border-l-2 border-blue-200 pl-3">
                  {item.children.map((page) => (
                    <li key={page.path}>
                      <a href={page.path} onClick={closeMenu} aria-current={openPage === page.path ? "page" : undefined} className={`flex min-h-[44px] items-center text-[14px] whitespace-nowrap japanese-text ${openPage === page.path ? "text-blue-800 underline underline-offset-4" : "text-gray-700"}`}>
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
