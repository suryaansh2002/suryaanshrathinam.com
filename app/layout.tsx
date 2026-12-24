import type { Metadata, Viewport } from "next"
import type { ReactNode } from "react"
import { Fraunces, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { publications, site } from "@/content/profile"
import "./globals.css"

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", style: ["normal", "italic"] })
const plexSans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex-sans", display: "swap" })
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" })

export const viewport: Viewport = { themeColor: "#14100B", colorScheme: "dark" }

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  keywords: ["Suryaansh Rathinam", "Senior AI Engineer", "AI Engineer Singapore", "AI agents", "LLM infrastructure", "LLM serving", "AI guardrails", "LLM evaluation", "ST Engineering", "NUS"],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", siteName: site.name },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
}

const personId = `${site.url}/#person`
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: site.name,
    url: site.url,
    image: `${site.url}/images/profile.jpg`,
    jobTitle: "Senior AI Engineer",
    description: site.description,
    worksFor: { "@type": "Organization", name: "ST Engineering", url: "https://www.stengg.com/" },
    address: { "@type": "PostalAddress", addressLocality: "Singapore", addressCountry: "SG" },
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "National University of Singapore", url: "https://www.nus.edu.sg/" },
      { "@type": "CollegeOrUniversity", name: "Manipal Institute of Technology", url: "https://manipal.edu/mit.html" },
    ],
    sameAs: [site.github, site.linkedin],
    knowsAbout: ["AI Agents", "Large Language Models", "LLM Serving", "AI Guardrails", "LLM Evaluation", "Retrieval-Augmented Generation", "Fine-tuning"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.name,
    description: site.description,
    inLanguage: "en",
    author: { "@id": personId },
  },
  ...publications.map((p) => ({
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: p.title,
    author: { "@id": personId },
    datePublished: p.year,
    url: p.url,
    isPartOf: { "@type": "Periodical", name: p.venue },
  })),
]

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className={`${fraunces.variable} ${plexSans.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <noscript><style>{`.reveal{opacity:1!important;transform:none!important}`}</style></noscript>
        <Header />
        <main className="relative z-10 min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
