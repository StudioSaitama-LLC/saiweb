"use client"

import { useEffect, useRef, useState } from "react"
import { flushSync, preinitModule, preload } from "react-dom"

// トップで回っているサイ（瀬戸優「水月〜シロサイ〜」のスキャン）。
// 先に、文字と静止画（3D の最初のコマと同じ絵）を出す。3D に要る 3 つ（映す部品・データ・圧縮をほどく部品）は、
// 文字と静止画が出そろってから同時に取りに行き、用意ができたら、静止画と同じ位置で 3D に替わる。
const DIR = "/3d"
const VIEWER = `${DIR}/model-viewer-3.4.0.min.js`
const DECODER = `${DIR}/meshopt_decoder.js`

// 画面に映る大きさに合わせて、データを分ける（形は同じで、表面の絵の細かさだけが違う）。
const MODEL = { pc: `${DIR}/suigetsu-rhino.glb`, sp: `${DIR}/suigetsu-rhino-sp.glb` }

// 新しい画像形式（AVIF）を読めない古い端末や、読み込みに失敗したときに使う、これまでの 3D。
// 圧縮をほどく部品だけが届かないときは、これも読めないので、静止画のままになる。
const FALLBACK = "/suigetsu-rhino.glb"

const ALT = "水月の3Dモデル"

// 正面を見せておく時間（ミリ秒）。部品の標準と同じ 3 秒。
const HOLD = 3000

type Viewer = HTMLElement & { cameraTarget: string; inputSensitivity: number; modelIsVisible: boolean; zoom: (steps: number) => void }

// PC では、もとの枠（350×450）を 2.625 倍に広げて見せている（hero-section.tsx）。
// 目印の大きさと、触ったときの動きが、広げたせいで変わらないようにする。
const PC_SCALE = 2.625
function tuneForPC(viewer: Viewer) {
  const marks = document.createElement("style")
  marks.textContent = `
    #prompt slot { display: block; transform: scale(${PC_SCALE}) } /* 「つかんで回せます」の手の絵 */
    #default-pan-target { transform: scale(${PC_SCALE}); transform-origin: 0 0 } /* 平行に動かすときの白い丸 */
    .userInput { outline-width: ${PC_SCALE}px; outline-offset: -${PC_SCALE}px } /* キーで選んだときの枠線 */
  `
  viewer.shadowRoot?.append(marks)

  // つかむ・2 本の指で広げる・Shift＋矢印は「動かした幅 ÷ 枠の高さ」で効くので、枠を広げた分を掛けて戻す。ホイールと矢印は枠によらない。
  const feel = (event: Event) => {
    const fixed = event.type === "wheel" || (event.type === "keydown" && !(event as KeyboardEvent).shiftKey)
    viewer.inputSensitivity = fixed ? 1 : PC_SCALE
  }
  for (const type of ["pointerdown", "pointermove", "wheel", "keydown"]) viewer.addEventListener(type, feel, true)

  // 軽く押したら、ずらした位置と大きさを元に戻す。部品に任せると、押した所が中心に移ってサイがずれるので、任せない（disable-tap）。
  let down: PointerEvent | undefined
  viewer.addEventListener("pointerdown", (event) => { down = event.isPrimary ? event : undefined }) // 2 本目の指が触れたら、押したことにしない
  viewer.addEventListener("pointerup", (event) => {
    if (!down || !viewer.modelIsVisible) return // 静止画のあいだに押しても、何もしない
    const moved = Math.max(Math.abs(event.clientX - down.clientX), Math.abs(event.clientY - down.clientY))
    if (moved > 2 || event.timeStamp - down.timeStamp > 300) return
    const target = viewer.cameraTarget
    viewer.cameraTarget = ""
    viewer.cameraTarget = target
    viewer.zoom(-25) // いちばん引いた大きさまで
  })
}

