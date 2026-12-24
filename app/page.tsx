import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import MessageSection from "@/components/message-section"
import PhilosophySection from "@/components/philosophy-section"
import { BSideSection } from "@/components/b-side"
import ProjectsSection from "@/components/projects-section"
import NewsSection from "@/components/news-section"
import AiSection from "@/components/ai-section"
import MembersSection from "@/components/members-section"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import { SpecialitySection } from "@/components/speciality-section"
import HeroSection from "@/components/hero-section"
import JsonLd from "@/components/json-ld"
import { HOME_TITLE, SITE_DESCRIPTION, organizationNode, pageMetadata, webPageNode, websiteNode } from "@/lib/seo"

export const metadata: Metadata = pageMetadata({ title: HOME_TITLE, description: SITE_DESCRIPTION, path: "/" })

export default function Home() {
  return (
    <>
      <JsonLd nodes={[organizationNode(), websiteNode(), webPageNode({ path: "/", name: HOME_TITLE, description: SITE_DESCRIPTION })]} />
      <Navbar onHome />
      <main id="main" className="min-h-screen overflow-x-hidden overflow-x-clip">
        <HeroSection />
        <MessageSection />
        {/* 仕事を頼もうか考えている人が先に見たいのは実績なので、考え方と得意分野より前に置く。 */}
        <ProjectsSection />
        {/* 仕事になる前のもの、ならなかったもの。次の「無駄と言われるものに、光を当てる」の実物として、その前に置く。 */}
        <BSideSection />
        <PhilosophySection />
        <SpecialitySection />
        <NewsSection />
        <AiSection />
        <MembersSection />
        <ContactSection />
      </main>
      <Footer onHome />
    </>
  );
}
