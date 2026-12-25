"use client"

import { ChevronLeft, ChevronRight, X } from "lucide-react"
import { createContext, useContext, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react"
import AutoPhrases from "@/components/auto-phrases"
import CornerMark from "@/components/corner-mark"

// 大きく見る窓に出す 1 枚ぶん。title は強い 1 行、note はその下の細い 1 行（どちらも無くてよい）。
// width と height は、元の画像の大きさ（px）。width を渡すと、窓の中でそれより大きくは広げない（小さい絵を引き伸ばして、ぼやけさせないため）。
export type DialogImage = { src: string; alt: string; title?: string; note?: string; href?: string; hrefLabel?: string; width?: number; height?: number }

const ICON_BUTTON = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-blue-700 transition-colors hover:bg-blue-100"

// 絵や写真を大きく見る窓。サイトの中で、窓の作り（前後に送る・矢印キー・閉じ方）を 1 つにそろえるための部品。
// images＝同じ並びの絵、index＝いま出している絵（null で閉じている）、opener＝その絵を開いたボタンを返す。
// ×・Esc・外側で閉じて、最後に見ていた絵のボタンへ戻る。tall は、文字のある写真を読めるように、絵の高さを多めに取る。
// widen は、大きな写真のために、窓の横幅を広げてよい並び（ページの上で、横いっぱいに出している写真のある並び）。
export function ImageDialog({ images, index, onIndex, opener, tall = false, widen = false }: {
  images: DialogImage[]
  index: number | null
  onIndex: (next: number | null) => void
  opener: (index: number) => HTMLElement | null
  tall?: boolean
  widen?: boolean
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const current = index !== null ? images[index] : undefined
  const many = images.length > 1

  useEffect(() => {
    const el = dialog.current
    if (!el) return
    // 開いている間に、その絵が並びから無くなった時（「戻る」で絞り込みが変わった時など）は、空の窓を残さずに閉じる。
    if (!current) {
      if (el.open) el.close()
      return
    }
    if (el.open) return
    el.showModal()
    // 開いた直後は、窓そのものに位置を置く（読み上げが題を読み、矢印キーがすぐ効く）。
    el.focus()
  }, [current])

  // 「前」「次」を、マウスや指で押した所。キーボードで押した時（detail が 0）と、矢印キーで送った時は、覚えない
  // （Safari は、キーボードで押した時にも、ボタンの真ん中の座標を入れてくるので、座標では見分けられない）。
  const pressed = useRef<{ x: number; y: number; by: number } | null>(null)
  const step = (by: number, at?: { clientX: number; clientY: number; detail: number }) => {
    if (index === null || !many) return
    pressed.current = at && at.detail > 0 ? { x: at.clientX, y: at.clientY, by } : null
    onIndex((index + by + images.length) % images.length)
  }

  // 説明だけの写真の窓（題やリンクの行が無い窓）は、下の行が低い（説明が 2 行までで 64px）。
  // その窓の中で、元の大きさが分かっている写真は、パソコンとタブレットの幅では、高さの上限を、窓の上限（92svh）からその行を引いた高さまで上げる
  // （たて長の写真が、ページの上の写真より小さくならないように。元の大きさより大きくは広げないので、ぼやけない）。
  const plain = tall && !images.some((image) => image.title || image.href)
  const roomy = plain && Boolean(current?.width)
  // 横幅を広げてよい並び（widen）で、元の横幅が 860px より大きい写真がある時は、窓の横幅も、画面の高さに合わせて広げる
  // （広い画面で、横長の写真が、ページの上の写真より小さくならないように）。
  // 横幅は、写真の高さの上限に、写真の比を掛けた幅（元の横幅より大きくは広げない。860px より狭くもしない）。
  // 画面が低い時（高さがおよそ 850px に満たない時）は、写真の全体を窓に収めるので、ページの上の写真より小さくなることがある。
  // 前後に送れる並びでは、いちばん大きい写真の横幅と、いちばんたてに長い写真の比で決めて、送っても窓の大きさを変えない。
  const shapeOf = (image: DialogImage) => (image.width && image.height ? image.width / image.height : 1.5)
  const widest = plain && widen ? Math.max(0, ...images.map((image) => image.width ?? 0)) : 0
  const shape = (many ? Math.min(...images.map(shapeOf)) : current ? shapeOf(current) : 1.5).toFixed(3)
  const wide = widest > 860 ? { width: `min(94vw, max(860px, min(calc((92svh - 64px) * ${shape}), ${widest}px)))` } : undefined
  const stage = Boolean(wide) && many

  return (
    <dialog
      ref={dialog}
      tabIndex={-1}
      aria-label={current ? current.title ?? current.alt : undefined}
      className="doodle-dialog focus:outline-none"
      style={wide}
      onClose={() => {
        // Safari は、閉じても元のボタンに戻らないことがあるので、最後に見ていた絵へ戻す。
        if (index !== null) opener(index)?.focus()
        pressed.current = null
        onIndex(null)
      }}
      onClick={(e) => {
        // 「前」「次」を押した後、ほぼ同じ所（30px 以内。ボタンの大きさは 44px）をもう一度押した時は、同じ向きにもう 1 枚送る。
        // 絵の高さが変わると、窓の大きさが変わって、ボタンが指の下から外れる（そのまま押すと、窓の外を押したことになって閉じてしまう）。
        // 指は毎回同じ点には当たらず、ブラウザーがタップの位置を近くのボタンへ寄せることもあるので、このくらいのずれは同じ所とみなす。
        // ほかのボタン（閉じるなど）が指の下に来た時は、そのボタンのとおりに動く。
        const was = pressed.current
        if (was && Math.hypot(e.clientX - was.x, e.clientY - was.y) < 30 && !(e.target as Element).closest("button, a")) return step(was.by, e)
        if (e.target === e.currentTarget) dialog.current?.close()
      }}
      onKeyDown={(e) => {
        // ブラウザーの「戻る」「進む」（Cmd や Alt と矢印）は、絵を送らずにブラウザーへ渡す。
        if (e.metaKey || e.altKey || e.ctrlKey) return
        if (e.key === "ArrowRight") step(1)
        if (e.key === "ArrowLeft") step(-1)
      }}
    >
      {current ? (
        <div className="flex max-h-[92svh] flex-col bg-white">
          {stage ? (
            // 前後に送れる大きな写真の並び。パソコンとタブレットの幅では、写真を、大きさの決まった枠の中に収める
            // （比の違う写真に送っても、窓の大きさと、下のボタンの位置が変わらない）。
            // 枠の横幅は、窓いっぱいに決めておく（決めないと、画面が低くて高さの上限に当たった時に、枠の横幅まで縮んで、写真が左に寄る）。
            // 高さの上限は、下の行を 64px（説明が 2 行まで）と見て決めてある。説明が 3 行以上になると、写真の下の端が隠れる。
            <div className="min-h-0 flex-1 overflow-hidden bg-slate-100">
              <div className="md:w-full md:[aspect-ratio:var(--shape)] md:max-h-[calc(92svh-64px)]" style={{ "--shape": shape } as CSSProperties}>
                <img key={current.src} src={current.src} alt={current.alt} style={{ maxWidth: current.width ?? 860 }} className="mx-auto block max-h-[74svh] w-full object-contain md:h-full md:max-h-none" />
              </div>
            </div>
          ) : (
            // 説明の行が高い時（説明が 3 行以上の時）は、写真の枠のほうを縮める。はみ出す分（写真の上下の端）は隠して、説明の文に重ねない。
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-slate-100">
              <img key={current.src} src={current.src} alt={current.alt} style={current.width ? { maxWidth: current.width } : undefined} className={`w-full object-contain ${roomy ? "max-h-[74svh] md:max-h-[calc(92svh-64px)]" : tall ? "max-h-[74svh]" : "max-h-[62svh]"}`} />
            </div>
          )}
          <div className="flex items-center gap-1 px-2 py-2 md:px-4">
            {many ? <button type="button" aria-label="前の絵" onClick={(e) => step(-1, e)} className={ICON_BUTTON}><ChevronLeft size={24} aria-hidden="true" /></button> : null}
            {/* 題は、言葉のまとまりごとの箱に分かれている。送った時に、変わった箱だけでなく、題と説明の全体を読ませる（aria-atomic）。 */}
            <div className="min-w-0 flex-1 px-2 text-center" aria-live="polite" aria-atomic="true">
              {/* 題の欄は、いちばん狭い時（画面の幅 375px）で 11 字ほど。言葉のまとまりの途中では折らない。 */}
              {current.title ? <p className="japanese-text text-[16px] md:text-[18px] leading-[1.5] text-blue-700 [word-break:auto-phrase]"><AutoPhrases text={current.title} max={9.5} /></p> : null}
              {current.note ? <p className={`font-japanese text-[13px] leading-[1.6] text-slate-600 ${current.title ? "mt-0.5" : ""}`}>{current.note}</p> : null}
              {/* 題も説明も無い並び（絵だけを前後に送る窓）では、送った時に、何枚目のどの絵かを、読み上げにだけ伝える。 */}
              {many && !current.title && !current.note ? <p className="sr-only">{`${images.length}枚のうち${(index ?? 0) + 1}枚目。${current.alt}`}</p> : null}
            </div>
            {many ? <button type="button" aria-label="次の絵" onClick={(e) => step(1, e)} className={ICON_BUTTON}><ChevronRight size={24} aria-hidden="true" /></button> : null}
            <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()} className={ICON_BUTTON}><X size={22} aria-hidden="true" /></button>
          </div>
          {current.href ? (
            <p className="border-t border-blue-500/25 px-4 text-center">
              <a href={current.href} className="inline-flex min-h-[44px] items-center japanese-text text-[15px] text-blue-600 underline underline-offset-4 hover:text-blue-700">{current.hrefLabel}</a>
            </p>
          ) : null}
        </div>
      ) : null}
    </dialog>
  )
}

// 写真の並びを 1 つの窓にまとめる入れ物と、その中の 1 枚ぶんのボタン。
// 入れ物（ZoomGroup）が並びと窓を持ち、ボタン（ZoomTile）は「何枚目か」だけを伝える。写真そのものは、ページの側で最初から img として出しておく
// （JavaScript が動かない時も、写真は見える。押しても何も起きないだけ）。
const ZoomContext = createContext<{ group: string; open: (index: number) => void } | null>(null)

export function ZoomGroup({ images, tall = true, widen = false, children }: { images: DialogImage[]; tall?: boolean; widen?: boolean; children: ReactNode }) {
  const group = useId()
  const [index, setIndex] = useState<number | null>(null)
  return (
    <ZoomContext.Provider value={{ group, open: setIndex }}>
      {children}
      <ImageDialog
        images={images}
        index={index}
        onIndex={setIndex}
        tall={tall}
        widen={widen}
        opener={(i) => document.querySelector<HTMLElement>(`[data-zoom-group="${group}"][data-zoom="${i}"]`)}
      />
    </ZoomContext.Provider>
  )
}

// 押すと大きく見られる写真のボタン。中に img を入れて使う。label は読み上げの名前（「…を大きく見る」）。
// ボタンの名前は中の img の説明（alt）の代わりに読まれるので、label には写真の説明を入れる。
// 右下の「＋」は、押せることを示す飾り（読み上げでは飛ばす）。small は、小さい絵のための小さい印。
export function ZoomTile({ index, label, className = "", small = false, children }: { index: number; label: string; className?: string; small?: boolean; children: ReactNode }) {
  const zoom = useContext(ZoomContext)
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={label}
      data-zoom-group={zoom?.group}
      data-zoom={index}
      onClick={() => zoom?.open(index)}
      className={`group relative block w-full cursor-zoom-in focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${className}`}
    >
      {children}
      <CornerMark kind="plus" small={small} />
    </button>
  )
}
