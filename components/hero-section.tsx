import ModelViewer from "./model-viewer"

// 会社を一言で言う文。大きい 1 文で考え方を、続く 1 文で何の会社かを言う。
// 画面の幅が変わっても言葉の途中で折り返さないように、かたまりごとに分けておく（文が増えたら、1 文ずつ行を改める）。
const TAGLINE_LEAD = ["これまでの「仕事」は、", "もうAIに任せればいい。"]
const TAGLINE_BODY = [
  ["スタジオサイタマは、", "気のいい仲間と", "喋るところから、", "仕事をつくる会社です。"],
]

export default function HeroSection() {
  return (
      // はみ出しは overflow-clip で隠す（hidden だと、見えないまま横に送れてしまい、キーボードで 3D へ進んだ時に文字がずれるおそれがある）。
      // clip を知らない古いブラウザー（Safari 16 より前）では、先に置いた hidden が効く（何も隠さないと、3D の箱の分だけページが横に動く）。
      <div className="hero-gradient min-h-screen relative overflow-hidden overflow-clip snap-start">
        <div className="max-w-7xl mx-auto px-6 pt-24 pb-16">
          <div className="flex flex-col lg:flex-row gap-12 items-center min-h-[60vh]">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8 w-full pt-0 sm:pt-4 mt-4 sm:mt-7 lg:mt-0">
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
              {/* 最初の画面で、何の会社かと、次に見る所が分かるようにする。3D の表示の範囲が重なるので、前に出して押せるようにする。
                  スマホでは、文とボタンを詰めて、すぐ下の 3D が最初の画面に入るようにする（幅 360 でもボタンが 1 行に収まる大きさ）。 */}
              <div className="relative z-10">
                <p className="text-blue-700 japanese-text">
                  <span className="block text-[21px] md:text-[26px] leading-[1.45] md:leading-[1.4]">
                    {TAGLINE_LEAD.map((phrase) => (
                      <span key={phrase} className="inline-block">{phrase}</span>
                    ))}
                  </span>
                  <span className="mt-2 block text-[length:clamp(15px,4.4vw,17px)] md:text-xl leading-[1.7] md:leading-[1.6]">
                    {TAGLINE_BODY.map((sentence) => (
                      <span key={sentence[0]} className="block">
                        {sentence.map((phrase) => (
                          <span key={phrase} className="inline-block">{phrase}</span>
                        ))}
                      </span>
                    ))}
                  </span>
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href="/projects/" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 bg-blue-600 px-5 sm:px-6 text-[15px] sm:text-base text-white shadow-lg transition-colors duration-300 hover:border-blue-700 hover:bg-blue-700 japanese-text">
                    取り組み・実績を見る
                  </a>
                  <a href="#contact" className="inline-flex min-h-[48px] items-center rounded-full border-2 border-blue-600 bg-white/80 px-5 sm:px-6 text-[15px] sm:text-base text-blue-700 transition-colors duration-300 hover:bg-blue-50 japanese-text">
                    相談する
                  </a>
                </div>
              </div>
            </div>
            {/* 3D Model - PC時は右カラムに表示 */}
            <div className="hidden lg:flex justify-center items-center w-full mt-56">
              <div className="relative flex justify-center items-center w-[350px] h-[450px]">
                {/* 枠の約 2.6 倍の大きさで見せる。scale() で引き伸ばすと粗くなるので、実寸を広げて、まん中に置く。 */}
                <div className="absolute -left-[284px] -top-[366px] w-[918px] h-[1182px]">
                  <ModelViewer size="pc" />
                </div>
              </div>
            </div>
            {/* 3Dモデル - モバイル時はテキスト下に表示し、幅を調整 */}
            <div className="flex justify-center items-center lg:hidden w-full">
              <div className="relative w-full max-w-xs sm:max-w-sm h-[300px] mt-2 sm:mt-7">
                {/* 枠の 1.7 倍の大きさで見せる（引き伸ばさず、実寸を広げて置く）。 */}
                <div className="absolute -inset-[35%]">
                  <ModelViewer size="sp" />
                </div>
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
