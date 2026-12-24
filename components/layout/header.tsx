"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"

const navigation = [
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Writing", href: "/writing" },
  { name: "Publications", href: "/#publications" },
  { name: "Contact", href: "/#contact" },
]

export function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] border-b border-border bg-background/95 px-4 backdrop-blur sm:px-6 lg:px-8">
        <nav aria-label="Main" className="container-custom flex h-16 items-center justify-between">
          <Link href="/" onClick={() => setOpen(false)} className="font-display text-lg">
            Suryaansh<span className="text-accent">.</span>
          </Link>
          <div className="hidden items-center gap-7 md:flex">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href} className="text-sm text-cream-muted transition-colors hover:text-accent">
                {item.name}
              </Link>
            ))}
          </div>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </header>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-0 z-50 overflow-y-auto bg-background px-6 pt-20 md:hidden">
          <ul>
            {navigation.map((item) => (
              <li key={item.name} className="border-b border-border">
                <Link href={item.href} onClick={() => setOpen(false)} className="block py-4 font-display text-lg">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}
