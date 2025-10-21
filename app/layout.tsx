import type React from "react"
import type { Metadata } from "next"
import { Sora, Outfit } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Preloader from "@/components/preloader"

const _sora = Sora({ subsets: ["latin"], variable: "--font-sans" })
const _outfit = Outfit({ subsets: ["latin"], variable: "--font-display" })

export const metadata: Metadata = {
  title: "ExelEdge Consultancy - Study Abroad Opportunities",
  description:
    "Unlock your future with expert study abroad consulting. Access 150+ universities worldwide with exclusive scholarships.",
  generator: "v0.app",
  icons: {
    icon: "/icon ExelEdge.png",
    shortcut: "/icon ExelEdge.png",
    apple: "/icon ExelEdge.png",
  },
  keywords: [
    "best educational consultancy",
    "best consultancy",
    "study abroad consultants",
    "scholarship guidance",
    "visa assistance",
    "university admissions",
    "overseas education",
    "international education consultants",
    "student visa consultants",
    "top universities",
    "study in UK",
    "study in USA",
    "study in Canada",
    "study in Australia",
    "scholarship help",
    "career counseling",
    "higher education consultants",
    "international scholarships",
    "admission guidance",
    "application assistance",
  ],
  authors: [{ name: "ExelEdge Consultancy", url: "https://www.exeledge.com" }],
  openGraph: {
    title: "ExelEdge Consultancy — Study Abroad & Scholarship Experts",
    description:
      "ExelEdge Consultancy helps students access 150+ universities worldwide with scholarship guidance, visa support and personalized admission help.",
    siteName: "ExelEdge Consultancy",
    url: "/",
    images: ["/icon ExelEdge.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ExelEdge Consultancy — Study Abroad & Scholarship Experts",
    description:
      "Get expert guidance for university admissions, scholarships and visas. Personalized counselling for study abroad success.",
    images: ["/icon ExelEdge.png"],
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${_sora.variable} ${_outfit.variable} font-sans antialiased bg-background text-foreground`}>
        <Preloader />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
