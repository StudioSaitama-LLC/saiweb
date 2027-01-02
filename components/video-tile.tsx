"use client"

import { Play, X } from "lucide-react"
import { useRef } from "react"
import ExternalLink from "@/components/external-link"

// 話している言葉の字幕を、絵に入れてある動画。横長（wide）と縦長（tall）の 2 本を持ち、画面の形に合うほうを流す
// （横長の字幕は、たてに持ったスマートフォンの幅では小さくて読めないため）。
// poster は、押す前に見せる 1 枚（16:9）。seconds は長さ（秒）。note は、窓の下に出す細い 1 行。
// youtube は、同じ動画の YouTube のページ。ある時だけ、窓の下の行に「YouTube で見る」を出す。
export type Video = { title: string; note?: string; alt: string; poster: string; seconds: number; wide: string; tall: string; youtube?: string }

const lengthOf = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.round(seconds % 60)).padStart(2, "0")}`

// 押すと、大きな窓で動画が始まるボタン。動画は、押すまで読み込まない。
// 窓は ×・Esc・外側で閉じる。閉じたら動画を止めて、読み込みもやめ、このボタンへ戻る。
export default function VideoTile({ video, className = "" }: { video: Video; className?: string }) {
  const opener = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const player = useRef<HTMLVideoElement>(null)

  // 音の出る動画は、押した操作の中で始めないと、ブラウザーが止める。
  const open = () => {
    const el = player.current
    if (!el || !dialog.current) return
    const tall = window.matchMedia("(max-width: 767px) and (orientation: portrait)").matches
    dialog.current.dataset.shape = tall ? "tall" : "wide"
    el.poster = video.poster // 届くまでの間に見せる。初めから付けると、開く前に読み込んでしまう
    el.src = tall ? video.tall : video.wide
    dialog.current.showModal()
    el.focus()
    // 自動で始められなかった時は、止まったまま、再生のボタンが出る。
    el.play().catch(() => {})
  }
  const close = () => {
    const el = player.current
    if (el) {
      el.pause()
      el.removeAttribute("src")
      el.load()
    }
    opener.current?.focus()
  }

  return (
    <>
      <button
        ref={opener}
        type="button"
        aria-haspopup="dialog"
        aria-label={`動画 ${lengthOf(video.seconds)}・字幕あり「${video.title}」を見る`}
        onClick={open}
        className={`group relative block w-full overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${className}`}
      >
        <img src={video.poster} alt={video.alt} width={960} height={540} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
        <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-blue-700 shadow-sm ring-1 ring-blue-500/30 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            <Play fill="currentColor" strokeWidth={0} className="ml-1 h-6 w-6" />
          </span>
        </span>
        <span aria-hidden="true" className="absolute bottom-2 right-2 rounded-md bg-slate-950/75 px-2 py-0.5 font-japanese text-[12px] text-white">動画 {lengthOf(video.seconds)}・字幕あり</span>
      </button>
      <dialog
        ref={dialog}
        aria-label={video.title}
        className="doodle-dialog video-dialog"
        onClose={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close()
        }}
      >
        <div className="flex max-h-[92svh] flex-col bg-white">
          <video ref={player} controls playsInline preload="none" className="block w-full bg-slate-950 object-cover focus-visible:outline focus-visible:outline-[3px] focus-visible:-outline-offset-[3px] focus-visible:outline-blue-400" />
          <div className="flex h-16 shrink-0 items-center gap-1 pl-4 pr-2 md:pl-6 md:pr-4">
            {/* YouTube のリンクがある時、幅の狭い窓では、題を 2 行まで出すために注を隠す（注の中身＝いつの訪問かは、年表の項目に出ている）。 */}
            <div className="min-w-0 flex-1">
              <p className={`${video.youtube ? "max-md:line-clamp-2 md:truncate" : "truncate"} japanese-text text-[15px] leading-[1.5] text-blue-700 md:text-[17px]`}>{video.title}</p>
              {video.note ? <p className={`${video.youtube ? "max-md:hidden " : ""}truncate font-japanese text-[13px] leading-[1.6] text-slate-600`}>{video.note}</p> : null}
            </div>
            {/* 幅の狭い窓では 2 行に折って、題の幅を残す。押したら、こちらの動画は止める（2 つの音が重ならないように）。 */}
            {video.youtube ? (
              <div className="shrink-0" onClick={() => player.current?.pause()}>
                <ExternalLink href={video.youtube} className="flex min-h-[44px] items-center whitespace-nowrap px-2 font-japanese text-[13px] leading-[1.5] text-blue-600 underline underline-offset-4 hover:text-blue-700 md:text-[15px]">YouTube <br className="md:hidden" />で見る</ExternalLink>
              </div>
            ) : null}
            <button type="button" aria-label="閉じる" onClick={() => dialog.current?.close()} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-blue-700 transition-colors hover:bg-blue-100"><X size={22} aria-hidden="true" /></button>
          </div>
        </div>
      </dialog>
    </>
  )
}
