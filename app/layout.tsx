import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Zen_Kaku_Gothic_New } from "next/font/google"
import Script from "next/script"
import "./globals.css"
import { COMPANY, GA_MEASUREMENT_ID, SITE_URL } from "@/lib/site"
import { HOME_TITLE, OG_IMAGE, SITE_DESCRIPTION } from "@/lib/seo"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

// 和文フォントは分割ファイルが多い（先読みすると 240 本・約 3MB）。先読みせず、使う文字の分だけ読ませる。
const zenKakuGothicNew = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-zen-kaku-gothic-new",
  preload: false,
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
