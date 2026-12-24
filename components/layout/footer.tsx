import { site } from "@/content/profile"

export function Footer() {
  return (
    <footer className="border-t border-border px-4 sm:px-6 lg:px-8">
      <div className="container-custom flex flex-col items-center justify-between gap-4 py-8 text-sm text-cream-muted sm:flex-row">
        <p>&copy; {new Date().getFullYear()} {site.name}, Singapore</p>
        <div className="flex gap-6 font-mono text-xs">
          <a href={site.github} className="hover:text-accent">GitHub</a>
          <a href={site.linkedin} className="hover:text-accent">LinkedIn</a>
          <a href={`mailto:${site.email}`} className="hover:text-accent">Email</a>
        </div>
      </div>
    </footer>
  )
}
