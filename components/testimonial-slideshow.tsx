"use client"

import { useEffect, useState } from "react"
import { Star } from "lucide-react"

interface Review {
  title: string
  text: string
  author: string
}

interface Slide {
  left: Review
  right: Review
}

const slides: Slide[] = [
  {
    left: {
      title: "Great Local Building Material Supplier",
      text: "Great local building material supplier. They helped me with my latest plans- garden boxes. Brought in steel (forma steel) from Fort Macloed for my project.",
      author: "Gordon V.",
    },
    right: {
      title: "Good Quality",
      text: "Very good local building supplies store. Good quality and very good prices.",
      author: "Serii G.",
    },
  },
  {
    left: {
      title: "So Refreshing",
      text: "A truely old fashioned kind of place. When you go in there it reminds you of a time when customer service was the norm in retail. This whole customer service thing has been lost in the big box store phenomenon. Thank you for providing knowledge and service. This is so refreshing!",
      author: "Tom I.",
    },
    right: {
      title: "Helpful Staff",
      text: "Great place. Helpful staff. Good selection and you don't have to drive all the way across town.",
      author: "Juice C.",
    },
  },
  {
    left: {
      title: "Knowledgeable",
      text: "Excellent. Very friendly, knowledgeable folks.",
      author: "Bob S.",
    },
    right: {
      title: "Great to Deal With",
      text: "Great customer service. They had the lumber I needed when everyone else was out. The yard person was great to deal with.",
      author: "Mitch.",
    },
  },
]

export function TestimonialSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0 absolute inset-0 pointer-events-none"
          }`}
        >
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left Review */}
            <div className="text-center">
              <h3 className="text-2xl lg:text-3xl font-bold text-neutral-700 mb-4">{slide.left.title}</h3>
              <p className="text-neutral-600 mb-6 leading-relaxed text-lg">{slide.left.text}</p>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-neutral-600 text-neutral-600" />
                ))}
              </div>
              <p className="text-neutral-600 text-lg">- {slide.left.author}</p>
            </div>

            {/* Right Review */}
            <div className="text-center">
              <h3 className="text-2xl lg:text-3xl font-bold text-neutral-700 mb-4">{slide.right.title}</h3>
              <p className="text-neutral-600 mb-6 leading-relaxed text-lg">{slide.right.text}</p>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-6 w-6 fill-neutral-600 text-neutral-600" />
                ))}
              </div>
              <p className="text-neutral-600 text-lg">- {slide.right.author}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
