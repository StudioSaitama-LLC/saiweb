"use client"

import { Home, Instagram, Mail, Menu, X } from "lucide-react"
import { useState, useEffect } from "react"

export default function Navbar({ onHome = false }: { onHome?: boolean }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [scrolled])

  // トップでは同じページの中の移動（#…）、下のページからはトップへ（/#…）。
  // トップで /#… にすると、?utm_source=… 付きで来た人が入力中の問い合わせが、ページの読み直しで消える。
  const home = onHome ? "" : "/"
  const closeMenu = () => setIsMenuOpen(false)
  const navItems = [
    { icon: Home, label: "ホーム", href: `${home}#top` },
    { icon: Instagram, label: "Instagram", ariaLabel: "WAZAO-IPPON の Instagram", href: "https://www.instagram.com/wazaoippon/" },
    { icon: Mail, label: "お問い合わせ", href: `${home}#contact` },
  ]

  return (
    <div className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50">
      <div
        className={`nav-pill rounded-full px-8 py-4 flex items-center justify-between min-w-fit transition-all duration-300 ${scrolled ? "bg-opacity-85 shadow-lg" : ""}`}
      >
        <a href={`${home}#top`} onClick={closeMenu} className="text-blue-500 font-semibold text-lg tracking-wide whitespace-nowrap">STUDIO SAITAMA</a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-4 ml-8">
          {navItems.map((item, index) => (
            <NavIcon key={index} icon={item.icon} href={item.href} label={item.ariaLabel ?? item.label} />
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label={isMenuOpen ? "メニューを閉じる" : "メニューを開く"}
          aria-expanded={isMenuOpen}
          aria-controls="site-menu"
          className="md:hidden ml-6 text-blue-500 hover:text-blue-600 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {/* 閉じる時も要素は消さずに隠す（hidden）。押したリンクがその場でページから外れないので、どのブラウザでも移動が確実に起きる。 */}
      <div id="site-menu" hidden={!isMenuOpen} className="md:hidden mt-2 nav-pill rounded-2xl p-6 min-w-[200px]">
        <div className="flex flex-col space-y-4">
          {/* アイコンと文字を 1 つのリンクにする（文字を押しても移動し、メニューが閉じる）。 */}
          {navItems.map((item, index) => {
            const Icon = item.icon
            const external = item.href.startsWith("http")
            return (
              <a
                key={index}
                href={item.href}
                onClick={closeMenu}
                {...(item.ariaLabel ? { "aria-label": item.ariaLabel } : {})}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center space-x-3"
              >
                <span className="p-3 bg-blue-50 bg-opacity-70 rounded-full text-blue-500 group-hover:bg-blue-100 group-hover:text-blue-600 transition-all backdrop-blur-sm">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <span className="text-sm text-gray-600 japanese-text">{item.label}</span>
              </a>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function NavIcon({ icon: Icon, href, label }: { icon: any; href?: string; label: string }) {
  const external = href?.startsWith("http")
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="p-3 bg-blue-50 bg-opacity-70 rounded-full text-blue-500 hover:bg-blue-100 hover:text-blue-600 transition-all cursor-pointer backdrop-blur-sm"
    >
      <Icon size={20} aria-hidden="true" />
    </a>
  )
}
