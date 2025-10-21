"use client"

import Image from "next/image"

const universities = [
  {
    name: "SRM University",
    description: "Leading institution in India",
    logo: "/srmlogo.jpg",
  },
  {
    name: "Amity University",
    description: "Global education excellence",
    logo: "/amity lgoo.png",
  },
  {
    name: "Vellore Institute of Technology",
    description: "Premier technical education",
    logo: "/vit logo.png",
  },
  {
    name: "Christ University",
    description: "Excellence in academics",
    logo: "/christlogo.png",
  },
  {
    name: "Delhi University",
    description: "Premier public university",
    logo: "/placeholder-logo.svg",
  },
  {
    name: "IIT Delhi",
    description: "Top engineering institute",
    logo: "/placeholder-logo.svg",
  },
  {
    name: "BITS Pilani",
    description: "Excellence in technology",
    logo: "/placeholder-logo.svg",
  },
  {
    name: "Manipal University",
    description: "Global education leader",
    logo: "/placeholder-logo.svg",
  },
  {
    name: "Symbiosis University",
    description: "Innovation and excellence",
    logo: "/placeholder-logo.svg",
  },
  {
    name: "Ashoka University",
    description: "Liberal arts excellence",
    logo: "/placeholder-logo.svg",
  },
]

export default function UniversitiesMarquee() {
  return (
    <section id="universities" className="py-20 sm:py-32 bg-secondary/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-foreground">
            Unlock Access to Prestigious Universities Worldwide
          </h2>
          <p className="text-lg text-foreground/60 max-w-2xl mx-auto">
            Partner with leading institutions across the globe
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <style>{`
            @keyframes marquee {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            
            .marquee-container {
              display: flex;
              animation: marquee 40s linear infinite;
              gap: 1.5rem;
            }
            
            .marquee-container:hover {
              animation-play-state: paused;
            }
            
            .marquee-item {
              flex-shrink: 0;
              width: 280px;
            }
          `}</style>

          <div className="marquee-container">
            {/* First set of universities */}
            {universities.map((uni, index) => (
              <div key={`first-${index}`} className="marquee-item">
                <div className="bg-white dark:bg-slate-900 rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full flex flex-col items-center text-center border border-gray-200 dark:border-slate-700">
                  <div className="w-24 h-24 rounded-lg bg-gray-100 dark:bg-slate-800 mb-4 flex items-center justify-center">
                    <Image
                      src={uni.logo || "/placeholder.svg"}
                      alt={uni.name}
                      width={100}
                      height={100}
                      className="object-contain max-h-20"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2 text-foreground line-clamp-2">{uni.name}</h3>
                  <p className="text-sm text-foreground/60">{uni.description}</p>
                </div>
              </div>
            ))}

            {/* Duplicate set for seamless loop */}
            {universities.map((uni, index) => (
              <div key={`second-${index}`} className="marquee-item">
                <div className="bg-white dark:bg-slate-900 rounded-lg p-6 shadow-md hover:shadow-lg transition-all duration-300 h-full flex flex-col items-center text-center border border-gray-200 dark:border-slate-700">
                  <div className="w-24 h-24 rounded-lg bg-gray-100 dark:bg-slate-800 mb-4 flex items-center justify-center">
                    <Image
                      src={uni.logo || "/placeholder.svg"}
                      alt={uni.name}
                      width={100}
                      height={100}
                      className="object-contain max-h-20"
                    />
                  </div>
                  <h3 className="font-bold text-base mb-2 text-foreground line-clamp-2">{uni.name}</h3>
                  <p className="text-sm text-foreground/60">{uni.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
