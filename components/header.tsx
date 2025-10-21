"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

interface HeaderProps {
  scrolled: boolean
}

export default function Header({ scrolled }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: "#hero", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#showcase", label: "Showcase" },
    { href: "#universities", label: "Universities" },
    { href: "#stats", label: "Stats" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <header
      className={`fixed top-4 left-2 right-2 z-50 transition-all duration-300 mx-auto max-w-[95%] md:max-w-7xl ${
        scrolled
          ? "md:bg-card/90 md:backdrop-blur-md md:border md:border-border/50 md:shadow-lg bg-white"
          : "md:bg-card/80 md:backdrop-blur-md md:border md:border-border/30 md:shadow-md bg-white/95"
      } rounded-md md:rounded-full`}
    >
      <div className="px-6 md:px-8 flex items-center justify-between h-16">
        <Link href="#hero" className="flex items-center gap-2 flex-shrink-0">
          <div className="relative">
            <div className="w-32 h-10 md:w-40 md:h-12 relative">
              <Image src="/exel edge weblogo.png" alt="ExelEdge Logo" fill className="object-contain" priority />
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 flex-1 justify-center">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block flex-shrink-0">
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm" asChild>
            <a href="https://wa.me/8113990277" target="_blank" rel="noopener noreferrer">
              Get Started
            </a>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden flex-shrink-0" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-border/50 rounded-none w-full">
          <div className="px-6 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground w-full text-sm" asChild>
              <a href="https://wa.me/8113990277" target="_blank" rel="noopener noreferrer">
                Get Started
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
