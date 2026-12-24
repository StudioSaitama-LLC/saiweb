import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import localFont from "next/font/local"
import Script from "next/script"
import "./globals.css"
import { COMPANY, GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site"
import { HOME_TITLE, OG_IMAGE, SITE_DESCRIPTION } from "@/lib/seo"

// 書体は先に読ませ、届くまでのごく短い間（約 0.1 秒）は文字を出さずに待つ（display: "fallback"）。
// 既定の "swap" だと、ページを移るたびに端末の書体が一瞬見えてから替わる。
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "fallback",
})

// 和文（Zen Kaku Gothic New）は、このサイトで使う文字だけを太さごとに 1 本にまとめた物を使う。
// 作るのは scripts/build-fonts.mjs（`pnpm build` と `pnpm dev` が先に動かす）。元の書体と許諾は assets/fonts/。
const zenKakuGothicNew = localFont({
  src: [
    { path: "./fonts/zen-kaku-gothic-new-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/zen-kaku-gothic-new-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-zen-kaku-gothic-new",
  display: "fallback",
  adjustFontFallback: false,
})

// 全ページ共通の既定。題名・説明・canonical・構造化データは各ページで渡す。
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s｜${COMPANY.name}（${COMPANY.nameEn}）`,
  },
  description: SITE_DESCRIPTION,
  applicationName: COMPANY.name,
  // 電話番号は載せていない。iPhone の Safari が法人番号（13 桁）などを電話番号と見なしてリンクにしないようにする。
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  openGraph: {
    siteName: COMPANY.name,
    type: "website",
    locale: "ja_JP",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE.url],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body
        className={`${inter.variable} ${zenKakuGothicNew.variable} font-sans`}
      >
        {/* キーボードで読む人が、メニューを飛ばして本文へ進むためのリンク。Tab で選んだ時だけ見える。どのページも <main id="main">。 */}
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-blue-600 focus:px-6 focus:py-3 focus:text-white focus:shadow-lg japanese-text">
          本文へ進む
        </a>
        {children}
        {/* Google アナリティクス。ページが動き出したらすぐ設定を積み、タグ本体は async で 1 回だけ足す。
            外部の Script を直接置くと先読み（preload）が付いて最初の表示と取り合うので、ここで足している。
            読み込みの終わりまで待つと、すぐ離れた人や遅い回線の人が数から漏れる。 */}
        <Script id="ga4" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');
(function(){
  if (document.getElementById('ga4-lib')) return;
  var s = document.createElement('script');
  s.id = 'ga4-lib';
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}';
  document.head.appendChild(s);
})();`}
        </Script>
      </body>
    </html>
  )
}
