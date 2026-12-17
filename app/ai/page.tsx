import type { Metadata } from "next"
import AiTrials from "@/components/ai-trials"
import StepLog from "@/components/step-log"
import { AI_NOTES } from "@/lib/ai-notes"
import AiTabs from "@/components/ai-tabs"
import Navbar from "@/components/navbar"
import ProjectDiagram from "@/components/project-diagrams"
import StepStrip from "@/components/step-strip"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import StorySection, { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { COMPANY, SITE_URL } from "@/lib/site"
import { AI_CASES, projectHref } from "@/lib/projects"
import { ORG_ID, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

const PATH = "/ai/"
const NAME = "埼玉のAI、略してサイ"
const SHORT_NAME = "埼玉のAI"
const TITLE = `${NAME}｜スモールチームの業務をAIに任せる｜${COMPANY.name}`
const DESCRIPTION = `決まった業務はAIに任せてなくし、空いた時間で、その会社にしかないものに向き合う。埼玉県さいたま市の${COMPANY.office.label}を拠点に活動するスタジオサイタマが、中小企業や小規模チームのAI導入設計・AIエージェント設計・システム導入を支援します。`

export const metadata: Metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH })

// できることは、トップの SPECIALITY に載せている項目だけ。説明はその言い換えに留める。
const ABILITIES = [
  { name: "AI導入設計", text: "AIに任せてなくせる業務を見立て、使い方を設計します。" },
  { name: "AIエージェント設計", text: "頼まれた仕事を、自分で手順を踏んで進めるAIの役割と仕組みを設計します。" },
  { name: "システム導入", text: "必要なツールやシステムを選び、現場で使える形に整えます。" },
  { name: "DX", text: "デジタルとAIを前提に、要らない業務をなくし、流れを組み替えます。" },
  { name: "事業構想・PoC", text: "AIを使った事業やサービスの構想を描き、小さく試して確かめます。" },
] as const

const serviceNode = {
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: NAME,
  serviceType: "AI導入の支援",
  description: DESCRIPTION,
  url: `${SITE_URL}${PATH}`,
  // 対応地域（areaServed）は公表していないので書かない。埼玉との結び付きは、provider の拠点（さいたま事務所）と本文で示す。
  provider: { "@id": ORG_ID },
}

const bodyClass = `mt-6 space-y-[1.6em] ${BODY_TEXT}`
const h2Class = "text-[20px] md:text-[28px] text-blue-600 font-bold japanese-text"

