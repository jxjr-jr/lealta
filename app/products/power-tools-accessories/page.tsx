"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function PowerToolsAccessoriesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section - Updated to use new Makita display wall image */}
      <PageHero
        imageSrc="/Lealta_Building_Supplies_145.jpg"
        imageAlt="Power tools and accessories wall display"
        title="POWER TOOLS, HAND TOOLS, & ACCESSORIES IN LETHBRIDGE FOR YOUR HOME IMPROVEMENT PROJECT"
      />

      {/* Introduction Section */}
      <section className="py-12 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <p className="text-center text-neutral-600 text-lg leading-relaxed">
            You've gotten the supplies to make your dream home. Now you need the tools. Lealta Building Supplies is your
            one-stop shop for your home repairs and installations in Lethbridge, stocking everything from cordless tools
            to job site safety and gear. We've got you covered.
          </p>
        </div>
      </section>

      {/* Makita Section - Updated to use new Makita circular saws image */}
      <section className="py-16 px-4" style={{ backgroundColor: "#a61827" }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image src="/Makita-power-tools.jpg" alt="Makita Power Tools" fill className="object-cover" />
            </div>
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8">Makita® Power Tools and Accessories</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-lg">
                  <li>• Cordless tools</li>
                  <li>• Pneumatic tools</li>
                  <li>• Multi tool accessories</li>
                  <li>• Flashing & worksite lights</li>
                </ul>
                <ul className="space-y-3 text-lg">
                  <li>• Electrical tools</li>
                  <li>• Outdoor power equipment</li>
                  <li>• Laser distance measurers</li>
                  <li>• Accessory bit kits</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trade-A-Blade Section - Updated to use new blades and saws wall display image */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-neutral-900">Trade-A-Blade™</h2>
              <ul className="space-y-3 text-lg text-neutral-700">
                <li>• Saw blades, including professional and industrial</li>
                <li>• Diamond blades</li>
                <li>• Diamond hole saws</li>
                <li>• Diamond HD hole saws</li>
                <li>• M42 bi-metal hole saws</li>
                <li>• M42 thin-wall hole saws</li>
                <li>• And more!</li>
              </ul>
            </div>
            <div className="relative h-96">
              <Image src="/Blades-and-saws.jpg" alt="Trade-A-Blade Wall Display" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Irwin Section - Updated to use new Vise-Grip hand tools image */}
      <section className="py-16 px-4" style={{ backgroundColor: "#a61827" }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image src="/Makita-power-tools-vise-grip.png" alt="Irwin Hand Tools" fill className="object-cover" />
            </div>
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8">Irwin®</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-lg">
                  <li>• Chisels</li>
                  <li>• Drill bits</li>
                  <li>• Handsaws</li>
                </ul>
                <ul className="space-y-3 text-lg">
                  <li>• Clamps</li>
                  <li>• Hammers</li>
                  <li>• And more!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Milwaukee Section - Updated to use new Milwaukee retail display image */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-8 text-neutral-900">Milwaukee®</h2>
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <ul className="space-y-3 text-lg text-neutral-700">
                  <li>• Power tools</li>
                  <li>• Lighting</li>
                  <li>• Work gear</li>
                  <li>• Accessories</li>
                  <li>• And more!</li>
                </ul>
                <ul className="space-y-3 text-lg text-neutral-700">
                  <li>• Hand tools</li>
                  <li>• Storage</li>
                  <li>• Instruments</li>
                  <li>• ON-KEY</li>
                </ul>
              </div>
              <p className="text-neutral-600 text-lg">
                <Link href="/contact" className="font-bold text-[#a61827] hover:underline">
                  Contact us
                </Link>{" "}
                today for special orders.
              </p>
            </div>
            <div className="relative h-96">
              <Image
                src="/Milwaukee-power-and-hand-tools.jpg"
                alt="Milwaukee Tools Display"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 px-4 bg-neutral-900">
        <div className="container mx-auto max-w-6xl">
          <div className="text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>
            <p className="text-lg mb-6 leading-relaxed">
              Lealta Building Supplies is your go-to local hardware and building supply store for the following reasons:
            </p>
            <ul className="space-y-3 text-lg">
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
            <p className="mt-6 text-lg">
              <Link href="/contact" className="font-bold hover:underline">
                Get in touch
              </Link>{" "}
              with us now to learn more about our services.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-neutral-800">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-96">
              <Image src="/worker-using-power-tools.jpg" alt="Worker using power tools" fill className="object-cover" />
            </div>
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">POWER TOOLS, HAND TOOLS & MORE</h2>
              <p className="text-lg mb-8 leading-relaxed">
                We are your one-stop-shop for home improvement tools and accessories.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8 py-6 text-lg">
                  Reach Out to Us
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
