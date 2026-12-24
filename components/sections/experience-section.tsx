import Image from "next/image"
import { earlierRoles, roles, skills } from "@/content/profile"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding bg-ink-subtle">
      <div className="container-custom">
        <SectionHeading title="Experience" />
        <div className="mx-auto max-w-3xl space-y-6">
          {roles.map((r) => (
            <Reveal key={r.company}>
              <article className="project-card">
                <header className="mb-4 flex items-start gap-4">
                  {r.logo && (
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-cream">
                      <Image src={r.logo} alt="" sizes="48px" className="h-full w-full object-contain p-1.5" />
                    </span>
                  )}
                  <div className="flex-1 sm:flex sm:justify-between sm:gap-6">
                    <div>
                      <h3 className="font-display text-xl">
                        {r.url ? <a href={r.url} className="hover:text-accent">{r.company}</a> : r.company}
                      </h3>
                      <p className="text-sm text-cream-muted">{r.title}{r.type && ` · ${r.type}`}</p>
                    </div>
                    <p className="mt-1 shrink-0 font-mono text-xs text-cream-dim">{r.dates}</p>
                  </div>
                </header>
                {r.summary && <p className="mb-3 text-sm leading-relaxed">{r.summary}</p>}
                <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-cream-muted marker:text-accent">
                  {r.points?.map((p) => <li key={p}>{p}</li>)}
                </ul>
                {r.stack && <p className="mt-4 font-mono text-xs leading-relaxed text-cream-dim">{r.stack.join(" · ")}</p>}
              </article>
            </Reveal>
          ))}
          <Reveal className="pt-6">
            <h3 className="mb-4 font-display text-xl">Earlier</h3>
            <ul className="divide-y divide-border border-y border-border">
              {earlierRoles.map((r) => (
                <li key={r.company} className="py-3.5 sm:flex sm:justify-between sm:gap-6">
                  <div>
                    <p>{r.title}, {r.company}</p>
                    <p className="mt-0.5 text-sm text-cream-muted">{r.summary}</p>
                  </div>
                  <p className="mt-1 shrink-0 font-mono text-xs text-cream-dim">{r.dates}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="pt-6">
            <h3 className="mb-4 font-display text-xl">Skills</h3>
            <dl className="space-y-4">
              {skills.map((g) => (
                <div key={g.name} className="sm:grid sm:grid-cols-[13rem,1fr] sm:gap-4">
                  <dt className="mb-2 text-sm text-cream-muted">{g.name}</dt>
                  <dd className="chip-group">{g.items.map((s) => <span key={s} className="tech-chip">{s}</span>)}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
