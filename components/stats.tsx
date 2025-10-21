"use client"

import { ScrollAnimation, CounterAnimation } from "@/components/scroll-animation"
import { Globe, Users, MapPin, CheckCircle, Star, Award } from "lucide-react"

export default function Stats() {
  const stats = [
    { number: 11, label: "Years of Experience", suffix: "+", icon: Star },
    { number: 3200, label: "Successful Students", suffix: "+", icon: Users },
    { number: 150, label: "Partner Universities", suffix: "+", icon: MapPin },
    { number: 15, label: "Countries Represented", suffix: "+", icon: Globe },
    { number: 4800, label: "Visa Approvals", suffix: "+", icon: CheckCircle },
    { number: 120, label: "Scholarships Awarded", suffix: "+", icon: Award },
  ]

  return (
    <section id="experience" className="relative py-16 sm:py-24">
      {/* Decorative gradient shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-32 -top-20 w-96 h-96 bg-gradient-to-br from-indigo-100 to-transparent rounded-full opacity-30 blur-3xl" />
        <div className="absolute -right-32 -bottom-20 w-80 h-80 bg-gradient-to-tr from-pink-100 to-transparent rounded-full opacity-30 blur-3xl" />
      </div>

      <div className="section-container relative">
        <ScrollAnimation>
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Trusted Results, Global Reach</h2>
            <p className="mt-3 text-gray-600">We combine years of experience with strong university partnerships to help students achieve their goals.</p>
          </div>
        </ScrollAnimation>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <ScrollAnimation key={index} delay={index * 80}>
                <div className="bg-white/90 backdrop-blur-sm border border-gray-100 rounded-2xl p-5 text-center transform transition duration-300 hover:scale-105 hover:shadow-lg flex flex-col justify-center items-center h-44">
                  <div className="flex items-center justify-center mb-3">
                    <div className="p-2 rounded-full bg-black text-white">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-1">
                    <CounterAnimation end={stat.number} />
                    <span className="text-black ml-1">{stat.suffix}</span>
                  </div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              </ScrollAnimation>
            )
          })}
        </div>
      </div>
    </section>
  )
}
