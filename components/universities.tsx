"use client"

import type React from "react"
import { useRef, useState, useEffect } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"

const universities = [
  {
    name: "SRM University",
    description: "Leading institution in India",
    image: "/SRMu.jpg",
  },
  {
    name: "Amity University",
    description: "Global education excellence",
    image: "/amityu.jpg",
  },
  {
    name: "Vellore Institute of Technology",
    description: "Premier technical education",
    image: "/vitu.jpg",
  },
  {
    name: "Christ University",
    description: "Excellence in academics",
    image: "/christu.jpg",
  },
  {
    name: "Delhi University",
    description: "Historic excellence in education",
    image: "/delhiu.jpg",
  },
  {
    name: "IIT Delhi",
    description: "Premier engineering institute",
    image: "/iitdelhiu.jpg",
  },
  {
    name: "BITS Pilani",
    description: "Innovation and research hub",
    image: "/bitspilani.jpg",
  },
  {
    name: "Manipal University",
    description: "Global academic standards",
    image: "/manipalu.jpg",
  },
]

export default function Universities() {
  const marqueeRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  const [isAutoScrolling, setIsAutoScrolling] = useState(true)

  useEffect(() => {
    if (!isAutoScrolling || !marqueeRef.current) return

    const interval = setInterval(() => {
      if (marqueeRef.current) {
        marqueeRef.current.scrollLeft += 2

        const scrollWidth = marqueeRef.current.scrollWidth
        const clientWidth = marqueeRef.current.clientWidth
        if (marqueeRef.current.scrollLeft >= scrollWidth - clientWidth - 10) {
          marqueeRef.current.scrollLeft = 0
        }
      }
    }, 30)

    return () => clearInterval(interval)
  }, [isAutoScrolling])

  const marqueeUniversities = [...universities, ...universities, ...universities]

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsAutoScrolling(false)
    setIsDragging(true)
    setStartX(e.pageX - (marqueeRef.current?.offsetLeft || 0))
    setScrollLeft(marqueeRef.current?.scrollLeft || 0)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !marqueeRef.current) return
    e.preventDefault()
    const x = e.pageX - (marqueeRef.current?.offsetLeft || 0)
    const walk = (x - startX) * 1.5
    marqueeRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    setIsAutoScrolling(true)
  }

  return (
    <section id="universities" className="py-16 sm:py-24 bg-gradient-to-b from-background to-background/50">
      <div className="section-container">
        <div className="text-center mb-8 max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 text-foreground">Prestigious Universities</h2>
          <p className="text-gray-600 mb-4">We've partnered with top universities across India and abroad to provide tailored pathways, scholarship guidance, and placement support. Our network helps students secure admission to programs that match their goals.</p>

          <div className="flex flex-col sm:flex-row sm:justify-center gap-4 text-sm text-gray-600">
            <div className="flex items-start gap-2">
              <strong className="text-foreground">Partnerships:</strong>
              <span>Collaborative programs and streamlined admissions.</span>
            </div>
            <div className="flex items-start gap-2">
              <strong className="text-foreground">Outcomes:</strong>
              <span>Scholarships, visa support, and career guidance for students.</span>
            </div>
          </div>
        </div>

        <div
          ref={marqueeRef}
          className="relative w-full overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <style>{`
            .scrollbar-hide {
              -ms-overflow-style: none;
              scrollbar-width: none;
            }
            .scrollbar-hide::-webkit-scrollbar {
              display: none;
            }
          `}</style>

          <div className="flex gap-3 w-max pb-2">
            {marqueeUniversities.map((uni, index) => (
              <div key={index} className="flex-shrink-0 w-56 select-none">
                <Card className="overflow-hidden h-64 group cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 border-0 bg-white dark:bg-slate-900">
                  <div className="relative w-full h-full">
                    <Image
                      src={uni.image || "/placeholder.svg"}
                      alt={uni.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-4">
                      <h3 className="font-bold text-sm text-white line-clamp-2 mb-1">{uni.name}</h3>
                      <p className="text-xs text-white/80 line-clamp-1">{uni.description}</p>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 max-w-3xl mx-auto">These are a selection of our partner institutions — scroll to explore. Want help choosing the right university? <a href="#contact" className="inline-flex items-center px-3 py-1 rounded-md bg-gray-100 text-gray-700 text-sm font-medium hover:bg-gray-200">Get in touch</a> for a free consultation.</p>
        </div>
      </div>
    </section>
  )
}
