import Link from "next/link"
import { ArrowRight, ArrowUpRight, Github } from "lucide-react"
import { earlierProjects, projects } from "@/content/projects"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function ProjectsSection() {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <SectionHeading title="Projects" />
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((p) => (
            <Reveal key={p.slug} className="h-full">
              <article className="project-card card-hover flex h-full flex-col">
                <p className="mb-3 font-mono text-xs text-cream-dim">{p.date}</p>
                <h3 className="mb-2 font-display text-2xl">
                  <Link href={`/projects/${p.slug}`} className="hover:text-accent">{p.name}</Link>
                </h3>
                <p className="mb-6 text-sm leading-relaxed text-cream-muted">{p.oneLiner}</p>
                <p className="font-display text-4xl leading-none text-accent">{p.result.value}</p>
                <p className="mb-6 mt-2 text-sm text-cream-muted">{p.result.label}</p>
                <p className="mb-6 text-sm leading-relaxed">{p.hardPart}</p>
                <div className="mt-auto flex items-center gap-5 border-t border-border pt-4 text-sm">
                  <Link href={`/projects/${p.slug}`} className="inline-flex items-center text-accent hover:text-accent-hover">
                    How it works <ArrowRight className="ml-1.5 h-4 w-4" />
                    <span className="sr-only">: {p.name}</span>
                  </Link>
                  <a href={p.repo} className="inline-flex items-center text-cream-muted hover:text-accent">
                    <Github className="mr-1.5 h-4 w-4" /> Code<span className="sr-only"> for {p.name}</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="mx-auto mt-16 max-w-3xl">
          <h3 className="mb-4 font-display text-xl">Earlier work</h3>
          <ul className="divide-y divide-border border-y border-border">
            {earlierProjects.map((p) => (
              <li key={p.name}>
                <a href={p.url} className="group flex items-baseline justify-between gap-4 py-3.5">
                  <span>
                    <span className="group-hover:text-accent">{p.name}</span>
                    <span className="mt-0.5 block text-sm text-cream-muted">{p.line}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-cream-dim group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
