import Image from "next/image"
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import profile from "@/assets/profile.webp"
import { site } from "@/content/profile"

export function HeroSection() {
  const icon = "text-cream-muted transition-colors hover:text-accent"
  return (
    <section id="hero" className="hero-atmosphere section-padding relative flex min-h-[80vh] items-center overflow-hidden">
      <div className="container-custom grid w-full items-center gap-12 lg:grid-cols-[1.3fr,1fr]">
        <div className="space-y-7 text-center lg:text-left">
          <div className="space-y-5">
            <h1 className="hero-line hero-line-1 text-hero">
              {site.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="hero-line hero-line-2 font-display text-xl italic text-accent sm:text-2xl lg:text-3xl">
              I build agent and LLM infrastructure: serving, guardrails and evals.
            </p>
            <p className="hero-line hero-line-3 mx-auto max-w-2xl leading-relaxed text-cream-muted sm:text-lg lg:mx-0">
              Senior AI Engineer in ST Engineering&apos;s R&amp;D division. Before that I built
              meeting intelligence, speech, natural-language-to-SQL and credit research systems, and
              finished a Masters in AI at NUS.
            </p>
          </div>
          <div className="hero-cta flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a href="#projects" className="btn-primary inline-flex items-center justify-center">
              See projects <ArrowRight className="ml-2 h-4 w-4" />
            </a>
            <a href="#contact" className="btn-secondary inline-flex items-center justify-center">Get in touch</a>
          </div>
          <div className="hero-socials flex justify-center gap-5 lg:justify-start">
            <a href={site.github} aria-label="GitHub" className={icon}><Github className="h-5 w-5" /></a>
            <a href={site.linkedin} aria-label="LinkedIn" className={icon}><Linkedin className="h-5 w-5" /></a>
            <a href={`mailto:${site.email}`} aria-label="Email" className={icon}><Mail className="h-5 w-5" /></a>
          </div>
        </div>
        <div className="hero-photo flex justify-center lg:justify-end">
          <div className="profile-photo-frame h-60 w-60 lg:h-80 lg:w-80">
            <Image src={profile} alt="Portrait of Suryaansh Rathinam" sizes="(min-width: 1024px) 320px, 240px" className="h-full w-full object-cover" priority />
          </div>
        </div>
      </div>
    </section>
  )
}
