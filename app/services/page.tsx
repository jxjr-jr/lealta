"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { ArrowUp } from "lucide-react"
import Image from "next/image"

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/Lealta_22.jpg"
        imageAlt="Warehouse staff helping customers"
        title="DELIVERING BUILDING MATERIALS TO LETHBRIDGE AND SURROUNDING AREAS"
      />

      {/* Main Content */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="prose prose-lg max-w-none">
            <p className="text-neutral-700 leading-relaxed mb-6">
              We are proud to offer a number of services at Lealta Building Supplies to help you on your home renovation
              project. Do you need a product that you don't see on the floor or on our website? We will do our utmost to
              find the product and see if we can order it to our store for you. We also specialize in delivering
              building materials to Lethbridge and the surrounding communities.
            </p>

            <h2 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-6">
              When you come into Lealta Building Supplies, we are able to offer quotes on all our services, including:
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <ul className="space-y-2">
                <li className="text-neutral-700 flex items-start">
                  <span className="text-[#a61827] mr-2">•</span>
                  Finishing & framing quotes
                </li>
                <li className="text-neutral-700 flex items-start">
                  <span className="text-[#a61827] mr-2">•</span>
                  Deck quotes
                </li>
              </ul>
              <ul className="space-y-2">
                <li className="text-neutral-700 flex items-start">
                  <span className="text-[#a61827] mr-2">•</span>
                  Railing quotes
                </li>
                <li className="text-neutral-700 flex items-start">
                  <span className="text-[#a61827] mr-2">•</span>
                  Window quotes
                </li>
              </ul>
            </div>

            <p className="text-neutral-700 leading-relaxed mb-6">
              When you need advice on what to buy, our friendly, knowledgeable staff brings their years of experience to
              your project. We work with you one-on-one to help guide you to the correct materials that your house needs
              while matching your unique style. You'll be spoiled for choice among our wide variety of brands!
            </p>

            <p className="text-neutral-700 leading-relaxed">
              <a href="/contact" className="text-[#a61827] font-semibold hover:underline">
                Contact us today
              </a>{" "}
              with any questions you may have or have your building materials delivered!
            </p>
          </div>
        </div>
      </section>

      {/* Team Photo and Quote Section */}
      <section className="bg-neutral-50 py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Team Photo */}
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/lealta-building-supplies-149.jpg"
                alt="Lealta Building Supplies storefront with team and delivery trucks"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>

            {/* Quote Section */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-6">NEED A QUOTE?</h2>
              <p className="text-neutral-700 text-lg mb-8">We can provide one for you!</p>
              <a
                href="/contact"
                className="inline-block bg-[#a61827] text-white px-8 py-3 rounded font-semibold hover:bg-[#8a1420] transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll to Top Button */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-8 right-8 bg-neutral-800 text-white p-3 rounded-full shadow-lg hover:bg-neutral-700 transition-colors"
        aria-label="Scroll to top"
      >
        <ArrowUp className="h-6 w-6" />
      </button>

      <Footer />
    </div>
  )
}
