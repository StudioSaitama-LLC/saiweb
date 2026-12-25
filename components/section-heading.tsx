// トップの節の見出し。大きな英字（飾り）と、読み上げ用の日本語の名前を 1 つの見出しにする。
// label を渡すと、英字の下に、メニューと同じ日本語（お知らせ・メンバー・お問い合わせ など）を小さく 1 行出す
// （メニューの言葉を押して着いた所が、押した所だと分かるようにするため）。読み上げでは見出しの名前と重なるので、label は飛ばす。
// align: 英字の寄せ方（lg より狭い幅でだけ中央に寄せたい時は "center-until-lg"）。
export default function SectionHeading({ id, en, ja, label, align = "left" }: { id: string; en: string; ja: string; label?: string; align?: "left" | "center-until-lg" }) {
  const side = align === "left" ? "text-left" : "text-center lg:text-left"
  return (
    <>
      <h2 id={id}>
        <span aria-hidden="true" className={`hilowave-text block ${side} text-[clamp(40px,16vw,256px)]`}>{en}</span>
        <span className="sr-only">{ja}</span>
      </h2>
      {label ? <p aria-hidden="true" className={`mt-8 japanese-text text-[18px] md:text-[24px] text-blue-700 ${side}`}>{label}</p> : null}
    </>
  )
}
