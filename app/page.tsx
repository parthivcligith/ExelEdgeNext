"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import Hero from "@/components/hero"
import About from "@/components/about"
import Universities from "@/components/universities"
import Stats from "@/components/stats"
import SplineShowcase from "@/components/spline-showcase"
import ScrollShowcase from "@/components/scroll-showcase"
import CTA from "@/components/cta"
import Newsletter from "@/components/newsletter"
import ContactForm from "@/components/contact-form"
import Footer from "@/components/footer"

export default function Home() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      <Header scrolled={scrolled} />
      <section id="hero">
        <Hero />
      </section>
      <section id="about">
        <About />
      </section>
      <section id="showcase">
        <SplineShowcase />
      </section>
      <section id="scroll-animation">
        <ScrollShowcase />
      </section>
      <section id="universities">
        <Universities />
      </section>
      <section id="stats">
        <Stats />
      </section>
      <section id="cta">
        <CTA />
      </section>
      <section id="newsletter">
        <Newsletter />
      </section>
      <section id="contact">
        <ContactForm />
      </section>
      <Footer />
    </main>
  )
}
