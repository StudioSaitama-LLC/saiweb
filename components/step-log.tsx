export type Step = { day: string; head: string; text: string; href?: string }
export type StepGroup = { label: string; title: string; steps: Step[]; bar?: { text: string; percent: number } }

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
export default function StepLog({ groups, narrow = false }: { groups: StepGroup[]; narrow?: boolean }) {
  return (
    <ol role="list">
      {groups.map((g, i) => (
        <li key={g.label} className={`border-b border-blue-500/25 py-8 md:grid md:grid-cols-[13rem_1fr] md:gap-10 ${i === 0 ? "pt-0" : ""}`}>
          <div className="md:sticky md:top-28 md:self-start">
            <h3 className="flex items-baseline gap-3 text-blue-600 md:block">
              <span className="text-[32px] md:text-[40px] font-extrabold leading-none">{g.label}</span>
              <span className="japanese-text text-[16px] md:mt-3 md:block md:text-[17px] leading-[1.6] [word-break:auto-phrase]">{g.title}</span>
            </h3>
            {g.bar ? (
              <>
                <p className="mt-3 font-japanese font-normal text-[13px] leading-[1.6] text-slate-700">{g.bar.text}</p>
                <div aria-hidden="true" className="mt-1.5 h-2 w-full max-w-[13rem] rounded-full bg-blue-100">
                  <div className="h-2 rounded-full bg-blue-500" style={{ width: `${g.bar.percent}%` }} />
                </div>
              </>
            ) : null}
          </div>
          <ol role="list" className="mt-6 space-y-7 md:mt-0">
            {byDay(g.steps).map(({ day, steps }) => (
              <li key={day} className="grid grid-cols-[3rem_1fr] gap-x-3 md:grid-cols-[4rem_1fr]">
                <p className="japanese-text text-[16px] md:text-[18px] leading-[1.6] text-blue-600">{day}</p>
                <ul role="list" className="space-y-4 border-l-2 border-blue-200 pl-4 md:space-y-3 md:pl-6">
                  {steps.map((step) => (
                    <li key={step.head} className={narrow ? "" : "lg:grid lg:grid-cols-[17rem_1fr] lg:gap-x-6"}>
                      <h4 className="japanese-text text-[16px] leading-[1.6] text-slate-800 [word-break:auto-phrase]">
                        {step.href ? <a href={step.href} className="text-blue-600 underline underline-offset-4 hover:text-blue-700">{step.head}</a> : step.head}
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
