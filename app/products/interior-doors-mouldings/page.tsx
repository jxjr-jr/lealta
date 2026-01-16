"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function InteriorDoorsMouldingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/interior-doors-mouldings-hero.jpg"
        imageAlt="Interior doors and mouldings"
        title="INTERIOR DOORS FOR LETHBRIDGE AND THE SURROUNDING COMMUNITIES"
      />

      {/* Intro Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-neutral-700 leading-relaxed text-center max-w-4xl mx-auto">
            When selecting interior doors in Lethbridge and beyond, look no further than Lealta Building Supplies. We
            offer interior doors and corresponding accessories from a number of fine brands.
          </p>
        </div>
      </section>

      {/* Metrie Section - Red Background */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <Image
                src="/white-cabinet-with-stairs-interior-design.jpg"
                alt="Metrie Interior Design"
                width={400}
                height={500}
                className="mx-auto"
              />
            </div>

            {/* Content */}
            <div className="text-white">
              <p className="mb-6 leading-relaxed">
                Every room tells a story if you set the stage.{" "}
                <a
                  href="https://www.metrie.com/product-solutions/interior-doors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold hover:underline"
                >
                  Metrie™
                </a>{" "}
                helps create solutions that make it easier for consumers and buildings and design professionals to
                select, purchase and design interior mouldings and doors.
              </p>

              <h3 className="text-2xl font-bold mb-4">Choose from Metrie's many style options for your home:</h3>

              <ul className="space-y-2">
                <li>• Finishing collections</li>
                <li>• Option M</li>
                <li>• Metrie Complete</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Alliance Door Products Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="text-2xl font-bold mb-6">
                <a
                  href="https://www.alliancedoorproducts.com/ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  Alliance Door Products
                </a>{" "}
                offers a variety of{" "}
                <a
                  href="https://www.alliancedoorproducts.com/interior-doors/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  doors
                </a>
                , moulding, and trims, including:
              </h2>

              <ul className="space-y-2 text-neutral-700">
                <li>• Moulded and flush doors</li>
                <li>• Wood stile and rail doors</li>
                <li>• French doors</li>
              </ul>

              <p className="mt-6 text-neutral-700">
                Need door knobs, levers, proper padlocks, and more?{" "}
                <a
                  href="https://ca.weiserlock.com/error-pages/500?aspxerrorpath=/fr/home.aspx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] font-bold hover:underline"
                >
                  Weiser®
                </a>{" "}
                and{" "}
                <a
                  href="https://www.schlage.com/en/home.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] font-bold hover:underline"
                >
                  Schlage®
                </a>{" "}
                offer an excellent array of accessories to keep your door functional and secure.
              </p>

              <p className="mt-4 text-neutral-700">
                <Link href="/contact" className="text-[#a61827] font-bold hover:underline">
                  Contact us
                </Link>{" "}
                today to choose your interior door.
              </p>
            </div>

            {/* Image */}
            <div className="relative h-96">
              <Image
                src="/modern-bathroom-with-white-doors-and-wooden-vanity.jpg"
                alt="Modern bathroom with doors"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section - Dark Background */}
      <section className="py-16 px-4" style={{ backgroundColor: "#252525" }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white">
              <h2 className="text-3xl font-bold mb-6">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>

              <p className="mb-6 leading-relaxed font-bold">
                Lealta Building Supplies is your go-to local hardware and building supply store for the following
                reasons:
              </p>

              <ul className="space-y-2">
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

              <p className="mt-6 leading-relaxed">
                <Link href="/contact" className="font-bold hover:underline">
                  Get in touch
                </Link>{" "}
                with us now to learn more about our services.
              </p>
            </div>

            {/* Image */}
            <div className="relative h-[500px]">
              <Image src="/modern-door-handle-hardware-closeup.jpg" alt="Door hardware" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative h-96">
              <Image
                src="/white-interior-barn-door-modern-home.jpg"
                alt="Interior doors"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl font-bold mb-6 text-neutral-900">INTERIOR DOORS IN LETHBRIDGE</h2>

              <p className="text-neutral-700 mb-6 leading-relaxed">
                We offer interior doors and mouldings to meet your housing project needs.
              </p>

              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8 py-3">Call Us Today</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
