"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function ExteriorDoorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/lealta-building-supplies-119.jpg"
        imageAlt="Beautiful exterior door"
        title={
          <>
            WELCOMING FRONT DOORS FOR YOUR
            <br />
            LETHBRIDGE HOME
          </>
        }
      />

      {/* Introduction Text */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-neutral-700 text-lg leading-relaxed">
            Getting an exterior door for your home? Want your guests to come through the front doors of your Lethbridge
            home feeling impressed? Come into Lealta Building Supplies to make a selection from our brands like All
            Weather, Madero, Kohltech and Loewen. Bring in your measurements and we'll find a door for your home!
          </p>
        </div>
      </section>

      {/* All Weather Section */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Images */}
            <div className="grid grid-cols-1 gap-4">
              <div className="relative h-64">
                <Image
                  src="/exterior-front-door-modern.jpg"
                  alt="Modern black exterior door"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64">
                <Image
                  src="/modern-red-front-door-exterior.jpg"
                  alt="White exterior door with glass"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">ALL WEATHER</h2>
              <p className="mb-6 text-lg leading-relaxed">
                <strong>
                  These doors are offered in a variety of styles and materials, including PVC, smooth fibreglass, steel,
                  wood, and woodgrain fibreglass.
                </strong>
              </p>
              <ul className="space-y-4 text-base leading-relaxed">
                <li>
                  <a
                    href="https://allweatherathome.ca/doors/front-entry-doors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Entry Doors:
                  </a>{" "}
                  Whether you want the rustic, traditional look of wood or the sleek, modern feel of steel for your
                  Lethbridge home, All Weather Windows has you covered with a wide array of entry doors.
                </li>
                <li>
                  <a
                    href="https://allweatherathome.ca/doors/series/french-doors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    French Doors:
                  </a>{" "}
                  Nothing beats the classic, stylish look of French doors. Make a true entrance by matching your choice
                  of grilles with the colour that best suits your home.
                </li>
                <li>
                  <a
                    href="https://allweatherathome.ca/doors/patio-doors/garden-doors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Garden Doors:
                  </a>{" "}
                  All Weather Windows' garden doors offer true simplicity to your home. Choose from three distinct
                  styles to give your home more by saying less.
                </li>
                <li>
                  <a
                    href="https://allweatherathome.ca/doors/patio-doors/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold hover:underline"
                  >
                    Patio Doors:
                  </a>{" "}
                  Step out onto your patio this summer with these fine doors that include great features such as a
                  security bar and kick locks.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Kohltech Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="relative h-96">
              <Image
                src="/beautiful-window-installation-modern-home.jpg"
                alt="Kohltech door installation"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">KOHLTECH</h2>
              <p className="text-neutral-700 leading-relaxed">
                Are you looking for stylish and economical options to make your dream entrance a reality? Steel and
                fibreglass entrances equip your home with enduring quality and energy efficiency. Steel entrances
                provide unparalleled strength giving you peace of mind and protection. If you're a homeowner, choose
                Kohltech today to experience the beauty of wood and the strength of steel. Our fibreglass remains the
                most advanced material for entryways.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Loewen Section */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Content */}
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">LOEWEN</h2>
              <p className="mb-6 leading-relaxed">
                Enhance the look of your home with Loewen's seamless blend of quality-assured materials and
                sophisticated engineering. All our products go through various tests to provide you with the most
                creative and precise architectural designs. Our doors and windows are specially crafted to suit your
                residential architecture.
              </p>
              <p className="leading-relaxed">
                Don't see what you're looking for? We offer special orders.{" "}
                <Link href="/contact" className="font-bold hover:underline">
                  Contact us.
                </Link>
              </p>
            </div>

            <div className="relative h-96">
              <Image
                src="/loewen-interior-patio-doors.jpg"
                alt="Loewen doors and windows interior view"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0">
          <Image
            src="/modern-house-exterior-with-outdoor-living-space-at.jpg"
            alt="Modern house exterior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative container mx-auto max-w-4xl">
          <div className="text-white">
            <h2 className="text-3xl lg:text-4xl font-bold mb-8">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>
            <p className="text-lg mb-8 leading-relaxed">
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
            <div className="mt-8">
              <Link href="/contact" className="font-bold text-lg hover:underline">
                Get in touch
              </Link>
              <span className="text-lg ml-3">with us now to learn more about our services.</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Image */}
            <div className="relative h-96">
              <Image src="/exterior-door-modern-home.jpg" alt="Modern exterior door" fill className="object-cover" />
            </div>

            {/* Content */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">TOP-QUALITY EXTERIOR DOORS</h2>
              <p className="text-neutral-700 text-lg mb-8 leading-relaxed">
                You can rely on us to supply exterior doors that are durable and stylish.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white text-lg px-8 py-6">Call Us Now</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
