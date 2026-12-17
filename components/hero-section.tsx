"use client"

import dynamic from 'next/dynamic'

const ModelViewer = dynamic(() => import('./model-viewer'), {
  ssr: false,
  // 読み込み中は何も描かない（灰色の枠を出すと、拡大された枠が標語に重なる）。3D が出るまで、この場所は背景のまま。
  loading: () => <div className="w-full h-full" aria-hidden="true" />
})

// 会社を一言で言う文。画面の幅が変わっても言葉の途中で折り返さないように、かたまりごとに分けておく。
const TAGLINE = ["スタジオサイタマは、", "埼玉を拠点に、", "AI×クリエイティブで", "スモールチームの突破口を", "つくる会社です。"]

export default function HeroSection() {
  return (
      <div className="hero-gradient min-h-screen relative overflow-hidden snap-start">
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center min-h-[60vh]">
            {/* Left Content */}
            <div className="space-y-8 w-full pt-0 sm:pt-4 mt-7 lg:mt-0">
              <div className="space-y-4">
                <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="text-blue-500">Discover the HORN you</span><br />
                  <span className="text-blue-600">own,</span><br />
                  <span className="text-blue-500">sharpen it,</span><br />
                  <span className="text-blue-600">sharpen, sharpen it.</span>
                </p>
              </div>
              <div className="space-y-4">
                <div className="text-lg sm:text-xl md:text-3xl text-gray-800 font-medium">
                  We're <span className="text-[#3B82F6]">SAI</span>.<br />
                  And so are you.
                </div>
              </div>
              {/* 最初の画面で、何の会社かと、次に見る所が分かるようにする。3D の表示の範囲が重なるので、前に出して押せるようにする。 */}
              <div className="relative z-10">
                <p className="text-lg md:text-2xl text-blue-700 leading-[1.8] japanese-text">
                  {TAGLINE.map((phrase) => (
                    <span key={phrase} className="inline-block">{phrase}</span>
                  ))}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="/projects/" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 bg-blue-600 px-6 text-base text-white shadow-lg transition-colors duration-300 hover:border-blue-700 hover:bg-blue-700 japanese-text">
                    取り組み・実績を見る
                  </a>
                  <a href="#contact" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 bg-white/80 px-6 text-base text-blue-700 transition-colors duration-300 hover:bg-blue-50 japanese-text">
                    相談する
                  </a>
                </div>
              </div>
            </div>
            {/* 3D Model - PC時は右カラムに表示 */}
            <div className="hidden lg:flex justify-center items-center w-full mt-56">
              <div className="relative flex justify-center items-center w-[350px] h-[450px]">
                <div className="absolute inset-0 scale-[2.625] origin-center pointer-events-none">
                  <div className="w-full h-full flex justify-center items-center pointer-events-auto">
                    <ModelViewer />
                  </div>
                </div>
              </div>
            </div>
            {/* 3Dモデル - モバイル時はテキスト下に表示し、幅を調整 */}
            <div className="flex justify-center items-center lg:hidden w-full">
              <div className="w-full max-w-xs sm:max-w-sm h-[300px] mt-7" style={{ transform: 'scale(1.7)' }}>
                <ModelViewer />
              </div>
            </div>
          </div>

          {/* STUDIO SAITAMA左揃え・大きく・さらに下に配置。社名をページの見出し（h1）にする */}
          <div className="mt-56 mb-8 flex flex-col items-start justify-center px-0">
            {/* 見た目は英字の大きな社名のまま。読み上げと検索には、カタカナの社名を同じ見出しの中で渡す（画面には出さない）。 */}
            <h1>
              <span aria-hidden="true" className="font-extrabold text-[#3B82F6] text-left leading-[0.9] tracking-[-0.02em] font-inter block" style={{fontSize: 'clamp(80px,18vw,236px)'}}>STUDIO</span>{" "}
              <span aria-hidden="true" className="font-extrabold text-[#3B82F6] text-left leading-[0.9] tracking-[-0.02em] font-inter block" style={{fontSize: 'clamp(80px,18vw,236px)'}}>SAITAMA</span>{" "}
              <span className="sr-only">スタジオサイタマ（Studio Saitama）</span>
            </h1>
          </div>
        </div>
      </div>
  )
}
