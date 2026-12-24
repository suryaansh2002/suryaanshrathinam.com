import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { formatDate } from "@/components/post-list"
import { site } from "@/content/profile"
import { posts, type Block } from "@/content/writing"

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) return {}
  return { title: p.title, description: p.description, alternates: { canonical: `/writing/${slug}` } }
}

function Render({ block: b }: { block: Block }) {
  switch (b.type) {
    case "h2": return <h2>{b.text}</h2>
    case "p": return <p>{b.text}</p>
    case "code": return <pre><code>{b.text}</code></pre>
    case "list": return <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
    case "table":
      return (
        <div className="overflow-x-auto">
          <table>
            <thead><tr>{b.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
            <tbody>{b.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const p = posts.find((x) => x.slug === slug)
  if (!p) notFound()
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    datePublished: p.date,
    url: `${site.url}/writing/${p.slug}`,
    author: { "@id": `${site.url}/#person` },
  }
  return (
    <article className="article-shell">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Link href="/writing" className="back-link"><ArrowLeft className="mr-1.5 h-4 w-4" /> Writing</Link>
      <p className="mt-10 font-mono text-xs text-cream-dim">{formatDate(p.date)}</p>
      <h1 className="mb-10 mt-3 font-display text-3xl leading-tight sm:text-4xl">{p.title}</h1>
      <div className="prose-article">{p.blocks.map((b, i) => <Render key={i} block={b} />)}</div>
      {p.repo && <p className="mt-10 border-t border-border pt-6 text-sm text-cream-muted">Code, data and full results: <a href={p.repo} className="text-accent hover:text-accent-hover">{p.repo.replace("https://", "")}</a></p>}
    </article>
  )
}
