import type { Metadata } from "next"
import ContactCta from "@/components/contact-cta"
import Footer from "@/components/footer"
import JsonLd from "@/components/json-ld"
import Navbar from "@/components/navbar"
import NengajoWall from "@/components/nengajo-wall"
import { OutLinks } from "@/components/story-parts"
import { BODY_TEXT } from "@/components/story-section"
import SubpageHeader from "@/components/subpage-header"
import { NENGAJO_2027, NENGAJO_2027_PATH } from "@/lib/nengajo-2027"
import { PROJECTS_PATH, breadcrumbNode, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"
import { COMPANY } from "@/lib/site"

const COUNT = NENGAJO_2027.length
const NAME = "2027年の年賀状"
const PARENTS = [{ path: PROJECTS_PATH, name: "取り組み・実績" }, { path: "/projects/nengajo/", name: "年賀状" }]
const TITLE = `2027年の年賀状、${COUNT}枚｜${COMPANY.name}`
const DESCRIPTION = `${COMPANY.name}の2027年、未年の年賀状を、${COUNT}枚並べたページです。文は1枚ずつ書き、モニターに映る写真と、サイと羊のぬいぐるみが持つ物も、送る相手に合わせて選びました。`

export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: NENGAJO_2027_PATH,
  image: { url: "/images/nengajo/2027/og.jpg", width: 1200, height: 630, alt: "サイと羊のぬいぐるみの年賀状を、3枚並べた画像" },
})

export default function Nengajo2027Page() {
  return (
    <>
      <JsonLd nodes={[organizationNode(), websiteNode(), webPageNode({ path: NENGAJO_2027_PATH, name: TITLE, description: DESCRIPTION, type: "CollectionPage" }), breadcrumbNode({ path: NENGAJO_2027_PATH, name: NAME, parents: PARENTS })]} />
      <Navbar current="projects" inner />
      <main id="main" className="min-h-screen overflow-x-clip">
        <div className="hero-gradient pb-10">
          <SubpageHeader eyebrow="2027" title={`2027年の年賀状、${COUNT}枚`} current={NAME} parents={PARENTS} />
          <div className="max-w-7xl mx-auto px-6">
            <p className="mt-8 max-w-[40em] font-japanese font-normal text-[17px] md:text-[19px] leading-[1.8] text-slate-800">
              2027年、未年の年賀状です。文は1枚ずつ書き、モニターに映る写真と、サイと羊のぬいぐるみが持つ物も、送る相手に合わせて選びました。押すと、大きく見られます。
            </p>
            <p className={`mt-5 ${BODY_TEXT}`}>ぬいぐるみとまわりの景色は、AIに描いてもらいました。モニターの中は、本物の写真です。差出人の住所だけ、伏せています。</p>
          </div>
        </div>

        <section aria-label={`2027年の年賀状、${COUNT}枚`} className="pt-6">
          <NengajoWall skipTo="more" />
        </section>

        <section aria-labelledby="more" className="max-w-7xl mx-auto px-6 mt-20">
          <h2 id="more" tabIndex={-1} className="scroll-mt-28 japanese-text text-[21px] md:text-[26px] text-blue-600 focus:outline-none">ほかの年の年賀状</h2>
          <OutLinks links={[{ label: "年賀状の取り組みと、これまでの絵", href: "/projects/nengajo/" }, { label: "辰年と巳年の案（落書き帳）", href: "/rakugaki/#rhino" }]} />
        </section>
        <ContactCta about="nengajo" next={{ label: "取り組み・実績の一覧へ", href: PROJECTS_PATH }} />
      </main>
      <Footer />
    </>
  )
}
