export function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="mb-12 text-center">
      <h2 className="text-section-title">{title}</h2>
      {intro && <p className="mx-auto mt-3 max-w-2xl text-cream-muted">{intro}</p>}
    </div>
  )
}
