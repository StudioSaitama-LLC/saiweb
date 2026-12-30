import React from "react"
import { COMPANY, CONTACT_MENU, OFFICE_ADDRESS_LINE, SECURITY_POLICY, SITE_MENU } from "@/lib/site"

const LINK = "inline-flex min-h-[44px] items-center underline underline-offset-4 hover:text-white md:min-h-[34px]"

// onHome: トップに置くときは、トップの節への移動を同じページの中の移動（#contact など）にする。
// トップで /#contact にすると、?utm_source=… 付きで来た人が入力中の問い合わせが、ページの読み直しで消える。
// リンクの並びは、上のメニューと同じ正本（lib/site.ts の SITE_MENU）から作る。中のページは、親の下に下げて並べる。
// 情報セキュリティ基本方針だけは最下段に置く。
export default function Footer({ onHome = false }: { onHome?: boolean }) {
  const href = (path: string) => (onHome && path.startsWith("/#") ? path.slice(1) : path)
  const singles = [...SITE_MENU.filter((item) => item.children.length === 0), { key: "contact", ...CONTACT_MENU }]
  const groups = SITE_MENU.filter((item) => item.children.length > 0)
  return (
    <footer className="bg-blue-900 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16">
        <div className="space-y-2">
          <div className="text-lg font-bold">{COMPANY.legalName}</div>
          <div className="text-sm text-white/80">
            <div>{COMPANY.office.label}</div>
            {/* 狭い幅で 2 行に折れる時は、郵便番号の後ろで折る（番地の「3-4」の途中で折れないように）。 */}
            <div>
              {OFFICE_ADDRESS_LINE.split(" ").map((part, i) => (
                <React.Fragment key={part}>
                  {i > 0 ? " " : null}
                  <span className="inline-block">{part}</span>
                </React.Fragment>
              ))}
            </div>
          </div>
          {/* メールアドレスは、押すとメールを書き始められるようにする（お問い合わせのフォームの下のリンクと同じ）。 */}
          <a href={`mailto:${COMPANY.email}`} className="inline-flex min-h-[44px] items-center text-base underline decoration-white/50 underline-offset-4 hover:decoration-white">{COMPANY.email}</a>
        </div>
        <nav aria-label="サイト内のリンク" className="grid grid-cols-2 gap-x-6 gap-y-8 text-sm sm:grid-cols-3">
          <ul>
            {singles.map((item) => (
              <li key={item.key}>
                <a href={href(item.path)} className={`${LINK} japanese-text text-[15px] text-white`}>
                  {item.name}
                </a>
              </li>
            ))}
          </ul>
          {groups.map((group) => (
            <div key={group.key}>
              <p>
                <a href={href(group.path)} className={`${LINK} japanese-text text-[15px] text-white`}>
                  {group.name}
                </a>
              </p>
              <ul className="border-l border-white/25 pl-3">
                {group.children.map((page) => (
                  <li key={page.path}>
                    <a href={page.path} className={`${LINK} text-white/85`}>
                      {page.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col gap-x-8 gap-y-1 px-6 py-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <a href={SECURITY_POLICY.path} className={`${LINK} text-white/85`}>{SECURITY_POLICY.name}</a>
          <p className="text-white/70">© {new Date().getFullYear()} {COMPANY.legalNameEn}</p>
        </div>
      </div>
    </footer>
  )
}
