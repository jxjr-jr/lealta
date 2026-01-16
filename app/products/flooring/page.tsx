"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function FlooringPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/lealta-building-supplies-115.jpg"
        imageAlt="Superior-quality flooring in Lethbridge"
        title={
          <>
            SUPERIOR-QUALITY FLOORING
            <br />
            PRODUCTS IN LETHBRIDGE
          </>
        }
      />

      {/* Introduction Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <p className="text-neutral-700 leading-relaxed text-center max-w-4xl mx-auto">
            If you are planning to revamp your floor or lay a new floor, turn to Lethbridge's Lealta Building Supplies.
            We provide a wide range of vinyl flooring product for you to choose from.
          </p>
        </div>
      </section>

      {/* EasyStreet Section */}
      <section className="py-16 px-4" style={{ backgroundColor: "#a61827" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px]">
              <Image
                src="/luxury-vinyl-flooring-installation-in-modern-stair.jpg"
                alt="EasyStreet flooring"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>

            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">EASYSTREET</h2>

              <div className="space-y-4 leading-relaxed">
                <p>
                  Easystreet SPC rigid luxury planks and tiles click together effortlessly and can be cut or shaped with
                  just a utility knife - no saws, glue or underlay needed.
                </p>

                <p>This particular flooring product has a lot of attractive features.</p>

                <p className="font-bold">Some of them are:</p>

                <ul className="space-y-2 ml-6 list-disc">
                  <li>Drop lock system</li>
                  <li>Fits together easily and features an easy-to-clean, waterproof embossed finish</li>
                  <li>
                    Highly dent, scratch, and stain-resistant when installed as directed, and can stand up to even the
                    most severe stress and traffic
                  </li>
                  <li>Creates a soft cushioned floor</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Easyway Planks Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">EASYWAY PLANKS</h2>

              <div className="space-y-4 text-neutral-700 leading-relaxed">
                <p>
                  Easyway planks are dry-fix vinyl flooring. This type of flooring is easy to install and doesn't
                  require a gluing or sticking process.
                </p>

                <p className="font-bold">Some of the features of Easyway planks are:</p>

                <ul className="space-y-2 ml-6 list-disc">
                  <li>Ceramic finish 4 sided bevel edge profile</li>
                  <li>Wood texture matte finish</li>
                  <li>Embedded fiberglass stabilizer layer</li>
                  <li>Long plank design</li>
                  <li>Non-slip back design to anchor the planks to the subfloor</li>
                  <li>100% virgin PVC materials for safety and stability</li>
                  <li>100% free of VOCs or phthalates</li>
                </ul>
              </div>
            </div>

            <div className="relative h-[500px]">
              <Image
                src="/vinyl-plank-flooring-in-modern-room.jpg"
                alt="Easyway planks"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Lealta Section */}
      <section className="py-16 px-4" style={{ backgroundColor: "#252525" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>

              <div className="space-y-4 leading-relaxed">
                <p className="font-bold">
                  Lealta Building Supplies is your go-to local hardware and building supply store for the following
                  reasons:
                </p>

                <ul className="space-y-2 ml-6 list-disc">
                  <li>Locally owned and operated for 60+ years</li>
                  <li>Can find and order almost anything!</li>
                  <li>Best of Best Lethbridge year over year</li>
                  <li>Delivery available</li>
                  <li>Can provide quotes for your home renovations</li>
                  <li>Can recommend preferred contractors we trust and work with</li>
                  <li>Customer focus, one on one support with SMART recommendations</li>
                  <li>Supply choice for local home owners and contractors alike</li>
                  <li>Supports local community groups</li>
                </ul>

                <p>
                  <Link href="/contact" className="font-bold hover:underline">
                    Get in touch
                  </Link>{" "}
                  with us now to learn more about our services.
                </p>
              </div>
            </div>

            <div className="relative h-[500px]">
              <Image
                src="/beautiful-hardwood-flooring-in-modern-home.jpg"
                alt="Modern interior with flooring"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Flooring Products CTA Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px]">
              <Image
                src="/modern-living-room-with-vinyl-flooring.jpg"
                alt="Flooring products"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>

            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">FLOORING PRODUCTS</h2>

              <p className="text-neutral-700 leading-relaxed mb-6">
                Revamp your houses with our attractive flooring products.
              </p>

              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white">Call Us Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
