import type { Metadata } from "next"
import Navbar from "@/components/navbar"
import MessageSection from "@/components/message-section"
import PhilosophySection from "@/components/philosophy-section"
import ProjectsSection from "@/components/projects-section"
import NewsSection from "@/components/news-section"
import AIXSection from "@/components/aix-section"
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
      <main className="min-h-screen overflow-x-hidden">
        <HeroSection />
        <MessageSection />
        <PhilosophySection />
        <SpecialitySection />
        <ProjectsSection />
        <NewsSection />
        <AIXSection />
        <MembersSection />
        <ContactSection />
        <Footer onHome />
      </main>
    </>
  );
}
