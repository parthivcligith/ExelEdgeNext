"use client"

import { Button } from "@/components/ui/button"
import { CheckCircle } from "lucide-react"
import Image from "next/image"

export default function About() {
  const benefits = [
    "Access to top-ranked universities globally",
    "Exclusive scholarship opportunities",
    "Expert visa and admission guidance",
    "Personalized career counseling",
  ]

  return (
    <section id="about" className="py-20 sm:py-32 bg-card/30">
      <div className="section-container">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">Unlock Your Future with Study Abroad</h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              Discover the best universities and programs around the world at unbeatable prices. With our expert
              guidance and exclusive partnerships, we help you navigate every step of your global education journey.
            </p>

            {/* Benefits List */}
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span className="text-foreground/80">{benefit}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground" asChild>
              <a href="https://wa.me/8113990277" target="_blank" rel="noopener noreferrer">
                Reserve Your Place Now
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg overflow-hidden h-64 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=400&h=400&fit=crop"
                alt="Students studying"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="rounded-lg overflow-hidden h-64 shadow-lg mt-8">
              <Image
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=400&fit=crop"
                alt="University campus"
                width={400}
                height={400}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
