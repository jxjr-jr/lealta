import type React from "react"
import Image from "next/image"

interface PageHeroProps {
  imageSrc: string
  imageAlt: string
  title: string | React.ReactNode
}

export function PageHero({ imageSrc, imageAlt, title }: PageHeroProps) {
  return (
    <section className="relative h-[400px] md:h-[500px]">
      <Image src={imageSrc || "/placeholder.svg"} alt={imageAlt} fill className="object-cover" priority />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative h-full flex items-end justify-center pb-0">
        <div className="text-center text-white px-4">
          <div className="bg-[#a61827]/70 inline-block px-12 py-6">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-balance max-w-4xl">{title}</h1>
          </div>
        </div>
      </div>
    </section>
  )
}
