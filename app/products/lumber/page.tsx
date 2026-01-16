"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function LumberPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/lealta-building-supplies-103.jpg"
        imageAlt="Lumber construction framing"
        title="YOUR SOURCE FOR LUMBER IN LETHBRIDGE"
      />

      {/* Main Content Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="prose prose-lg max-w-none text-subheading leading-relaxed space-y-4 mb-8">
            <p>
              Are you building a new house? Maybe you're looking to renovate or add an addition to your home? Lealta
              Building Supplies carries a wide variety of lumber for Lethbridge and the surrounding areas. We can
              support you with the completion of your home project. If you need help picking out what lumber would work
              best for your project, our team will be glad to point you in the right direction.
            </p>
          </div>

          <div className="mb-12">
            <h3 className="text-xl font-bold text-neutral-900 mb-4">Our lumber selection includes:</h3>
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-3">
              <ul className="space-y-3 text-subheading">
                <li>• Spruce sheathing</li>
                <li>• Pressure-treated boards</li>
              </ul>
              <ul className="space-y-3 text-subheading">
                <li>• Fir sheathing</li>
                <li>• All weather boards</li>
              </ul>
              <ul className="space-y-3 text-subheading">
                <li>• OSB sheathing</li>
                <li>• Trusses</li>
              </ul>
              <ul className="space-y-3 text-subheading">
                <li>• Spruce boards</li>
                <li>• LVL beams</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Red Section with Image */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-96">
              <Image
                src="/carpenter-measuring-lumber.jpg"
                alt="Carpenter working with lumber"
                fill
                className="object-cover"
              />
            </div>
            <div className="text-white">
              <h2 className="text-2xl lg:text-3xl font-bold mb-6">
                You can apply these different types of lumber to the following projects:
              </h2>
              <ul className="space-y-2 text-lg leading-relaxed">
                <li>• Home builds</li>
                <li>• Decks</li>
                <li>• Fences</li>
                <li>• Sheds</li>
                <li>• Garages</li>
              </ul>
              <p className="mt-6 text-lg leading-relaxed">
                We place and deliver special orders.{" "}
                <Link href="/contact" className="font-bold hover:underline">
                  Contact us
                </Link>{" "}
                for more information.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 px-4 bg-black text-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold mb-8">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>

          <div className="mb-8">
            <p className="text-lg leading-relaxed mb-4">
              Lealta Building Supplies is your go-to local hardware and building supply store for the following reasons:
            </p>
          </div>

          <ul className="space-y-3 text-lg leading-relaxed mb-8">
            <li>• Locally owned and operated for 60+ years</li>
            <li>• Can find and order almost anything!</li>
            <li>• Best of Best Lethbridge year over year</li>
            <li>• Delivery available</li>
            <li>• Can provide quotes for your home renovations</li>
            <li>• Can recommend preferred contractors we trust and work with</li>
            <li>• Customer focus, one on one support with SMART recommendations</li>
            <li>• Supply choice for local home owners and contractors alike</li>
            <li>• Supports local community groups</li>
          </ul>

          <p className="text-lg leading-relaxed">
            <Link href="/contact" className="font-bold hover:underline">
              Get in touch
            </Link>{" "}
            with us now to learn more about our services.
          </p>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch shadow-lg">
            <div className="relative h-96 lg:h-auto min-h-[400px]">
              <Image src="/lumber-flooring-wood-texture.jpg" alt="Lumber supply" fill className="object-cover" />
            </div>
            <div className="bg-neutral-100 p-12 flex flex-col justify-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-4">LUMBER SUPPLY SOLUTIONS</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed text-lg">
                We offer quality lumber for your dream projects.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8 py-6 text-lg">Talk to Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
