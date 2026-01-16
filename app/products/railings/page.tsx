"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function RailingsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/modern-black-metal-deck-railing-with-wood-decking-.jpg"
        imageAlt="Modern deck railing"
        title="RAILINGS FROM LETHBRIDGE AND BEYOND"
      />

      {/* Main Content Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed space-y-4 mb-12">
            <p>
              At Lealta Building Supplies, we supply two different types of railings to Lethbridge and the surrounding
              communities. The do-it-yourself pre-built railing systems from{" "}
              <a
                href="https://www.vistarailings.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold no-underline hover:underline"
                style={{ color: "#a61827" }}
              >
                Vista
              </a>{" "}
              are a great option used by homeowners and contractors alike. Contractors also make use of the Vista
              Aluminum railing. With our Vista computerized program, we can enter the dimensions of your deck and the
              program will supply us with a list of all the materials required to complete your project.
            </p>
          </div>

          {/* Vista Railing Section */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <div className="relative h-96">
              <Image
                src="/white-deck-railing-on-house-exterior.jpg"
                alt="Vista Railing"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="bg-[#a61827] text-white p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">Our Vista railing types are:</h2>
              <ul className="space-y-3 text-lg">
                <li>• Top and bottom rails</li>
                <li>• Pick-it package</li>
                <li>• Windwalls (glass)</li>
              </ul>
              <p className="mt-6 leading-relaxed">
                There are three types of pickets for your railing: either straight, wide, or windwall. Vista offers a
                wide array of{" "}
                <a
                  href="https://www.vistarailings.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline hover:opacity-80"
                >
                  colour and style options
                </a>{" "}
                to choose from.
              </p>
            </div>
          </div>

          {/* Trex Decking Section */}
          <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
            <div className="order-2 lg:order-1">
              <p className="text-neutral-700 mb-6 leading-relaxed text-lg">
                Our{" "}
                <a
                  href="https://www.trex.com/products/railing/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] font-semibold no-underline hover:underline"
                >
                  Trex<sup>®</sup> Decking
                </a>{" "}
                products are excellent options for your home. At Lealta, we are proud to offer a number of their
                products, including{" "}
                <a
                  href="https://www.trex.com/products/railing/accessories/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] font-semibold no-underline hover:underline"
                >
                  posts
                </a>{" "}
                and{" "}
                <a
                  href="https://www.trex.com/products/railing/ada-handrail/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] font-semibold no-underline hover:underline"
                >
                  handrails
                </a>
                , as well as{" "}
                <a
                  href="https://www.trex.com/products/railing/aluminum-gates/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] font-semibold no-underline hover:underline"
                >
                  gates
                </a>
                .
              </p>
              <p className="text-neutral-700 mb-6 leading-relaxed">
                Trex<sup>®</sup> offers several different colours for its products, allowing you to personalize the look
                of your home.
              </p>
              <h3 className="text-xl font-bold text-neutral-800 mb-4">
                Browse your options by selecting the colour and information for your desired product:
              </h3>
              <ul className="space-y-2 mb-6">
                <li>
                  <a
                    href="https://www.trex.com/products/railing/transcend/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a61827] font-semibold text-lg no-underline hover:underline"
                  >
                    • Trex Transcend<sup>®</sup> Railing
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.trex.com/products/railing/select/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a61827] font-semibold text-lg no-underline hover:underline"
                  >
                    • Trex Select<sup>®</sup> Railing
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.trex.com/products/railing/signature/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a61827] font-semibold text-lg no-underline hover:underline"
                  >
                    • Trex Signature™ Railing
                  </a>
                </li>
              </ul>
              <p className="text-[#a61827] font-bold text-lg">
                <Link href="/contact" className="no-underline hover:underline">
                  Contact us today
                </Link>{" "}
                <span className="text-neutral-700 font-normal">to place special orders!</span>
              </p>
            </div>
            <div className="order-1 lg:order-2 relative h-96">
              <Image
                src="/outdoor-deck-with-stairs-and-railing-modern-home.jpg"
                alt="Trex Decking"
                fill
                className="object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Lealta Section */}
      <section className="py-16 px-4 bg-neutral-900 text-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">WHY CHOOSE LEALTA BUILDING SUPPLIES?</h2>
          <p className="text-lg mb-8 font-bold leading-relaxed">
            Lealta Building Supplies is your go-to local hardware and building supply store for the following reasons:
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
          <p className="mt-8 text-lg leading-relaxed">
            <Link href="/contact" className="font-bold hover:underline">
              Get in touch
            </Link>{" "}
            with us now to learn more about our services.
          </p>
        </div>
      </section>

      {/* High-Quality Railings CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch max-w-6xl mx-auto shadow-lg">
            <div className="relative h-96 lg:h-auto">
              <Image
                src="/outdoor-lounge-chair-deck-with-white-railing-moder.jpg"
                alt="High-Quality Railings"
                fill
                className="object-cover"
              />
            </div>
            <div className="bg-white p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-neutral-900 mb-6">HIGH-QUALITY RAILINGS</h2>
              <p className="text-neutral-600 mb-8 leading-relaxed">
                Give your properties a personalized upgrade with our railings, gates and more.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8">Contact Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
