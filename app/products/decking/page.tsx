"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import Link from "next/link"

export default function DeckingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <PageHero
        imageSrc="/images/bgimage.jpg"
        imageAlt="Outdoor deck with furniture"
        title="WE SUPPLY DECKING TO LETHBRIDGE AND THE SURROUNDING AREA"
      />

      {/* Introduction Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-neutral-600 text-center leading-relaxed max-w-4xl mx-auto">
            At Lealta Building Supplies, we provide the decking materials needed to complete your new deck. Whether you
            are planning a family BBQ or just looking forward to a nice relaxing evening, we can help you build the deck
            of your dreams.
          </p>
        </div>
      </section>

      {/* Product Showcase Section - Red Background */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Images Column */}
            <div className="space-y-6">
              <div className="relative h-80 w-full">
                <Image
                  src="/modern-deck-with-pergola-and-patio-furniture.jpg"
                  alt="Traditional wooden deck with outdoor furniture"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-80 w-full">
                <Image
                  src="/modern-deck-with-outdoor-living-space.jpg"
                  alt="Modern deck with pergola"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content Column */}
            <div className="text-white">
              <h2 className="text-2xl lg:text-3xl font-bold mb-8">
                We offer the following types of decking from Trex®:
              </h2>
              <ul className="space-y-3 text-lg mb-8">
                <li>
                  •{" "}
                  <a
                    href="https://www.trex.com/products/decking/transcend/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Trex Transcend® Composite Decking
                  </a>
                </li>
                <li>
                  •{" "}
                  <a
                    href="https://www.trex.com/products/decking/enhance/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Trex Enhance® Composite Decking
                  </a>
                </li>
                <li>
                  •{" "}
                  <a
                    href="https://www.trex.com/products/decking/select/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Trex Select® Composite Decking
                  </a>
                </li>
                <li>• Fascia</li>
                <li>• Accessory Hardware</li>
                <li>• And more!</li>
              </ul>
              <p className="text-base leading-relaxed mb-6">
                Check out the colour selector and product information for each type of composite decking on the{" "}
                <a
                  href="https://www.trex.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  Trex® website
                </a>
                .
              </p>
              <p className="text-base leading-relaxed">
                Come into Lealta Building Supplies when you want to build your new deck. We will support you from start
                to finish and answer any questions you may have about our products.
              </p>
              <p className="text-base leading-relaxed mt-6">
                <Link href="/contact" className="font-bold hover:underline">
                  Contact us today
                </Link>{" "}
                to begin your decking project!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section - Dark Background */}
      <section className="py-16 px-4 bg-neutral-900 text-white relative">
        <div className="absolute inset-0 opacity-30">
          <Image src="/wooden-deck-patio-outdoor-living.jpg" alt="Background deck" fill className="object-cover" />
        </div>
        <div className="relative container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold mb-8">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>
          <p className="text-lg mb-8 leading-relaxed">
            Lealta Building Supplies is your go-to local hardware and building supply store for the following reasons:
          </p>
          <ul className="space-y-3 text-base leading-relaxed">
            <li>• Locally owned and operated for 60+ years</li>
            <li>• Can find and order almost anything!</li>
            <li>• Best of Best Lethbridge year over year</li>
            <li>• Delivery available</li>
            <li>• Can provide quotes for your home renovations</li>
            <li>• Can recommend preferred contractors we trust and work with</li>
            <li>• Customer focus: one on one support with SMART recommendations</li>
            <li>• Supply choice for local home owners and contractors alike</li>
            <li>• Supports local community groups</li>
          </ul>
          <p className="text-lg mt-8 leading-relaxed">
            <Link href="/contact" className="font-bold hover:underline">
              Get in touch
            </Link>{" "}
            with us now to learn more about our services.
          </p>
        </div>
      </section>

      {/* Decking Supplies CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 w-full">
              <Image
                src="/wooden-deck-building-materials-supplies-lumber-com.jpg"
                alt="Decking supplies and materials"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-white">
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">DECKING SUPPLIES</h2>
              <p className="text-neutral-600 leading-relaxed mb-8">
                We provide decking materials to transform the look and feel of your property.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8 py-6 text-lg">Get In Touch</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
