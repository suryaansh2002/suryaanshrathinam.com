import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, Github } from "lucide-react"
import { projects } from "@/content/projects"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  if (!p) return {}
  return { title: p.name, description: p.oneLiner, alternates: { canonical: `/projects/${slug}` } }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  if (!p) notFound()
  return (
    <article className="article-shell">
      <Link href="/#projects" className="back-link"><ArrowLeft className="mr-1.5 h-4 w-4" /> Projects</Link>
      <p className="mt-10 font-mono text-xs text-cream-dim">{p.date}</p>
      <h1 className="text-section-title mt-3">{p.name}</h1>
      <p className="mt-4 text-lg leading-relaxed text-cream-muted">{p.oneLiner}</p>
      <div className="my-10 border-y border-border py-6 sm:flex sm:items-center sm:gap-6">
        <p className="shrink-0 font-display text-5xl text-accent">{p.result.value}</p>
        <p className="mt-2 text-cream-muted sm:mt-0">{p.result.label}</p>
      </div>
      {p.image && <Image src={p.image.src} alt={p.image.alt} sizes="(min-width: 768px) 720px, 100vw" className="mb-10 h-auto w-full rounded-lg border border-border" priority />}
      <div className="prose-article">
        {p.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.body.map((b) => <p key={b}>{b}</p>)}
            {s.list && <ul>{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
          </section>
        ))}
      </div>
      {p.credit && <p className="mt-10 text-sm text-cream-muted">{p.credit}</p>}
      <p className="mt-4 font-mono text-xs text-cream-dim">{p.stack.join(" · ")}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={p.repo} className="btn-primary inline-flex items-center"><Github className="mr-2 h-4 w-4" /> View the code</a>
        {p.post && <Link href={`/writing/${p.post}`} className="btn-secondary">Read the write-up</Link>}
      </div>
    </article>
  )
}
