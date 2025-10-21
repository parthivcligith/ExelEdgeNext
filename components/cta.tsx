"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-20 sm:py-32">
      <div className="section-container">
        <div className="glass-effect rounded-2xl p-12 sm:p-16 text-center relative overflow-hidden">
          {/* Background elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10" />

          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready to Transform Your Future?</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Join thousands of successful students who have achieved their dreams with ExelEdge. Start your global
            education journey today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <a href="https://wa.me/8113990277" target="_blank" rel="noopener noreferrer">
                Contact Us Now
                <ArrowRight className="ml-2 w-4 h-4" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="border-border hover:bg-card bg-transparent">
              Schedule a Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
