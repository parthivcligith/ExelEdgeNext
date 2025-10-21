"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Mail } from "lucide-react"

export default function Newsletter() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail("")
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="py-20 sm:py-32 bg-card/30">
      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-block mb-6">
            <Mail className="w-12 h-12 text-primary mx-auto" />
          </div>

          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-lg text-foreground/60 mb-8">
            Get exclusive updates on scholarships, university rankings, and study abroad tips delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="bg-card border-border/50 text-foreground placeholder:text-foreground/40"
            />
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground whitespace-nowrap">
              Subscribe
            </Button>
          </form>

          {submitted && (
            <p className="text-sm text-primary mt-4">Thanks for subscribing! Check your email for confirmation.</p>
          )}
        </div>
      </div>
    </section>
  )
}
