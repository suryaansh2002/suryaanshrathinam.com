import type { Metadata } from "next"
import { PostList } from "@/components/post-list"

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on things I have built or measured.",
  alternates: { canonical: "/writing" },
}

export default function WritingPage() {
  return (
    <div className="article-shell">
      <h1 className="text-section-title">Writing</h1>
      <p className="mb-10 mt-3 text-cream-muted">Notes on things I have built or measured.</p>
      <PostList />
    </div>
  )
}
