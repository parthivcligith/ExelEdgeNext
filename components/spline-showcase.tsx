"use client"

import type React from "react"
import { GlowingEffect } from "@/components/ui/glowing-effect"
import { SplineScene } from "@/components/ui/spline-scene"
import { Spotlight } from "@/components/ui/spotlight"
import { Card } from "@/components/ui/card"
import { Lightbulb, Users, Target, Zap, Award } from "lucide-react"

export default function SplineShowcase() {
  return (
    <section className="py-20 px-4 md:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">Experience Interactive Excellence</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover how our educational consultancy transforms student futures through personalized guidance and global
            opportunities
          </p>
        </div>

        <Card className="w-full h-[500px] bg-black/[0.96] relative overflow-hidden mb-16 rounded-lg border border-gray-200">
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

          <div className="flex h-full">
            {/* Left content */}
            <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
              <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                Interactive Learning Experience
              </h1>
              <p className="mt-4 text-neutral-300 max-w-lg">
                Explore our consultancy services and success stories. Bring your educational journey to life with
                beautiful 3D visualization of our global network and opportunities.
              </p>
            </div>

            {/* Right content - 3D Spline Scene */}
            <div className="flex-1 relative">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>

        <div className="mb-16">
          <GlowingEffectGrid />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Global Reach Card */}
          <div className="rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
              <span className="text-white text-xl">🌍</span>
            </div>
            <h4 className="text-xl font-bold text-black mb-2">Global Reach</h4>
            <p className="text-gray-600">Access 150+ universities across the world</p>
          </div>

          {/* Expert Guidance Card */}
          <div className="rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
              <span className="text-white text-xl">🎓</span>
            </div>
            <h4 className="text-xl font-bold text-black mb-2">Expert Guidance</h4>
            <p className="text-gray-600">11+ years of experience guiding students</p>
          </div>

          {/* Success Stories Card */}
          <div className="rounded-lg border border-gray-200 hover:shadow-lg transition-all duration-300 p-6">
            <div className="w-12 h-12 bg-black rounded-lg flex items-center justify-center mb-4">
              <span className="text-white text-xl">✨</span>
            </div>
            <h4 className="text-xl font-bold text-black mb-2">Success Stories</h4>
            <p className="text-gray-600">3200+ students placed in top universities</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function GlowingEffectGrid() {
  return (
    <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
      <GridItem
        area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
        icon={<Lightbulb className="h-4 w-4" />}
        title="Personalized Guidance"
        description="Tailored counseling sessions designed to match your academic goals with the perfect university fit."
      />
      <GridItem
        area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
        icon={<Users className="h-4 w-4" />}
        title="Expert Consultants"
        description="Our team of experienced education consultants with 11+ years of proven track record."
      />
      <GridItem
        area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
        icon={<Target className="h-4 w-4" />}
        title="Strategic Planning"
        description="Comprehensive roadmap from application to admission with step-by-step support."
      />
      <GridItem
        area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
        icon={<Zap className="h-4 w-4" />}
        title="Fast-Track Process"
        description="Accelerated application timelines with priority processing for qualified candidates."
      />
      <GridItem
        area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
        icon={<Award className="h-4 w-4" />}
        title="Proven Success Rate"
        description="3200+ students successfully placed in top-tier universities worldwide with scholarships."
      />
    </ul>
  )
}

interface GridItemProps {
  area: string
  icon: React.ReactNode
  title: string
  description: React.ReactNode
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={`min-h-[14rem] list-none ${area}`}>
      <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
        <GlowingEffect spread={40} glow={true} disabled={false} proximity={64} inactiveZone={0.01} borderWidth={3} />
        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] bg-background p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-6">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted p-2">{icon}</div>
            <div className="space-y-3">
              <h3 className="pt-0.5 text-xl leading-[1.375rem] font-semibold font-sans tracking-[-0.04em] md:text-2xl md:leading-[1.875rem] text-balance text-foreground">
                {title}
              </h3>
              <h2 className="[&_b]:md:font-semibold [&_strong]:md:font-semibold font-sans text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-muted-foreground">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}
