"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

interface HeroSlideshowProps {
  images: string[]
  title: string | React.ReactNode
}

export function HeroSlideshow({ images, title }: HeroSlideshowProps) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
    }, 5000) // Change image every 5 seconds

    return () => clearInterval(interval)
  }, [images.length])

  return (
    <section className="relative h-[400px] md:h-[500px] overflow-hidden">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 2 },
          }}
          className="absolute inset-0"
        >
          <Image
            src={images[currentIndex] || "/placeholder.svg"}
            alt={`Hero image ${currentIndex + 1}`}
            fill
            className="object-cover"
            priority={currentIndex === 0}
          />
        </motion.div>
      </AnimatePresence>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Title content */}
      <div className="relative h-full flex items-end justify-center pb-0 z-10">
        <div className="text-center text-white px-4">
          <div className="bg-[#a61827]/70 inline-block px-12 py-6">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-balance max-w-4xl">{title}</h1>
          </div>
        </div>
      </div>
    </section>
  )
}
