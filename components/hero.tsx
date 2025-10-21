"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { ScrollAnimation } from "@/components/scroll-animation"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 md:pt-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image src="/graduation.jpg" alt="Hero Background" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="flex flex-col justify-center">
            <ScrollAnimation delay={0}>
              <div className="inline-block mb-4 md:mb-6 w-fit">
                <span className="text-xs md:text-sm font-semibold text-white bg-white/20 px-3 md:px-4 py-2 rounded-full animate-fade-in">
                  We Bridge The Horizon of Dreams and Reality
                </span>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={100}>
              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 md:mb-6 leading-tight text-white">
                Where <span className="font-black">Futures</span> Are Forged
              </h1>
            </ScrollAnimation>

            <ScrollAnimation delay={200}>
              <p className="text-base sm:text-lg md:text-xl text-white/80 mb-6 md:mb-8 max-w-2xl leading-relaxed">
                Unlock access to 150+ prestigious universities worldwide with exclusive scholarships and expert
                guidance. Your global education journey starts here.
              </p>
            </ScrollAnimation>

            <ScrollAnimation delay={300}>
              <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                <Button
                  size="lg"
                  className="bg-white hover:bg-white/90 text-black hover:scale-105 transition-transform text-sm md:text-base"
                  asChild
                >
                  <a href="https://wa.me/8113990277" target="_blank" rel="noopener noreferrer">
                    Reserve Your Place
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/50 hover:bg-white/10 text-white hover:scale-105 transition-transform bg-transparent text-sm md:text-base"
                  asChild
                >
                  <a href="#about" className="inline-flex items-center">Learn More</a>
                </Button>
              </div>
            </ScrollAnimation>

            <ScrollAnimation delay={400}>
              <div className="mt-10 md:mt-16 grid grid-cols-3 gap-3 md:gap-8">
                <div className="text-center group">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                    11+
                  </div>
                  <p className="text-xs md:text-sm text-white/70">Years Experience</p>
                </div>
                <div className="text-center group">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                    3200+
                  </div>
                  <p className="text-xs md:text-sm text-white/70">Successful Students</p>
                </div>
                <div className="text-center group">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                    150+
                  </div>
                  <p className="text-xs md:text-sm text-white/70">Universities</p>
                </div>
              </div>
            </ScrollAnimation>
          </div>

          <ScrollAnimation delay={200}>
            <div className="hidden lg:block relative h-96 lg:h-full min-h-96 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/small.jpg"
                alt="ExelEdge Consultancy"
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </section>
  )
}
