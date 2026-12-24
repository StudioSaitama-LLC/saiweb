// ツカノマノスゴイサウナの図。文字は、どの幅でも読めるように図の外（HTML）に置く。

const INK = "#0b1740"

const PALM = (x: number, y: number, s = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-13 0h26l-4 34h-18z" fill="#f1f5f9" />
    <path d="M-5 0q5-40 2-82h7q4 42 1 82z" fill="#8a5a3c" />
    {[-74, -42, -8, 28, 62, 100, 134].map((r, i) => (
      <path key={r} d="M0 0q26-20 58-2q-30-6-58 8z" fill={i % 2 ? "#2f9e6f" : "#3dbb85"} transform={`translate(0 -82) rotate(${r - 90})`} />
    ))}
  </g>
)

const BADGE = (n: number, x: number, y: number) => (
  <g>
    <circle cx={x} cy={y} r="25" fill="#fff" />
    <circle cx={x} cy={y} r="21" fill="#2563eb" />
    <text x={x} y={y + 10} textAnchor="middle" fontSize="28" fontWeight="800" fill="#fff">{n}</text>
  </g>
)

const STEPS = [
  { head: "テントサウナ", text: "薪ストーブで温めたテントに、白樺の香り。熱した石に、埼玉でくんだ水をかけて蒸気を出します。" },
  { head: "水風呂", text: "屋上に組み立てたプールに、そのまま入ります。" },
  { head: "外気浴", text: "ヤシの木と電球の下で、渋谷の夜景を見ながら休みます。" },
  { head: "ごはん", text: "体が落ち着いたら、ビルの1階の飲食店で、食事をして帰ります。" },
]

