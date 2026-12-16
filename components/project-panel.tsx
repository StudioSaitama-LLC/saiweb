// 写真を使わない取り組み（国の事業など）で、写真の代わりに置く名前の札。ロゴや先方の制作物は使わず、文字だけで示す。
// 同じ名前が見出しにあるので、読み上げには出さない。
export default function ProjectPanel({ panel, large = false }: { panel: { over: string; name: string }; large?: boolean }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-end bg-gradient-to-br from-blue-500 to-blue-700 text-white p-6 md:p-8">
      <span className={`japanese-text ${large ? "text-[15px] md:text-[20px]" : "text-[14px]"} opacity-90`}>{panel.over}</span>
      <span className={`japanese-text font-bold leading-[1.3] mt-2 ${large ? "text-[30px] sm:text-[44px] md:text-[64px]" : "text-[28px] sm:text-[32px]"}`}>{panel.name}</span>
    </div>
  )
}
