import Image from "next/image"
import { Calendar, Download } from "lucide-react"
import { education, publications, site } from "@/content/profile"
import { PostList } from "@/components/post-list"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function WritingSection() {
  return (
    <section id="writing" className="section-padding">
      <div className="container-custom">
        <SectionHeading title="Writing" />
        <Reveal className="mx-auto max-w-3xl"><PostList limit={3} /></Reveal>
      </div>
    </section>
  )
}

export function PublicationsSection() {
  return (
    <section id="publications" className="section-padding bg-ink-subtle">
      <div className="container-custom">
        <SectionHeading title="Publications and education" />
        <Reveal className="mx-auto max-w-3xl">
          <ul className="divide-y divide-border border-y border-border">
            {publications.map((p) => (
              <li key={p.url}>
                <a href={p.url} className="group block py-4">
                  <span className="leading-snug group-hover:text-accent">{p.title}</span>
                  <span className="mt-1 block text-sm text-cream-muted">{p.venue}, {p.year}</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-12 space-y-8">
            {education.map((e) => (
              <div key={e.school} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cream">
                  <Image src={e.logo} alt="" sizes="48px" className="h-full w-full object-cover" />
                </span>
                <div>
                  <h3 className="font-display text-lg">{e.school}</h3>
                  <p className="text-sm text-cream-muted">{e.degree}</p>
                  <p className="mt-1 font-mono text-xs text-cream-dim">{e.dates} · {e.grade}</p>
                  {e.note && <p className="mt-3 text-sm leading-relaxed text-cream-muted">{e.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-custom max-w-xl text-center">
        <SectionHeading title="Contact" intro="Always happy to talk about agents, evals, guardrails and LLM serving." />
        <a href={`mailto:${site.email}`} className="link-underline break-all font-display text-xl sm:text-2xl">{site.email}</a>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={site.calendar} className="btn-primary inline-flex items-center justify-center">
            <Calendar className="mr-2 h-4 w-4" /> Book a 30-minute call
          </a>
          <a href={site.resume} download className="btn-secondary inline-flex items-center justify-center">
            <Download className="mr-2 h-4 w-4" /> Resume
          </a>
        </div>
      </div>
    </section>
  )
}