export default function ModelViewer({ size }: { size: "pc" | "sp" }) {
  const pc = size === "pc"
  const ref = useRef<Viewer>(null)
  const [src, setSrc] = useState<string>()
  // 端末で「動きを減らす」を選んでいる人には、自動で回さない。
  const [spin, setSpin] = useState(false)
  // 3D に替わってから回り始めるまでの時間。替わるまでは決めず、回さない。
  const [wait, setWait] = useState<number>()
  // スマホの幅で見ている人が、最後に触った道具がマウスか（幅の狭いウィンドウで見ている PC など）。
  const [mouse, setMouse] = useState(false)

  useEffect(() => {
    const viewer = ref.current
    if (!viewer) return
    // 描画が一度途切れただけ（webglcontextlost）なら、部品が自分で元に戻すので、何もしない。
    const onError = (event: Event) => {
      if ((event as CustomEvent<{ type: string }>).detail?.type === "loadfailure") setSrc(FALLBACK)
    }
    viewer.addEventListener("error", onError)

    // 回り始めるのは、サイ（静止画）が見えてから 3 秒後。3D に替わるのがそれより遅ければ、替わってすぐ。
    // 部品に任せると「部品が届いてから 3 秒後」になり、遅い回線でいつまでも止まって見える。
    let shown = performance.now()
    const onReveal = () => setWait(Math.max(300, shown + HOLD - performance.now()))
    const onCamera = (event: Event) => {
      // つかんで回した後は、いつもどおり、手を離して 3 秒後にまた回り始める。
      if ((event as CustomEvent<{ source: string }>).detail.source === "user-interaction") setWait(HOLD)
    }
    viewer.addEventListener("poster-dismissed", onReveal)
    viewer.addEventListener("camera-change", onCamera)

    let left = false
    const load = async () => {
      const poster = viewer.querySelector("img")?.decode().catch(() => {}).then(() => { shown = performance.now() })
      // 文字と静止画が、実際に画面に描かれるまで待つ（ブラウザが「描いた」という記録を出すまで。長くても 0.3 秒）。
      const painted = () => new Promise<unknown>((resolve) => requestAnimationFrame(() => {
        setTimeout(resolve, 300)
        new PerformanceObserver(resolve).observe({ type: "paint", buffered: true })
      }))
      const limit = new Promise((resolve) => setTimeout(resolve, 10000)) // 通信が途中で止まっても、10 秒で先へ進む
      await Promise.race([Promise.all([document.fonts.ready, poster]).then(painted), limit])
      if (left) return
      window.ModelViewerElement ??= { meshoptDecoderLocation: DECODER }
      preinitModule(VIEWER, { as: "script" })
      // いま見えていないなら（幅の違う側・ページの途中から開いたとき）、データは、見えたときに映す部品が取りに行く。
      const { width, top, bottom } = viewer.getBoundingClientRect()
      if (width === 0 || bottom < 0 || top > window.innerHeight) return setSrc(MODEL[size])

      preload(DECODER, { as: "script" })
      // データは自分で 1 度だけ取って渡す（先読みの指定だと、Safari が同じデータを 2 度取りに行く）。
      const data = await fetch(MODEL[size])
      if (!data.ok) throw new Error(String(data.status))
      setSrc(URL.createObjectURL(await data.blob()))
    }
    load().catch(() => setSrc(FALLBACK))

    if (pc) customElements.whenDefined("model-viewer").then(() => tuneForPC(viewer))

    // スマホの幅の側は、最後に触った道具がマウスのときだけ、つかめるようにする。
    // その場で反映する（部品に届く前に切り替える）ので、カーソルを動かさずにいきなり押しても、最初からつかめる。
    // マウスでつかんでいる最中は、切り替えない（途中で止めると、部品が「押したまま」と覚えてしまい、次からつかめなくなる）。
    let held = false
    const onPointer = (event: PointerEvent) => {
      const byMouse = event.pointerType === "mouse"
      const ended = event.type === "pointerup" || event.type === "pointercancel"
      if (byMouse) {
        if (event.type === "pointerdown") held = true
        else if (ended || event.buttons === 0) held = false
      }
      if (ended || (held && !byMouse)) return
      flushSync(() => setMouse(byMouse))
    }
    // 右クリックのメニューが出ると、離した合図が届かないことがある。部品も、このとき「押したまま」の覚えを捨てる。
    const onMenu = () => { held = false }
    // スマホの幅の側は、大きさを変えられない。部品は PageUp・PageDown でも大きさを変えるので、渡さずに、ページを送るのに使わせる。
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "PageUp" || event.key === "PageDown") event.stopPropagation()
    }
    const POINTER = ["pointerenter", "pointerdown", "pointerup", "pointercancel"] as const
    if (!pc) {
      for (const type of POINTER) viewer.addEventListener(type, onPointer, true)
      viewer.addEventListener("keydown", onKey, true)
      viewer.addEventListener("contextmenu", onMenu, true)
    }

    return () => {
      left = true
      for (const type of POINTER) viewer.removeEventListener(type, onPointer, true)
      viewer.removeEventListener("keydown", onKey, true)
      viewer.removeEventListener("contextmenu", onMenu, true)
      viewer.removeEventListener("error", onError)
      viewer.removeEventListener("poster-dismissed", onReveal)
      viewer.removeEventListener("camera-change", onCamera)
    }
  }, [size, pc])

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setSpin(!query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  return (
    <model-viewer
      ref={ref}
      src={src}
      alt={ALT}
      auto-rotate={(spin && wait !== undefined) || undefined}
      auto-rotate-delay={wait}
      shadow-intensity="1"
      rotation-per-second="40deg"
      reveal="auto"
      loading="lazy"
      // PC の幅では、つかんで回せる。スマホの幅では、マウスのときだけ。指では、ページを送れるように触れなくする。
      camera-controls={pc || mouse || undefined}
      // マウスで触った直後に指でなぞっても、ページを送れるようにしておく（画面に触れる PC）。
      // 部品は、拡大を止めてあるときにこの指定を受けると、指での移動と拡大をブラウザに任せる（manipulation）。指定が無いと、指を全部自分で受ける。
      touch-action={pc ? undefined : "pan-y"}
      disable-pan={!pc || undefined}
      disable-zoom={!pc || undefined}
      disable-tap
      style={{ display: "block", position: "relative", width: "100%", height: "100%" }}
    >
      <picture slot="poster">
        <source
          type="image/avif"
          srcSet={`${DIR}/suigetsu-rhino-1200.avif 1200w, ${DIR}/suigetsu-rhino-1836.avif 1836w`}
          sizes="(min-width: 1024px) 918px, 397px"
        />
        <img
          src={`${DIR}/suigetsu-rhino-1200.webp`}
          alt={ALT}
          width={918}
          height={1182}
          fetchPriority="high"
          // 3D に替わる前につかんでも、画像が指先に付いてこないように、触れなくしておく。
          style={{ position: "absolute", top: 0, left: "50%", height: "100%", width: "auto", maxWidth: "none", transform: "translateX(-50%)", pointerEvents: "none" }}
        />
      </picture>
      {/* 部品が標準で出す、読み込み中の灰色の線を消す（静止画が出ているので要らない）。 */}
      <span slot="progress-bar" />
    </model-viewer>
  )
}
