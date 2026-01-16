"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function BathHardwarePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/lealta-building-supplies-132.jpg"
        imageAlt="Modern bathroom with luxury fixtures"
        title={
          <>
            BATHROOM HARDWARE FOR YOUR
            <br />
            LETHBRIDGE HOME
          </>
        }
      />

      {/* Intro Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed">
            <p>
              Does your bathroom need a makeover? Are you putting in a new en-suite? Lealta Building Supplies offers a
              variety of options to keep your bathroom functional and stylish. Whether you want a sleek classic look or
              that funky, modern appeal, we stock something that will suit you, from faucets, tub showers, handle kits,
              and more. We supply style that will suit you, from bath sets to faucets and more.
            </p>
          </div>
        </div>
      </section>

      {/* Toymore Brand Section */}
      <section className="py-16 px-4 bg-[#a61827]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[400px]">
              <Image
                src="/modern-white-bathroom-towel-bars-robe-hooks.jpg"
                alt="Bathroom with Toymore hardware"
                fill
                className="object-cover border-8 border-white"
              />
            </div>
            <div className="text-white">
              <p className="text-lg mb-4 leading-relaxed">
                <span className="font-bold">
                  Our first brand,{" "}
                  <Link
                    href="https://www.taymor.com/en/products/type/bathware/market/residential"
                    className="hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Taymor®
                  </Link>
                </span>
                , offers a wide variety of bathroom hardware, including the following:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-2 text-lg">
                  <li>• Towel bars</li>
                  <li>• Bath sets</li>
                  <li>• Single/double robe hooks</li>
                </ul>
                <ul className="space-y-2 text-lg">
                  <li>• Towel rings</li>
                  <li>• Paper and towel holders</li>
                  <li>• And more!</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pfister Brand Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-neutral-700 text-lg mb-4 leading-relaxed">
                Don't see what you need? Lealta Building Supplies also offers several products from{" "}
                <Link
                  href="https://www.pfisterfaucets.com/"
                  className="font-bold text-[#a61827] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pfister®
                </Link>
                , such as:
              </p>
              <ul className="space-y-2 text-lg">
                <li>
                  •{" "}
                  <Link
                    href="https://www.pfisterfaucets.com/bathroom/category/bathroom-faucets"
                    className="text-[#a61827] font-bold hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Bath faucets
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link
                    href="https://www.pfisterfaucets.com/bathroom"
                    className="text-[#a61827] font-bold hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Shower components
                  </Link>
                </li>
                <li className="text-neutral-700">• Bathroom hardware</li>
              </ul>
              <p className="text-neutral-700 text-lg mt-6 leading-relaxed">
                <Link href="/contact" className="font-bold text-[#a61827] hover:underline">
                  Contact us today
                </Link>
                . We are proud to offer fine, reliable products that you can depend on.
              </p>
            </div>
            <div className="relative h-[400px]">
              <Image
                src="/modern-bathroom-vanity-black-faucet-white-sink.jpg"
                alt="Pfister bathroom fixtures"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 px-4 bg-neutral-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>
              <p className="text-lg mb-6 leading-relaxed font-bold">
                Lealta Building Supplies is your go-to local hardware and building supply store for the following
                reasons:
              </p>
              <ul className="space-y-3 text-lg leading-relaxed">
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
              <p className="text-lg mt-6 leading-relaxed">
                <Link href="/contact" className="font-bold hover:underline">
                  Get in touch
                </Link>{" "}
                with us now to learn more about our services.
              </p>
            </div>
            <div className="relative h-[500px]">
              <Image
                src="/modern-bathroom-shower-head-fixtures-chrome.jpg"
                alt="Bathroom shower fixtures"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-[400px]">
              <Image
                src="/modern-bathroom-glass-shower-enclosure-wooden-acce.jpg"
                alt="Modern bathroom design"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">BATH HARDWARE SUPPLIES</h2>
              <p className="text-neutral-700 text-lg mb-6 leading-relaxed">
                We provide a variety of options to keep your bathroom functional and stylish.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8 py-6 text-lg">Call Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
