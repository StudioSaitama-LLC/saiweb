import { Fragment } from "react"
import AutoPhrases from "@/components/auto-phrases"
import ProjectVisual, { PHONE_SIZES } from "./project-visual"
import { CardArrow, CardMore } from "./card-more"
import { projectHref, projectVisual, type Project } from "@/lib/projects"

// 題と名前を画面に出す時に、途中で折り返したくない言葉（メディアの名前など）を、1 行のまとまりにする。
// 元の文字（lib/projects.ts）は変えない（ページの題名や、検索向けのデータにも使うため）。
// 「「意志と責任」を」「「社長室」の」は、かぎかっこの後ろの 1 字だけが、次の行の頭に落ちないようにするためのまとまり。
const KEEP = /(間｜MA|「意志と責任」を|「社長室」の|言葉にし、)/
// 切れ目のデータ（「/」で区切った文）が、元の文と合っているか。題だけを書き直して切れ目が古いままの時は、使わない。
export const breaksFit = (text: string, breaks?: string): breaks is string => Boolean(breaks) && breaks!.split("/").join("") === text
// breaks: 題を、言葉の切れ目ごとに「/」で区切った物（lib/projects.ts の titleBreak・nameBreak）。
// 言葉の切れ目が分からないブラウザー（Safari・Firefox）で、まとまりの途中では折らないようにする（app/globals.css の .phrase）。
// 分かるブラウザーでは、ブラウザーの折り方のまま（KEEP の言葉を含むまとまりだけは、どのブラウザーでも、どの画面の幅でも折らない）。
// 「──」で終わるまとまりの後ろは、どのブラウザーでも折れるようにする（言葉の切れ目で折るブラウザーは、「──」の前後をひと続きの言葉として扱うため）。
// soft: どのまとまりの後ろも、どのブラウザーでも折れるようにする（図の中の狭い欄で使う。言葉の切れ目で折るブラウザーが、
//   いくつかのまとまりをひと続きの言葉として扱うと、欄に入らずに、欄のほうが広がるため）。
// wide: 切れ目のデータの「//」（「…」の後ろのような、大きな切れ目）で、文を箱に分ける。画面の幅 1280px から上だけ
//   （それより狭いと、「//」の前が 1 行に入らず、かえって行が増える）。トップの横長のカードの題で使う
//   （1 行に入るかぎかっこの中が、行の長さをそろえる指定のために、途中で折られるのを防ぐ）。渡さない時の「//」は「/」と同じ。
// max: 切れ目のデータが無い文を、決まった規則で見つけた切れ目で分ける時の、まとまりの長さの上限（全角の字数。components/auto-phrases.tsx）。
export function KeepWords({ text, breaks, soft = false, wide = false, max }: { text: string; breaks?: string; soft?: boolean; wide?: boolean; max?: number }) {
  if (breaksFit(text, breaks)) {
    const words = (group: string) => {
      const parts = group.split("/").filter(Boolean)
      return parts.map((part, i) => (
        <Fragment key={i}>
          <span className={KEEP.test(part) ? "whitespace-nowrap" : "phrase"}>{part}</span>
          {part.endsWith("──") || (soft && i < parts.length - 1) ? <wbr /> : null}
        </Fragment>
      ))
    }
    const groups = breaks.split("//")
    if (!wide || groups.length < 2) return <>{words(breaks)}</>
    return (
      <>
        {groups.map((group, i) => (
          <span key={i} className="xl:inline-block xl:[text-decoration:inherit]">{words(group)}</span>
        ))}
      </>
    )
  }
  return (
    <>
      {text.split(KEEP).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : max ? <AutoPhrases key={i} text={part} max={max} /> : part))}
    </>
  )
}

// カードと、個別のページの頭に出す、取り組みの名前。「・」の後ろの言葉は、行に入らない時に、まとめて次の行へ送る（「シリコンバ／レー」のように、語の途中で割れないように）。
// 名前の欄は、いちばん狭い時（幅 375px の画面の、小さいカード）で 12 字ほど。
const NAME_MAX = 10.5
export function NameText({ text }: { text: string }) {
  const parts = text.split("・")
  return (
    <>
      {parts.map((part, i) => {
        const words = <KeepWords key={i} text={i < parts.length - 1 ? `${part}・` : part} max={NAME_MAX} />
        return i === 0 ? words : <span key={i} className="inline-block">{words}</span>
      })}
    </>
  )
}

// 領域の札。押せないので、ボタンに見えないように、枠を付けず、薄い地の小さな文字にする。
export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="font-japanese font-normal text-[12px] leading-none px-2.5 py-1.5 rounded-md bg-blue-500/10 text-slate-700 whitespace-nowrap">
          {tag}
        </li>
      ))}
    </ul>
  )
}