export default function AiPage() {
  return (
    <>
      <JsonLd
        nodes={[
          organizationNode(),
          websiteNode(),
          webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION }),
          breadcrumbNode({ path: PATH, name: SHORT_NAME }),
          serviceNode,
        ]}
      />
      <Navbar current="ai" aiPage={PATH} />
      <main className="hero-gradient min-h-screen overflow-x-clip">
        <SubpageHeader eyebrow="SAI" title={`${NAME}｜スモールチームと一緒に`} current={SHORT_NAME} tabs={<AiTabs current={PATH} />} />

        <section aria-label="大切にしている考え" className="max-w-7xl mx-auto px-6 mt-8">
          <p className={BODY_TEXT}>
            スタジオサイタマがAIでしていることを、まとめて「サイ」と呼んでいます。考え方も、実際の仕事も、頼まれていないのにつくった実験も、ここに置いています。
          </p>
          <div className="mt-12 max-w-5xl space-y-[0.6em] text-blue-500 text-[20px] sm:text-[24px] md:text-[32px] leading-[1.6] japanese-text [word-break:auto-phrase]" style={{ fontWeight: 900 }}>
            <p>AIを使って、新しいリテラシーで人が生きていく時代になる。</p>
            <p>だから、これまでの「仕事」は、とにかく潰しましょう。</p>
          </div>
        </section>

        <StorySection id="work" no="01" head="潰すのは、カッコつきの「仕事」">
          <p className={BODY_TEXT}>
            読み書きと同じように、AIを使うことが当たり前になっていきます。そのときに、いまのやり方のまま業務を残しておく理由は、あまりないと考えています。
          </p>
          <p className={BODY_TEXT}>
            潰したいのは、人の働く場所ではありません。情報を集める、まとめる、書類をつくる、知らせる。決まったものを決まった形に処理する、カッコつきの「仕事」のほうです。組織である以上、その処理は誰かがしなければなりません。けれど、もうAIに任せればいい。
          </p>
          <p className={BODY_TEXT}>
            だから、業務を少し楽にする画面やアプリを足すことよりも、その業務がそもそも要らなくなる形から考えます。
          </p>
        </StorySection>

        <StorySection id="time" no="02" head="時間が空いただけでは、誰もうれしくない">
          <p className={BODY_TEXT}>
            AIを使えば、業務にかかる時間ははっきり減ります。それなのに、何かが良くなった感じがしない。時間が空いた人が、うれしそうにも見えない。
          </p>
          <p className={BODY_TEXT}>
            AIで何に向き合うかが、少しずれているのだと思います。業務を減らすのは入口で、大事なのは、空いた時間で何をするかです。
          </p>
        </StorySection>

        <StorySection id="beyond" no="03" head="言葉になる前のものに、人の時間を使う">
          <p className={BODY_TEXT}>
            人が向き合いたいのは、まだ言葉にもデータにもなっていないものです。その会社だけが持っている感覚や、現場の人しか知らない事情、なぜそう決めたのかという判断の機微。無駄に見える話のほうに、意味があることもあります。
          </p>
          <p className={BODY_TEXT}>
            だから、そういうものが出てくる会話や場をつくることに、人の時間を使います。どこかの成功例をなぞっても、その会社に合うとは限りません。会社の動かし方も、人との付き合い方も、本当はもっとその会社に合った形がある。現場の話を聞きながら、その形を一緒に探します。
          </p>
          <p className={BODY_TEXT}>そうして言葉になったものは、今度はAIの新しい手がかりになります。</p>
          <ProjectDiagram name="ai-beyond" />
          <p className="flex flex-col items-start gap-x-8 gap-y-3 pt-4 sm:flex-row sm:flex-wrap">
            <a href="/ai/voice/" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              話したことをAIの手がかりにするまで
            </a>
            <a href="/ai/voice/#good-talk" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              だれと、どんな会話をするか
            </a>
          </p>
        </StorySection>

        <StorySection id="share" no="04" head="自分だけのAIにしない">
          <p className={BODY_TEXT}>
            自分のAIは、自分の考えに合わせて話を進めてくれます。便利ですが、それぞれが自分のAIとだけ話していると、近くにいる人とも話がかみ合わなくなっていきます。
          </p>
          <p className={BODY_TEXT}>
            だから、話したことや記録はそれぞれが自分で持ちながら、ほかの人の考えや事情ともつなげて、ほかの人のためにも使う。スタジオサイタマのAIエージェント「サイ坊」は、人が話している場に入って、そのつなぎ役をしています。
          </p>
          <p>
            <a href="/ai/saibo/" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              サイ坊について
            </a>
          </p>
        </StorySection>

        {/* 実例。先頭の 1 件は横いっぱいに大きく出す。カード全体が個別のページへのリンクになる（リンクの文字は見出しだけ）。 */}
        <section aria-labelledby="cases-heading" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="cases-heading" className={h2Class}>AIを使った取り組み</h2>
          <p className="mt-6 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            会話の記録、サイトの更新、記事づくり、営業。AIを実際の仕事に組み込んできた例です。
          </p>
          <ul className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {AI_CASES.map(({ slug, steps, head, text, project }, index) => (
              <li key={slug} className={index === 0 ? "md:col-span-2" : ""}>
                <article className={`nav-pill relative flex h-full flex-col rounded-3xl transition-shadow hover:shadow-xl ${index === 0 ? "p-7 md:p-10" : "p-7"}`}>
                  <p className="japanese-text text-sm text-blue-700">
                    <span>{project.name}</span>
                    <span className="ml-4">{project.period}</span>
                  </p>
                  <h3 className={`mt-3 japanese-text text-blue-600 leading-[1.5] [text-wrap:balance] [word-break:auto-phrase] ${index === 0 ? "text-[22px] md:text-[30px]" : "text-[20px] md:text-[22px]"}`}>
                    <a href={projectHref(project)} className="after:absolute after:inset-0 hover:underline underline-offset-4">
                      {head}
                    </a>
                  </h3>
                  <p className={`mt-4 font-japanese font-normal leading-[1.75] text-slate-800 ${index === 0 ? "max-w-[40em] text-[16px] md:text-[17px]" : "text-[15px]"}`}>{text}</p>
                  <div className={`${index === 0 ? "mt-8" : "mt-6"}`}>
                    <StepStrip name={project.name} steps={steps} large={index === 0} />
                  </div>
                  <p aria-hidden="true" className="mt-auto pt-6 japanese-text text-[15px] text-blue-600 underline underline-offset-4">くわしく見る</p>
                </article>
              </li>
            ))}
          </ul>
          <p className="mt-8">
            <a href="/projects/" className="text-blue-600 hover:text-blue-700 text-base font-bold underline underline-offset-4 japanese-text">
              取り組み・実績の一覧へ
            </a>
          </p>
        </section>

        {/* 仕事の実例の次に、頼まれずに試したことを年の順に並べる。やめたものも消さずに置く。本文はそれぞれのページにある。 */}
        <section aria-labelledby="trials" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="trials" className={`${h2Class} scroll-mt-28`}>AIで試したこと</h2>
          <p className="mt-6 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            頼まれていないのに、試してきたことの年表です。続いているものも、やめたものも、消さずに並べています。
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-japanese text-[14px] text-slate-700">
            <span className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-[3px] border-blue-600 bg-blue-600" />続いている</span>
            <span className="flex items-center gap-2"><span aria-hidden="true" className="h-3.5 w-3.5 rounded-full border-[3px] border-blue-600 bg-white" />やめた、止まっている</span>
          </p>
          <AiTrials />
          <h3 id="small" className="mt-16 scroll-mt-28 japanese-text text-[20px] md:text-[24px] leading-[1.6] text-blue-600">小さな実験の記録</h3>
          <p className="mb-10 mt-4 max-w-[40em] font-japanese font-normal text-[16px] md:text-[17px] leading-[1.8] text-slate-800">
            上の年表のほかに試した、小さな実験を月ごとに並べました。うまくいったものも、その日にやめたものもあります。
          </p>
          <StepLog groups={AI_NOTES} />
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20">
          <h2 className={h2Class}>できること</h2>
          <ul className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ABILITIES.map((ability) => (
              <li key={ability.name} className="rounded-2xl p-8 bg-[#2563eb] text-white shadow-xl">
                <h3 className="text-xl md:text-2xl font-extrabold japanese-text">{ability.name}</h3>
                <p className="mt-3 text-base leading-relaxed">{ability.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20">
          <h2 className={h2Class}>スモールチームのために</h2>
          <div className={bodyClass}>
            <p>
              中小企業や小規模チームの素早い意思決定、しなやかな挑戦力。その特性こそが時代を動かす力になると信じています。現場にあるものを組み合わせて工夫し、領域を跨いで最適な形を描きます。
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-6 mt-20 pb-24">
          <h2 className={h2Class}>埼玉から、一緒に始めましょう</h2>
          <div className={bodyClass}>
            <p>
              {COMPANY.name}は、{COMPANY.office.label}（{COMPANY.office.region}
              {COMPANY.office.locality}）を拠点に活動しています。AIの活用について、まずはお気軽にご相談ください。
            </p>
          </div>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a href="/#contact" className="bg-blue-600 hover:bg-blue-700 text-white text-xl font-bold px-10 py-4 rounded-full shadow-lg transition-all duration-300 japanese-text">
              AIについて相談する
            </a>
            <a href="/company/" className="text-blue-600 hover:text-blue-700 text-base md:text-lg font-bold underline underline-offset-4 japanese-text">
              会社概要を見る
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
