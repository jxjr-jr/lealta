"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSlideshow } from "@/components/hero-slideshow"
import Link from "next/link"
import { TestimonialSlideshow } from "@/components/testimonial-slideshow"

export default function LealtaPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const heroImages = ["/images/lealta-02.jpg", "/images/lealta-03.jpg", "/images/lealta-04.jpg"]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <HeroSlideshow
        images={heroImages}
        title={
          <div className="space-y-3">
            <div className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">BUILDING TOGETHER</div>
            <div className="text-lg md:text-xl lg:text-2xl text-white">
              We work with you from start to finish on your project
            </div>
          </div>
        }
      />

      {/* Main Content Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-neutral-800 mb-6 text-balance">
            BUILDING SUPPLIES AND RENOVATION MATERIALS IN LETHBRIDGE
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="prose prose-lg max-w-none text-subheading leading-relaxed space-y-4">
                <p>
                  Lealta Building Supplies is a locally owned and operated company with over 60 years of experience. We
                  are proud of serving our clients since 1960. We offer a number of{" "}
                  <Link href="/products" className="font-bold text-[#a61827] hover:underline">
                    products
                  </Link>
                  , including hardware, tools, building supplies and renovation materials to Lethbridge and the
                  surrounding communities. As locally trusted suppliers, we provide to homeowners, contractors,
                  professional builders and Hutterite colonies. We are focused on providing our customers with the best{" "}
                  <Link href="/services" className="font-bold text-[#a61827] hover:underline">
                    personalized services
                  </Link>{" "}
                  and quality finishing and framing packages at an affordable price.{" "}
                  <Link href="/about" className="font-bold text-[#a61827] hover:underline">
                    Our knowledgeable team
                  </Link>{" "}
                  provides you with one-on-one attention, beginning with the planning of your project and continuing
                  through choosing the right materials and the delivery of your product. Lealta's team is proud to bring
                  years of experience to your project. Awarded with Lethbridge's Best of the Best, year over year, we
                  strive to live up to our reputation by bringing you the very best in products and service.
                </p>
                <p>
                  "Building together" is not only our slogan, but also a basis for our relationships with our customers.
                  Building on our reputation for great customer service, we believe that a solid relationship with our
                  customers and suppliers is a key priority. We are proud to be your locally owned hardware and building
                  supply store in Lethbridge, supporting our community every step of the way.
                </p>
                <p>
                  If you are looking for a specific product and don't see it on our website, we will find it or provide
                  a great alternative. Delivery service is also available. Reach out to us for free professional advice.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <Link href="/blog/best-of-the-best-6-years-in-a-row" className="hover:opacity-90 transition-opacity">
                <Image
                  src="/best-of-the-best-awards.png"
                  alt="Best of the Best Awards 2018-2023"
                  width={600}
                  height={400}
                  className="object-contain max-w-full"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Service 1 */}
            <Card className="bg-neutral-500 border-0 rounded-none flex flex-col p-0">
              <div className="relative h-48">
                <Image
                  src="/beautiful-window-installation-modern-home.jpg"
                  alt="Beautiful Windows"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 text-center bg-neutral-500 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Beautiful Windows</h3>
                <p className="text-white mb-4 text-sm leading-relaxed flex-1">
                  We offer a range of attractive and affordable windows in Lethbridge.
                </p>
                <Link href="/products/windows">
                  <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white w-full">Explore Now</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Service 2 */}
            <Card className="bg-[#a61827] border-0 rounded-none flex flex-col p-0">
              <div className="relative h-48">
                <Image
                  src="/modern-red-front-door-exterior.jpg"
                  alt="Durable Exterior Doors"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 text-center bg-[#a61827] flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Durable Exterior Doors</h3>
                <p className="text-white mb-4 text-sm leading-relaxed flex-1">
                  Trust us to offer sturdy and classy exterior doors for your property.
                </p>
                <Link href="/products/exterior-doors">
                  <Button className="bg-white hover:bg-gray-100 text-black w-full">View Our Range</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Service 3 */}
            <Card className="bg-neutral-500 border-0 rounded-none flex flex-col p-0">
              <div className="relative h-48">
                <Image
                  src="/wooden-deck-patio-outdoor-living.jpg"
                  alt="Remarkable Decking Service"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 text-center bg-neutral-500 flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Remarkable Decking Service</h3>
                <p className="text-white mb-4 text-sm leading-relaxed flex-1">
                  Get head-turning exteriors with our professional decking services.
                </p>
                <Link href="/products/decking">
                  <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white w-full">Learn More</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Service 4 */}
            <Card className="bg-[#a61827] border-0 rounded-none flex flex-col p-0">
              <div className="relative h-48">
                <Image
                  src="/house-roof-siding-modern-exterior.jpg"
                  alt="Siding & Roofing Professionals"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 text-center bg-[#a61827] flex flex-col flex-1">
                <h3 className="text-xl font-bold text-white mb-3">Siding & Roofing Professionals</h3>
                <p className="text-white mb-4 text-sm leading-relaxed flex-1">
                  Get beautiful siding and roofing solutions to increase your curb appeal.
                </p>
                <Link href="/products/siding-roofing">
                  <Button className="bg-white hover:bg-gray-100 text-black w-full">See More</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-16 px-4 relative">
        <div className="absolute inset-0">
          <Image
            src="/couple-looking-at-modern-house-exterior-back-view.jpg"
            alt="Products Background"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="relative container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8">OUR PRODUCTS</h2>
              <p className="text-lg mb-8 leading-relaxed">
                As locally trusted suppliers, we provide to homeowners, contractors, professional builders and Hutterite
                colonies, offering the following:
              </p>
              <ul className="space-y-3 text-lg">
                <li>
                  •{" "}
                  <Link href="/products/windows" className="hover:underline">
                    Windows
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/exterior-doors" className="hover:underline">
                    Exterior doors
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/siding-roofing" className="hover:underline">
                    Siding + roofing
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/lumber" className="hover:underline">
                    Lumber
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/decking" className="hover:underline">
                    Decking
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/flooring" className="hover:underline">
                    Flooring
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/interior-doors-mouldings" className="hover:underline">
                    Interior doors + moulding
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/railings" className="hover:underline">
                    Railings
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/bath-hardware" className="hover:underline">
                    Bath hardware
                  </Link>
                </li>
                <li>
                  •{" "}
                  <Link href="/products/power-tools-accessories" className="hover:underline">
                    Power tools + accessories
                  </Link>
                </li>
              </ul>
              <p className="text-lg mt-6">And much more...</p>
            </div>
            <div className="hidden lg:block" />
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-neutral-900 mb-4">OUR TESTIMONIALS</h2>
          <p className="text-center text-neutral-600 mb-12 text-lg">
            Here are a few testimonials from the satisfied clients we've served in the past:
          </p>

          <Link
            href="https://www.google.com/search?q=lealta+building+supplies&rlz=1C1GCEU_enCA819CA820&oq=lealta+buildin&aqs=chrome.0.35i39i355j46i39i175i199j69i57j69i60l3.2259j0j7&sourceid=chrome&ie=UTF-8#lrd=0x536e87c7be52f6a3:0xdd01a7761e32e01d,1"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="mx-auto block mb-12 bg-transparent">
              Leave Us a Review
            </Button>
          </Link>

          <TestimonialSlideshow />
        </div>
      </section>

      {/* Renovation Materials CTA */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="relative h-96">
              <Image
                src="/modern-luxury-living-room-interior-grey-sofa.jpg"
                alt="Modern Interior"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="bg-neutral-900 text-white p-12 rounded-lg">
              <h2 className="text-3xl font-bold mb-4">RENOVATION MATERIALS FOR EVERY HOME</h2>
              <p className="mb-6 text-neutral-300 leading-relaxed">
                Lealta has it all! We find the right product for your project.
              </p>
              <Link href="/products">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white">See Our Products</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Free Quotes Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="order-2 lg:order-1 relative h-96">
              <Image
                src="/modern-minimalist-bedroom-with-wooden-wall.jpg"
                alt="Modern Bedroom"
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">FREE QUOTES</h2>
              <p className="text-neutral-600 mb-6 leading-relaxed">
                We offer a wide range of options on building supplies to suits you.
              </p>
              <Link href="/services">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white">Get Our Services</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
