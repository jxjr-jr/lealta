"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function SidingRoofingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/lealta-building-supplies-100.jpg"
        imageAlt="Modern house with siding and roofing"
        title={
          <>
            SHINGLES, SOFFIT, AND SIDING FOR
            <br />
            LETHBRIDGE HOMES
          </>
        }
      />

      {/* Introduction Text */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-neutral-700 text-lg leading-relaxed">
            Wanting to make your home the talk of the neighborhood? Lealta Building Supplies provides siding and roofing
            products from several respected brands. Need a special order? We can help!
          </p>
        </div>
      </section>

      {/* Allura Section */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Images */}
            <div className="grid grid-cols-1 gap-4">
              <div className="relative h-64">
                <Image
                  src="/modern-house-with-siding.jpg"
                  alt="Modern house with Allura siding"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative h-64">
                <Image
                  src="/house-with-new-siding-installation.jpg"
                  alt="House with new siding installation"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">ALLURA™: ADVANCED TECHNOLOGY IN FIBRE CEMENT</h2>
              <p className="mb-6 text-lg leading-relaxed">
                These{" "}
                <Link href="https://allurausa.com/products" className="font-bold hover:underline">
                  cement fibre siding products
                </Link>{" "}
                are all highly sustainable and environmentally conscious. Allura™ offers all its products in several
                different colours.
              </p>
              <ul className="space-y-4 text-base leading-relaxed">
                <li>
                  <Link href="https://allurausa.com/products/lap-siding/" className="font-bold hover:underline">
                    Lap Siding:
                  </Link>{" "}
                  Offered in both traditional and smooth lap, this product is both sustainable and durable. This cement
                  fibre siding is tested extensively for frost resistance, water absorption, and more. When you want
                  siding that is virtually maintenance-free, choose this lap siding for your home.
                </li>
                <li>
                  <Link href="https://allurausa.com/products/panels/" className="font-bold hover:underline">
                    Panel Siding:
                  </Link>{" "}
                  Available in a number of different textures such as stucco, traditional, and smooth, Allura™'s panel
                  siding is Class A fire-rated and resists the damaging effects of UV rays. Like all their products,
                  this one keeps the environment in mind.
                </li>
                <li>
                  <Link href="https://allurausa.com/products/multishake/" className="font-bold hover:underline">
                    Shingles & Shakes:
                  </Link>{" "}
                  Shake up your home with the beautiful wood appearance of these shingles and shakes. Coming in varying
                  sizes and shapes, these singles and shakes will keep your home beautiful and weather-resistant.
                </li>
                <li>
                  <Link href="https://allurausa.com/products/trim/" className="font-bold hover:underline">
                    Trim:
                  </Link>{" "}
                  Allura™'s selection of fibre cement trim keeps rot, warping, and splintering far from your home.
                  Plycem Trim is a favourite of builders and homeowners alike.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Celect Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
            CELECT®: CELLULAR COMPOSITE SIDING BY ROYAL
          </h2>
          <p className="text-neutral-700 leading-relaxed mb-6">
            Celect® prides itself on being what real wood aspires to be. Without the maintenance that wood siding
            demands, this classy, imitation wood siding option keeps your home looking warm and inviting. And better
            still, each type of siding, trim, moulding, shutter, and their accessories come in several{" "}
            <Link
              href="https://www.westlakeroyalbuildingproducts.com/siding-and-accessories/celect/celect-siding?profile=4125&color=885&exposure=4598&title=Lap+Siding"
              className="text-[#a61827] font-bold hover:underline"
            >
              different colours
            </Link>
            ! Our Celect® products include:
          </p>
          <h3 className="text-xl font-bold text-neutral-900 mb-4">Our Celect® products include:</h3>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <ul className="space-y-2 text-neutral-700">
              <li>• 4' clapboard</li>
              <li>• Board and batten</li>
              <li>• Trim and mouldings</li>
            </ul>
            <ul className="space-y-2 text-neutral-700">
              <li>• 7' clapboard</li>
              <li>• Shake</li>
              <li>• Shutters and accessories</li>
            </ul>
          </div>
          <p className="text-neutral-700 leading-relaxed">
            In addition to our siding products, we also offer asphalt shingles and metal roofing to our clients.{" "}
            <Link href="/contact" className="text-[#a61827] font-bold hover:underline">
              Contact us
            </Link>{" "}
            today.
          </p>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0">
          <Image
            src="/person-installing-siding-on-house.jpg"
            alt="Person installing siding"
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
            <p className="mt-8 text-lg">
              <Link href="/contact" className="font-bold hover:underline">
                Get in touch
              </Link>{" "}
              with us now to learn more about our services.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            {/* Image on left */}
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <Image
                src="/modern-house-exterior-with-outdoor-living-space-at.jpg"
                alt="Modern house with outdoor living space"
                fill
                className="object-cover"
              />
            </div>

            {/* Content on right */}
            <div className="flex flex-col justify-center">
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">SIDING AND ROOFING SOLUTIONS</h2>
              <p className="text-neutral-700 text-lg mb-8 leading-relaxed">
                Are you looking for siding and roofing supplies? We can help.
              </p>
              <div>
                <Link href="/contact">
                  <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white text-lg px-8 py-6">Call Us</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
