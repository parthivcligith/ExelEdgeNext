"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const [fading, setFading] = useState(false)

  useEffect(() => {
    let loaded = false
    const minDuration = 700
    const start = Date.now()

    const hide = () => {
      const elapsed = Date.now() - start
      const remaining = Math.max(0, minDuration - elapsed)
      setTimeout(() => {
        setFading(true)
        setTimeout(() => setVisible(false), 450)
      }, remaining)
    }

    if (document.readyState === "complete") {
      hide()
      loaded = true
    } else {
      const onLoad = () => {
        hide()
        loaded = true
      }
      window.addEventListener("load", onLoad)
      return () => {
        if (!loaded) window.removeEventListener("load", onLoad)
      }
    }
  }, [])

  if (!visible) return null

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Force black background */}
      <div className="absolute inset-0 bg-black" />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="w-50 h-50 rounded-lg bg-black p-2 flex items-center justify-center border border-white/10">
          {/* Ensure logo appears white regardless of original colors */}
          <div className="w-full h-full filter invert brightness-0 saturate-0 contrast-200">
            <Image src="/ExelEdge-removebg-preview.png" alt="logo" width={186} height={106} className="object-contain" />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <svg className="animate-spin w-8 h-8 text-white" viewBox="0 0 24 24">
            <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path
              className="opacity-100"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
          <span className="text-white text-sm font-medium">Welcome to ExelEdge Consultancy...</span>
        </div>
      </div>
    </div>
  )
}