// トップの大きいカード（個別のページを持つ取り組み）。カード全体が個別のページへのリンクになる（リンクの文字は見出しだけ）。
// eager: 画面の最初に見える位置のカードは、写真をすぐ読む。
// 押せる印は、どの大きいカードも同じ「くわしく見る」（飾り。リンクは題の 1 本のまま）。
export default function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  const detail = project.detail
  if (!detail) return null
  const visual = projectVisual(project)
  return (
    <article className="group nav-pill relative rounded-3xl overflow-hidden flex flex-col h-full transition-shadow hover:shadow-xl">
      <div className="relative aspect-[16/10] bg-blue-100 overflow-hidden">
        {visual ? <ProjectVisual visual={visual} sizes={`(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 768px) 48vw, ${PHONE_SIZES}`} eager={eager} zoom /> : null}
      </div>
      <div className="p-6 flex flex-col gap-4 flex-1">
        {/* 1 行に入らない時は、名前をまとめて次の行へ送る（名前の終わりの 2 字だけが、次の行に落ちないように）。 */}
        <p className="flex flex-wrap items-baseline gap-x-4 japanese-text text-sm text-blue-700">
          <span>{project.period}</span>
          <span><NameText text={project.name} /></span>
        </p>
        <h3 className="japanese-text text-[22px] leading-[1.5] text-blue-600 [word-break:auto-phrase] [text-wrap:balance]">
          <a href={projectHref(project)} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            <KeepWords text={detail.title} breaks={detail.titleBreak} />
          </a>
        </h3>
        <p className="font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{detail.body}</p>
        <p className="border-t border-blue-500/20 pt-4 font-japanese font-normal text-sm leading-[1.8] text-slate-800">
          <span className="japanese-text text-blue-600 mr-3">関わり方</span>
          {detail.role}
        </p>
        <TagList tags={project.tags} />
        <p className="mt-auto">
          <CardMore />
        </p>
      </div>
    </article>
  )
}

// 小さいカード（個別のページの「ほかの取り組み」など）。写真か絵と、期間・名前・題だけを出す。押せる印は、題の後ろの「→」。
// compact: 狭い幅だけ、左に小さい写真、右に期間・名前・題の横並びにする（縦に 6 枚積むと長くなる所で使う）。広い幅は、渡さない時と同じ。
// 小さい写真も、形は 16:10 のまま（カードの高さに合わせて縦に伸ばすと、ロゴや題字の左右が切れる）。
export function ProjectMiniCard({ project, compact = false }: { project: Project; compact?: boolean }) {
  const visual = projectVisual(project)
  return (
    <article className={`group nav-pill relative flex h-full overflow-hidden rounded-2xl transition-shadow hover:shadow-xl ${compact ? "flex-row sm:flex-col" : "flex-col"}`}>
      <div className={`relative overflow-hidden bg-blue-100 ${compact ? "m-3 mr-0 aspect-[16/10] w-[104px] shrink-0 self-start rounded-lg sm:m-0 sm:w-auto sm:self-auto sm:rounded-none" : "aspect-[16/10]"}`}>{visual ? <ProjectVisual visual={visual} sizes={`(min-width: 1280px) 395px, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, ${compact ? "104px" : PHONE_SIZES}`} zoom small={compact} /> : null}</div>
      <div className={compact ? "min-w-0 flex-1 px-4 py-3 sm:px-5 sm:py-5" : "px-5 py-5"}>
        {/* 名前を期間より強く出す（どの取り組みのカードかが、先に目に入るように） */}
        <p className="flex flex-wrap items-baseline gap-x-3 leading-[1.6]">
          <span className="font-japanese font-normal text-[13px] text-slate-600">{project.period}</span>
          <span className="japanese-text text-[15px] text-blue-700 [word-break:auto-phrase]"><NameText text={project.name} /></span>
        </p>
        <h3 className={`japanese-text leading-[1.6] text-blue-600 [word-break:auto-phrase] [text-wrap:balance] ${compact ? "mt-1 text-[15px] sm:mt-2 sm:text-[17px]" : "mt-2 text-[17px]"}`}>
          <a href={projectHref(project)} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline">
            <KeepWords text={project.detail?.title ?? project.name} breaks={project.detail?.titleBreak} />
            <CardArrow />
          </a>
        </h3>
      </div>
    </article>
  )
}

// 横長のカード（トップ）。写真を大きく、横に題と文。flip で左右を入れ替える。狭い幅では縦に積む。
export function ProjectWideCard({ project, flip = false }: { project: Project; flip?: boolean }) {
  const visual = projectVisual(project)
  if (!project.detail) return null
  return (
    <article className={`group nav-pill relative grid overflow-hidden rounded-3xl transition-shadow hover:shadow-xl ${flip ? "md:grid-cols-[1fr_1.35fr]" : "md:grid-cols-[1.35fr_1fr]"}`}>
      <div className={`relative aspect-[16/10] overflow-hidden bg-blue-100 md:aspect-auto md:min-h-[380px] ${flip ? "md:order-2" : ""}`}>{visual ? <ProjectVisual visual={visual} sizes={`(min-width: 768px) 930px, ${PHONE_SIZES}`} zoom /> : null}</div>
      <div className="flex flex-col justify-center gap-4 p-6 md:p-9">
        {/* 1 行に入らない時は、名前をまとめて次の行へ送る（名前の終わりの 2 字だけが、次の行に落ちないように）。 */}
        <p className="flex flex-wrap items-baseline gap-x-4 japanese-text text-sm text-blue-700">
          <span>{project.period}</span>
          <span><NameText text={project.name} /></span>
        </p>
        <h3 className="japanese-text text-[22px] md:text-[28px] leading-[1.5] text-blue-600 [word-break:auto-phrase] [text-wrap:balance]">
          <a href={projectHref(project)} className="underline-offset-4 after:absolute after:inset-0 group-hover:underline"><KeepWords text={project.detail.title} breaks={project.detail.titleBreak} wide /></a>
        </h3>
        <p className="font-japanese font-normal text-[15px] leading-[1.75] text-slate-800">{project.detail.body}</p>
        <TagList tags={project.tags} />
        <p>
          <CardMore />
        </p>
      </div>
    </article>
  )
}
