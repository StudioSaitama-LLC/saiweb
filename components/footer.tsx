import React from "react"
import { AI_PAGES, BSIDE_PAGES, COMPANY, OFFICE_ADDRESS_LINE } from "@/lib/site"

// onHome: トップに置くときは、お問い合わせを同じページの中の移動（#contact）にする。
// トップで /#contact にすると、?utm_source=… 付きで来た人が入力中の問い合わせが、ページの読み直しで消える。
export default function Footer({ onHome = false }: { onHome?: boolean }) {
  const links = [
    { label: "取り組み・実績", href: "/projects/" },
    { label: "会社概要", href: "/company/" },
    ...AI_PAGES.map((page) => ({ label: page.name, href: page.path })),
    ...BSIDE_PAGES.filter((page) => page.path !== "/ai/lab/").map((page) => ({ label: page.name, href: page.path })),
    { label: "お問い合わせ", href: onHome ? "#contact" : "/#contact" },
  ]
  return (
    <footer className="bg-blue-900 text-white py-10">
      <div className="max-w-7xl mx-auto px-6 text-center space-y-2">
        <div className="text-lg font-bold">{COMPANY.legalName}</div>
        <div className="text-sm text-white/80">
          <div>{COMPANY.office.label}</div>
          <div>{OFFICE_ADDRESS_LINE}</div>
        </div>
        <div className="text-base">{COMPANY.email}</div>
        <nav aria-label="サイト内のリンク" className="pt-2">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-white/90 hover:text-white underline underline-offset-4">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="text-xs text-white/70 mt-2">© {new Date().getFullYear()} {COMPANY.legalNameEn}</div>
      </div>
    </footer>
  )
}
