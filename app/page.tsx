import { HeroSection } from "@/components/sections/hero-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { ContactSection, PublicationsSection, WritingSection } from "@/components/sections/closing-sections"
import { ScrollProgress } from "@/components/scroll-progress"

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <WritingSection />
      <PublicationsSection />
      <ContactSection />
    </>
  )
}
