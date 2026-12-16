// 下のページの終わりに置く、お問い合わせへの入口。
export default function ContactCta({ note }: { note?: string }) {
  return (
    <section aria-label="お問い合わせ" className="max-w-7xl mx-auto px-6 mt-24 mb-24 text-center">
      <p className="japanese-text text-[20px] md:text-[26px] leading-[1.8] text-blue-600">まだ言葉になっていない段階から、ご相談を受け付けています。</p>
      {note ? <p className="mt-4 font-japanese font-normal text-[15px] leading-[1.75] text-slate-600">{note}</p> : null}
      <div className="mt-10 flex flex-col items-center gap-5">
        <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg transition-all duration-300 japanese-text">
          お問い合わせ
        </a>
        <a href="/aix/" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
          AI協業（AIX）について詳しく見る
        </a>
      </div>
    </section>
  )
}
