"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function WhatsNewPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/Lealta_23.jpg"
        imageAlt="Modern bedroom interior"
        title={
          <>
            SEE WHAT NEW PRODUCTS ARE
            <br />
            AVAILABLE AT LEALTA BUILDING
            <br />
            SUPPLIES
          </>
        }
      />

      {/* Intro Text */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <p className="text-center text-neutral-700 text-lg leading-relaxed">
            At Lealta Building Supplies, we are always expanding our inventory to add the best building supplies and
            tools for your project. Here you can see what new items are in stock. Check out more details below:
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-8 px-4">
        <div className="container mx-auto max-w-6xl space-y-8">
          {/* Chilly Moose */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-80">
              <Image
                src="/images/chilly-20moose.jpg"
                alt="Chilly Moose products"
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="bg-neutral-200 p-8 rounded">
              <h2 className="text-2xl font-bold mb-4">
                <a
                  href="https://www.chillymoose.ca/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  CHILLY MOOSE
                </a>
              </h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Lealta is excited to carry Chilly Moose products! We are excited to bring exceptional outdoor coolers,
                drink ware and gear to Lethbridge. This classically Canadian collection is meticulously curated for
                discerning outdoor adventure seekers - for cottagers, boaters, day-trippers, jet-setters, fitness
                enthusiasts, busy parents, downtown commuters, students and beyond.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Your next adventure awaits! Grab your Chilly Moose and bring a little piece of the Canadian outdoors
                everywhere you go.
              </p>
            </div>
          </div>

          {/* Toja Grid */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-80">
              <Image src="/images/toja-20grid.jpg" alt="Toja Grid pergola" fill className="object-cover rounded" />
            </div>
            <div className="bg-neutral-200 p-8 rounded">
              <h2 className="text-2xl font-bold mb-4">
                <a
                  href="https://toja.ca/pages/toja-grid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  TOJA GRID
                </a>
              </h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                Toja Grid! The perfect system for your space! Set your imagination free by using our Build Your Own
                Experience to create the space of your dreams.
              </p>
              <p className="text-neutral-700 leading-relaxed">
                Toja Grid connects in many ways, and because of its modularity, it allows you to add-on or replace wood
                and maintain brackets instead of replacing the entire system. Fast and easy assembly, roughly 60 minutes
                per section, with no special tools required. Just add lumber! Built to last with high-quality steel
                covered in weather-resistant coatings.
              </p>
            </div>
          </div>

          {/* Milwaukee Tools */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-80">
              <Image
                src="/images/view-20of-20milwaukee-20shop-20with-20products.jpg"
                alt="Milwaukee Tools"
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="bg-neutral-200 p-8 rounded">
              <h2 className="text-2xl font-bold mb-4">
                <a
                  href="https://www.milwaukeetool.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  MILWAUKEE TOOLS
                </a>
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Since the company began in 1924, Milwaukee Tools has led the industry in both durability and
                performance. With an unwavering commitment to the trades, Milwaukee continues to lead with a focus on
                providing innovative, trade-specific solutions. Come by and check out our amazing selection of Milwaukee
                tools!
              </p>
            </div>
          </div>

          {/* TruScore Wall System */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-80">
              <Image
                src="/images/trusscore-wallandceilingboard-734.jpg"
                alt="TruScore Wall System"
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="bg-neutral-200 p-8 rounded">
              <h2 className="text-2xl font-bold mb-4">
                <a
                  href="https://trusscore.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  TRUSSCORE WALL SYSTEM
                </a>
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                Whether renovating or building new, consider the Trusscore Wall System in place of drywall for your
                walls. Trusscore makes a range of products suitable for every use-case, products that install four times
                faster than existing alternatives, and with a durable finished appearance that is unparalleled.
                Applications include home garages and workshops, commercial projects, including hospitality venues,
                restaurants and offices, and agricultural applications from barns, to indoor grow rooms, to animal
                containment – any facility or room that requires a crisp, clean, long-lasting finish.
              </p>
            </div>
          </div>

          {/* Livingston Door */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-80">
              <Image
                src="/modern-blue-front-door-entrance-interior.jpg"
                alt="Livingston Door"
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="bg-neutral-200 p-8 rounded">
              <h2 className="text-2xl font-bold mb-4">
                <a
                  href="https://www.masonite.com/doors/interior/dr-tx-2pat-80/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#a61827] hover:underline"
                >
                  LIVINGSTON DOOR
                </a>
              </h2>
              <p className="text-neutral-700 leading-relaxed mb-4">
                At Lealta Building Supplies, we understand that a door is much more than a door – it is the backdrop for
                those first-day-of-school photos, the perfect camouflage during a game of hide-and-seek, a warm welcome
                for family and friends. Doors are designed and weaved into the fabric of our everyday lives. Visit us
                today and we will help you choose each door that defines who you are and what you value.
              </p>
              <p className="text-neutral-700 leading-relaxed mb-6">
                Take a look at the specifications of the Livingston Door.
              </p>
              <h3 className="text-lg font-bold text-neutral-800 mb-4">They are:</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Available in heights of 6'8', 7'0', and 8'0', and width up to 3'0'</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Surface: smooth</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Available fire ratings: 20 minute</span>
                  </li>
                </ul>
                <ul className="space-y-3 text-neutral-700">
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Available in solid core or hollow core</span>
                  </li>
                  <li className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>Panel type: recessed</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Makita Lawn Care Tools */}
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-80">
              <Image
                src="/images/lealta-building-supplies-28.jpg"
                alt="Makita Lawn Care Tools"
                fill
                className="object-cover rounded"
              />
            </div>
            <div className="bg-neutral-200 p-8 rounded">
              <h2 className="text-2xl font-bold text-[#a61827] mb-4">MAKITA LAWN CARE TOOLS</h2>
              <p className="text-neutral-700 leading-relaxed">
                Makita is meeting demand with more solutions for trimming, cutting and clean-ups. The industry's widest
                line-up of outdoor power equipment includes cordless solutions that deliver gas performance without the
                hassles, efficient 4-stroke engine equipment with no oil mixing, 2-stroke engine chainsaws and power
                cutters that start easier and work harder, and corded solutions with proven motor technology. Makita
                gives you a wide range of equipment with power and efficiency to rule the outdoors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-96">
              <Image
                src="/luxury-modern-house-exterior-with-pool.jpg"
                alt="Luxury home exterior"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="bg-neutral-900 text-white p-12 rounded-lg">
              <h2 className="text-3xl font-bold mb-4">NEED A QUOTE?</h2>
              <p className="mb-6 text-neutral-300 leading-relaxed">
                Have a question about new products you did find, contact Lealta Building Supplies.
              </p>
              <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white">Contact Us</Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
