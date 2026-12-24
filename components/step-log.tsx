import AutoPhrases from "@/components/auto-phrases"
import Phrases from "@/components/phrases"

export type Step = { day: string; head: string; text: string; href?: string }
// id を渡すと、そのまとまりへ # で移れる。over は、大きな見出し（月など）の上に小さく添える言葉（年など）。
export type StepGroup = { label: string; title: string; steps: Step[]; bar?: { text: string; percent: number }; id?: string; over?: string }

// 同じ日（月）の出来事を 1 つにまとめる。日付の見出しは 1 回だけ出す。
function byDay(steps: Step[]) {
  const days: { day: string; steps: Step[] }[] = []
  for (const step of steps) {
    const last = days[days.length - 1]
    if (last?.day === step.day) last.steps.push(step)
    else days.push({ day: step.day, steps: [step] })
  }
  return days
}

// 細かい出来事を、月や年のまとまりごとに、上から下へ 1 列で並べる（サイ坊の刻みと、AIで試したことで使う）。
// 本文の幅が狭いページでは narrow にして、説明を見出しの下に置く。
// 上に帯（components/section-strip.tsx）が残るページでは underStrip にして、左に残る見出しを、帯の下まで下げる。
export default function StepLog({ groups, narrow = false, underStrip = false }: { groups: StepGroup[]; narrow?: boolean; underStrip?: boolean }) {
  return (
    <ol role="list">
      {groups.map((g, i) => (
        <li key={g.label} id={g.id} className={`border-b border-blue-500/25 py-8 md:grid md:grid-cols-[13rem_1fr] md:gap-10 ${i === 0 ? "pt-0" : ""} ${g.id ? "scroll-mt-28" : ""}`}>
          <div className={`md:sticky md:self-start ${underStrip ? "md:top-40 lg:top-44" : "md:top-28"}`}>
            <h3 className="flex flex-wrap items-baseline gap-x-3 text-blue-600 md:block">
              {g.over ? <span className="w-full pb-1 japanese-text text-[14px] leading-none text-blue-700 md:block md:pb-2">{g.over}</span> : null}
              <span className="text-[32px] md:text-[40px] font-extrabold leading-none">{g.label}</span>
              <span className="japanese-text text-[16px] md:mt-3 md:block md:text-[17px] leading-[1.6] [word-break:auto-phrase] [text-wrap:balance]"><Phrases text={g.title} /></span>
            </h3>
            {g.bar ? (
              <>
                <p className="mt-3 font-japanese font-normal text-[13px] leading-[1.6] text-slate-700 [word-break:auto-phrase]"><AutoPhrases text={g.bar.text} max={8} /></p>
                <div aria-hidden="true" className="mt-1.5 h-2 w-full max-w-[13rem] rounded-full bg-blue-100">
                  <div className="h-2 rounded-full bg-blue-500" style={{ width: `${g.bar.percent}%` }} />
                </div>
              </>
            ) : null}
          </div>
          {/* スマホでは、右の欄が、中の言葉の長さで広がらないようにする（minmax(0,1fr)）。
              Chrome の仲間では、幅 326px に満たない画面で、途中で折れない長い言葉（14 字）があると、欄ごと画面の外へはみ出して、文の右の端が切れるため。 */}
          <ol role="list" className="mt-6 space-y-7 md:mt-0">
            {byDay(g.steps).map(({ day, steps }) => (
              <li key={day} className="grid grid-cols-[3rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[4rem_1fr]">
                <p className="japanese-text text-[16px] md:text-[18px] leading-[1.6] text-blue-600">{day}</p>
                <ul role="list" className="space-y-4 border-l-2 border-blue-200 pl-4 md:space-y-3 md:pl-6">
                  {steps.map((step) => (
                    <li key={step.head} className={narrow ? "" : "lg:grid lg:grid-cols-[17rem_1fr] lg:gap-x-6"}>
                      <h4 className="japanese-text text-[16px] leading-[1.6] text-slate-800 [word-break:auto-phrase] [text-wrap:balance]">
                        {/* 題の欄は、いちばん狭い時（画面の幅 375px）で 15 字半ほど（広い画面では 17 字）。 */}
                        {step.href ? <a href={step.href} className="text-blue-600 underline underline-offset-4 hover:text-blue-700"><Phrases text={step.head} fallback max={15.5} /></a> : <Phrases text={step.head} fallback max={15.5} />}
                      </h4>
                      <p className={`mt-1 max-w-[40em] font-japanese font-normal text-[14px] md:text-[15px] leading-[1.75] text-slate-800 ${narrow ? "" : "lg:mt-0"}`}>{step.text}</p>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  )
}