export function SaunaRooftop() {
  const windows = [[42, 178, 46, 190], [104, 120, 60, 248], [180, 160, 44, 208], [236, 96, 70, 272], [320, 146, 50, 222], [560, 130, 54, 238], [628, 80, 74, 288], [716, 150, 48, 218], [778, 108, 66, 260]]
  return (
    <figure className="mt-10 max-w-4xl">
      <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800">屋上の一巡。1枠は1時間、4名まで</figcaption>
      <svg viewBox="0 0 900 560" role="img" aria-label="ビルの断面の絵。屋上に、煙突のあるテントサウナ、青いプールの水風呂、ヤシの木と電球のある外気浴の場所が並び、1階に食事の場所がある。" className="mt-4 h-auto w-full rounded-3xl">
        <rect width="900" height="560" fill={INK} />
        <circle cx="806" cy="62" r="26" fill="#ffd166" />
        {[[70, 60], [150, 36], [300, 52], [430, 30], [520, 74], [690, 34], [380, 92], [590, 40]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.4" fill="#c7d9ff" />)}
        {windows.map(([x, y, w, h], i) => (
          <g key={x}>
            <rect x={x} y={y} width={w} height={h} fill={i % 2 ? "#1b2f6e" : "#16275f"} />
            {Array.from({ length: Math.floor(h / 30) }, (_, r) => [0, 1].map((c) => ((r * 3 + c + i) % 4 ? null : <rect key={`${r}${c}`} x={x + w * (0.22 + c * 0.36)} y={y + 14 + r * 30} width={w * 0.18} height="11" fill="#ffd166" opacity=".75" />)))}
          </g>
        ))}
        <rect x="30" y="368" width="840" height="192" fill="#33437e" />
        <rect x="30" y="360" width="840" height="14" fill="#5267b0" />
        {[0, 1, 2, 3, 4].map((r) => (r > 2 ? null : Array.from({ length: 12 }, (_, c) => <rect key={`${r}${c}`} x={62 + c * 66} y={392 + r * 26} width="38" height="13" fill="#22306a" />)))}
        <rect x="30" y="474" width="840" height="86" fill="#27376f" />
        <rect x="300" y="488" width="430" height="72" fill="#ffd166" />
        <rect x="300" y="488" width="430" height="72" fill="#ff8a4c" opacity=".22" />
        {[356, 452, 548, 644].map((x) => (
          <g key={x}><path d={`M${x} 488v12`} stroke={INK} strokeWidth="3" /><path d={`M${x - 14} 510a14 12 0 0 1 28 0z`} fill="#2563eb" /><rect x={x - 26} y="534" width="52" height="6" rx="2" fill="#7a4a2c" /><path d={`M${x} 540v20`} stroke="#7a4a2c" strokeWidth="5" /></g>
        ))}
        <path d="M134 206c-16-22 14-34 0-58s12-30 2-46" fill="none" stroke="#e0eaff" strokeWidth="9" strokeLinecap="round" opacity=".55" />
        <path d="M130 212h10v62h-10z" fill="#9fb0d8" />
        <path d="M92 362l14-96 84-34 84 34 14 96z" fill="#2c5a46" />
        <path d="M190 232l84 34 14 96h-98z" fill="#234a39" />
        <path d="M166 362l24-76 24 76z" fill="#ff8a4c" />
        <path d="M178 362l12-44 12 44z" fill="#ffd166" />
        {PALM(318, 326, 1)}
        <path d="M358 300h176v62h-176z" fill="#2563eb" />
        <path d="M358 300q22-12 44 0t44 0t44 0t44 0v18h-176z" fill="#81a4ff" />
        <path d="M352 296v66M540 296v66" stroke="#e0eaff" strokeWidth="7" strokeLinecap="round" />
        <circle cx="424" cy="294" r="17" fill="#f7b58f" /><path d="M402 290a22 24 0 0 1 44 0z" fill="#94a3b8" /><path d="M404 276l-5-15 13 6zM444 276l5-15-13 6z" fill="#cbd5e1" /><path d="M418 282q-2-26-18-34q34 2 32 34z" fill="#f1f5f9" /><path d="M358 304q22-10 44 0t44 0t44 0t44 0v14h-176z" fill="#81a4ff" />
        {PALM(576, 326, 1.08)}
        <path d="M600 362l76-146 92 146z" fill="#c99862" /><path d="M676 216l92 146h-62z" fill="#a97a49" /><path d="M646 362l30-84 26 84z" fill="#7a4a2c" />
        <path d="M576 236q60 34 100-20q62 70 160 34" fill="none" stroke="#f1f5f9" strokeWidth="2" />
        {[[598, 246], [626, 249], [652, 240], [702, 240], [734, 256], [768, 262], [804, 258]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="7" fill="#ffd166" />)}
        <path d="M776 320q36 34 74 0" fill="none" stroke="#e4572e" strokeWidth="9" strokeLinecap="round" /><path d="M774 362v-50M852 362v-50" stroke="#f1f5f9" strokeWidth="5" strokeLinecap="round" />
        {[[240, 354], [258, 354], [276, 354], [249, 340], [267, 340]].map(([x, y]) => <g key={`${x}${y}`}><circle cx={x} cy={y} r="8.5" fill="#8a5a3c" /><circle cx={x} cy={y} r="4.5" fill="#c99862" /></g>)}
        {BADGE(1, 232, 206)}
        {BADGE(2, 492, 252)}
        {BADGE(3, 812, 210)}
        {BADGE(4, 250, 522)}
      </svg>
      <ol role="list" className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        {STEPS.map((step, i) => (
          <li key={step.head} className="flex gap-3">
            <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[15px] font-extrabold text-white">{i + 1}</span>
            <span>
              <span className="block japanese-text text-[16px] text-blue-600">{step.head}</span>
              <span className="block font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{step.text}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  )
}

// 埼玉県のおおよその形（緯度経度を平面に直し、線を丸めたもの）。
const SAITAMA = "M7.1 135.6L30.5 96.3L71.1 83.7L111.8 75.4L121.9 41.9L138.9 12.6L172.7 20.9L216.8 29.3L257.4 46.1L291.3 37.7L325.2 41.9L342.1 58.6L369.2 87.9L382.7 117.2L392.9 159.1L408.1 192.6L399.7 217.7L376 217.7L348.9 209.3L335.3 217.7L308.2 221.9L291.3 230.3L274.4 221.9L247.3 226.1L223.5 217.7L199.8 201L162.6 180L111.8 188.4L86 190.5L37.3 171.7Z"
const PLACES: { name: string; what: string; x: number; y: number; dx?: number; dy?: number; anchor?: "start" | "end" | "middle" }[] = [
  { name: "深谷", what: "ヤシの木と照明", x: 200.2, y: 47.3 },
  { name: "寄居", what: "水", x: 170.4, y: 80.4, dx: -10, anchor: "end" },
  { name: "東秩父", what: "薪", x: 171, y: 105.5, dx: -10, dy: 8, anchor: "end" },
  { name: "坂戸", what: "薪", x: 241.5, y: 147.8, dx: -10, anchor: "end" },
  { name: "川越", what: "薪", x: 269.6, y: 161.2 },
  { name: "所沢", what: "薪", x: 263.9, y: 206, dx: 10 },
  { name: "三郷", what: "薪", x: 396, y: 198, dx: -9, anchor: "end" },
]

// 狭い幅（図の幅が 340px ほど）でも、画面の上で 14px 以上になる字の大きさ（図の中の単位）。
const NARROW_FONT = 19

export function SaunaMap() {
  return (
    <figure className="mt-10 max-w-4xl">
      <figcaption className="japanese-text text-[17px] md:text-[18px] text-slate-800">埼玉のどこから、何を運んだか</figcaption>
      <svg viewBox="-6 0 440 306" role="img" aria-label="埼玉県の地図。寄居から水、深谷からヤシの木と照明、川越・所沢・坂戸・東秩父・三郷から薪、荒川から石と流木を集め、渋谷の神泉へ運んだ。" className="mt-4 h-auto w-full rounded-3xl bg-white/70">
        <path d={SAITAMA} fill="#c7d9ff" stroke="#c7d9ff" strokeWidth="12" strokeLinejoin="round" />
        <path d="M88.1 134Q110 112 121.9 104.7T169.4 90T199.8 75.4T233.7 79.5T274.4 104.7T291.3 150.7T308.2 180T325.2 205.1T350 222" fill="none" stroke="#3b82f6" strokeWidth="4" strokeLinecap="round" />
        <g fill="none" stroke="#1d4ed8" strokeWidth="1.6" strokeDasharray="2 5" strokeLinecap="round">
          {PLACES.map((p) => <path key={p.name} d={`M${p.x} ${p.y}Q${(p.x + 340) / 2 + (p.x < 300 ? 26 : 8)} ${(p.y + 273) / 2 - 8} 340 268`} />)}
        </g>
        {PLACES.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="5.5" fill="#1d4ed8" stroke="#fff" strokeWidth="2" />
            {/* 広い幅: 地名と、運んだ物 */}
            <text x={p.x + (p.dx ?? 10)} y={p.y + (p.dy ?? 5)} textAnchor={p.anchor ?? "start"} fontSize="14" fontWeight="700" fill="#0f172a" stroke="#eef4ff" strokeWidth="4" paintOrder="stroke" className="hidden font-japanese sm:block">
              {p.name}<tspan fontWeight="400" fontSize="12.5" dx="4">{p.what}</tspan>
            </text>
            {/* 狭い幅: 図が縮んで字が読めなくなるので、地名だけを大きく出す（何を運んだかは、図の下の一覧にある） */}
            <text x={p.x + (p.dx ?? 10)} y={p.y + (p.dy ?? 5) + 1.5} textAnchor={p.anchor ?? "start"} fontSize={NARROW_FONT} fontWeight="700" fill="#0f172a" stroke="#eef4ff" strokeWidth="5" paintOrder="stroke" className="font-japanese sm:hidden">
              {p.name}
            </text>
          </g>
        ))}
        <text x="300" y="112" fontSize="14" fontWeight="700" fill="#1d4ed8" stroke="#eef4ff" strokeWidth="4" paintOrder="stroke" className="hidden font-japanese sm:block">荒川<tspan fontWeight="400" fontSize="12.5" dx="4">石と流木</tspan></text>
        <text x="300" y="113.5" fontSize={NARROW_FONT} fontWeight="700" fill="#1d4ed8" stroke="#eef4ff" strokeWidth="5" paintOrder="stroke" className="font-japanese sm:hidden">荒川</text>
        <circle cx="340" cy="273" r="8" fill="#e4572e" stroke="#fff" strokeWidth="2.5" />
        <text x="327" y="279" textAnchor="end" fontSize="16" fontWeight="700" fill="#0f172a" className="hidden font-japanese sm:block">渋谷・神泉の屋上</text>
        <text x="326" y="281" textAnchor="end" fontSize={NARROW_FONT} fontWeight="700" fill="#0f172a" stroke="#eef4ff" strokeWidth="5" paintOrder="stroke" className="font-japanese sm:hidden">渋谷・神泉の屋上</text>
      </svg>
    </figure>
  )
}
