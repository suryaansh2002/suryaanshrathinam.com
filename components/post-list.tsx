import Link from "next/link"
import { posts } from "@/content/writing"

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

export function PostList({ limit }: { limit?: number }) {
  return (
    <ul className="divide-y divide-border border-y border-border">
      {posts.slice(0, limit).map((p) => (
        <li key={p.slug}>
          <Link href={`/writing/${p.slug}`} className="group block py-6">
            <p className="font-mono text-xs text-cream-dim">{formatDate(p.date)}</p>
            <p className="mt-2 font-display text-xl group-hover:text-accent sm:text-2xl">{p.title}</p>
            <p className="mt-2 text-sm leading-relaxed text-cream-muted">{p.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
