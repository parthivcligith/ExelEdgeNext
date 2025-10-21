"use client"
import { ContainerScroll } from "@/components/ui/container-scroll-animation"
import Image from "next/image"

export default function ScrollShowcase() {
  return (
    <div className="flex flex-col overflow-hidden pb-20 pt-20">
      <ContainerScroll
        titleComponent={
          <>
            <h1 className="text-4xl font-semibold text-black dark:text-white">
              Your Gateway to <br />
              <span className="text-4xl md:text-[6rem] font-bold mt-1 leading-none">Global Education</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mt-4 max-w-2xl">
              Expert guidance for studying abroad. We help you navigate admissions, visa processes, and find the perfect
              university match worldwide.
            </p>
          </>
        }
      >
        <div className="w-full h-full flex flex-col gap-6">
          <Image
            src="/graduation.jpg"
            alt="Students graduating"
            height={720}
            width={1400}
            className="mx-auto rounded-2xl object-cover h-96 w-full"
            draggable={false}
          />

          {/* University Partners Grid */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 px-4">
            <div className="flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg p-4 h-24">
              <Image src="/amity lgoo.png" alt="Amity University" height={80} width={120} className="object-contain" />
            </div>
            <div className="flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg p-4 h-24">
              <Image src="/christlogo.png" alt="Christ University" height={80} width={120} className="object-contain" />
            </div>
            <div className="flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg p-4 h-24">
              <Image src="/lpu.png" alt="LPU" height={80} width={120} className="object-contain" />
            </div>
            <div className="flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg p-4 h-24">
              <Image src="/srmlogo.jpg" alt="SRM University" height={80} width={120} className="object-contain" />
            </div>
            <div className="flex items-center justify-center bg-white dark:bg-gray-800 rounded-lg p-4 h-24">
              <Image src="/vit logo.png" alt="VIT University" height={80} width={120} className="object-contain" />
            </div>
          </div>
        </div>
      </ContainerScroll>
    </div>
  )
}
