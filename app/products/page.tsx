"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/Lealta_Building_Supplies_65.jpg"
        imageAlt="Suburban neighborhood"
        title={
          <>
            PROVIDING QUALITY BUILDING PRODUCTS
            <br />
            IN LETHBRIDGE
          </>
        }
      />

      {/* Main Content with Sidebar */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Sidebar Menu */}
            <div className="lg:col-span-1">
              <div className="bg-neutral-100 p-6 rounded-lg sticky top-24">
                <h3 className="font-bold text-lg mb-4 text-neutral-900">Menu</h3>
                <ul className="space-y-3">
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/lumber" className="text-neutral-700 hover:text-[#a61827]">
                      Lumber
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/railings" className="text-neutral-700 hover:text-[#a61827]">
                      Railing
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/decking" className="text-neutral-700 hover:text-[#a61827]">
                      Decking
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/siding-roofing" className="text-neutral-700 hover:text-[#a61827]">
                      Siding & Roofing
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/flooring" className="text-neutral-700 hover:text-[#a61827]">
                      Flooring
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/windows" className="text-neutral-700 hover:text-[#a61827]">
                      Windows
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/exterior-doors" className="text-neutral-700 hover:text-[#a61827]">
                      Exterior Doors
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/interior-doors-mouldings" className="text-neutral-700 hover:text-[#a61827]">
                      Interior Doors & Mouldings
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/bath-hardware" className="text-neutral-700 hover:text-[#a61827]">
                      Bath Hardware
                    </Link>
                  </li>
                  <li className="border-b border-neutral-300 pb-2">
                    <Link href="/products/power-tools-accessories" className="text-neutral-700 hover:text-[#a61827]">
                      Power Tools, Hand Tools & Accessories
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed space-y-4 mb-12">
                <p>
                  Whether it's a new deck, a new roof, replacement siding, or a bathroom makeover, Lealta Building
                  Supplies has the materials you need for your home renovation. Serving Lethbridge and the surrounding
                  communities, we've built lasting relationships with our clients because we sell building products that
                  you know you can trust. Are you making an addition to your home? We have the{" "}
                  <Link href="/products/lumber" className="font-bold text-[#a61827] hover:underline">
                    lumber
                  </Link>{" "}
                  you need to complete the project. When you need a new{" "}
                  <Link href="/products/railings" className="font-bold text-[#a61827] hover:underline">
                    railing
                  </Link>{" "}
                  on your staircase or a new{" "}
                  <Link href="/products/decking" className="font-bold text-[#a61827] hover:underline">
                    deck
                  </Link>{" "}
                  to enjoy your yard, Lealta can advise you on the best products to fit your style and needs. Keep your
                  home weatherproof against those harsh Canadian winters with the excellent{" "}
                  <Link href="/products/siding-roofing" className="font-bold text-[#a61827] hover:underline">
                    roofing and siding
                  </Link>{" "}
                  options we offer at our store. When you need{" "}
                  <Link href="/products/windows" className="font-bold text-[#a61827] hover:underline">
                    window
                  </Link>{" "}
                  replacements, Lealta has a wide variety of options for you to choose from.
                </p>
                <p>
                  Our{" "}
                  <Link href="/products/interior-doors-mouldings" className="font-bold text-[#a61827] hover:underline">
                    interior
                  </Link>{" "}
                  and{" "}
                  <Link href="/products/exterior-doors" className="font-bold text-[#a61827] hover:underline">
                    exterior door
                  </Link>{" "}
                  options feature a wide variety of doors to fit your home's needs and style. Not only that, but our{" "}
                  <Link href="/products/bath-hardware" className="font-bold text-[#a61827] hover:underline">
                    bathroom hardware
                  </Link>{" "}
                  will fit any look you want, from the sleek, classic faucets to modern tub showers. We also get you
                  started with the{" "}
                  <Link href="/products/power-tools-accessories" className="font-bold text-[#a61827] hover:underline">
                    tools and accessories
                  </Link>{" "}
                  you need to get your project started.
                </p>
              </div>

              {/* Why Choose Section */}
              <div className="relative p-8 md:p-12 rounded-lg mb-12 overflow-hidden">
                {/* Background image with dark overlay */}
                <div className="absolute inset-0">
                  <Image src="/wooden-deck-patio-outdoor-living.jpg" alt="Background" fill className="object-cover" />
                  <div className="absolute inset-0 bg-black/60" />
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h2 className="text-2xl lg:text-3xl font-bold text-white mb-6">
                    WHY CHOOSE LEALTA BUILDING SUPPLIES?
                  </h2>
                  <p className="text-lg font-semibold text-white mb-4">
                    Lealta Building Supplies is your go-to local hardware and building supply store for the following
                    reasons:
                  </p>
                  <ul className="space-y-3 text-white">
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
                  <p className="mt-6 text-white">
                    <Link href="/contact" className="font-bold hover:underline">
                      Get in touch
                    </Link>{" "}
                    with us now to learn more about our services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Products Grid */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-7xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-neutral-900 mb-12">OUR PRODUCTS</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Lumber */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/lumber-wood-boards-stacked.jpg" alt="Lumber" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Lumber</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  We carry a large inventory of lumber in various grades and sizes for all your construction needs. From
                  framing to finishing, we have what you need.
                </p>
                <Link href="/products/lumber">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Railing */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/deck-railing-outdoor.jpg" alt="Railing" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Railing</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  High-quality railing systems for decks, porches, and stairs. Choose from wood, metal, or composite
                  materials to match your style and budget.
                </p>
                <Link href="/products/railings">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Decking */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/wooden-deck-boards-outdoor.jpg" alt="Decking" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Decking</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Create beautiful outdoor living spaces with our premium decking materials. Choose from
                  pressure-treated wood, cedar, and composite options.
                </p>
                <Link href="/products/decking">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Siding & Roofing */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/modern-house-siding-exterior.jpg" alt="Siding & Roofing" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Siding & Roofing</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  If you are looking for siding to cover or protect a home or commercial building from water, wind and
                  temperature, we have a full line of products.
                </p>
                <Link href="/products/siding-roofing">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Flooring */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/hardwood-flooring-installation-closeup.jpg" alt="Flooring" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Flooring</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Explore a wide range of flooring materials including hardwood, laminate, vinyl, and tile. Our experts
                  can help you select the perfect flooring.
                </p>
                <Link href="/products/flooring">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Windows */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/house-windows-residential-exterior.jpg" alt="Windows" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Windows</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Energy-efficient windows in various styles and sizes. Improve your home's comfort and curb appeal with
                  our selection of quality windows.
                </p>
                <Link href="/products/windows">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Exterior Doors */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/exterior-front-door-modern.jpg" alt="Exterior Doors" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Exterior Doors</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Secure and stylish exterior doors to enhance your home's entrance. Available in steel, fiberglass, and
                  wood options with various finishes.
                </p>
                <Link href="/products/exterior-doors">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Interior Doors & Mouldings */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/interior-door-white-modern.jpg"
                  alt="Interior Doors & Mouldings"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Interior Doors & Mouldings</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Complete your interior with our extensive selection of doors and decorative mouldings. From
                  traditional to contemporary styles, we have it all.
                </p>
                <Link href="/products/interior-doors-mouldings">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Bath Hardware */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image src="/bathroom-hardware-fixtures-modern.jpg" alt="Bath Hardware" fill className="object-cover" />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Bath Hardware</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Complete your bath remodel with high-quality fixtures and hardware. We carry faucets, shower systems,
                  towel bars, and more.
                </p>
                <Link href="/products/bath-hardware">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {/* Power Tools, Hand Tools & Accessories */}
            <Card className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src="/power-tools-construction-equipment.jpg"
                  alt="Power Tools, Hand Tools & Accessories"
                  fill
                  className="object-cover"
                />
              </div>
              <CardContent className="p-6 bg-[#a61827] text-white text-center">
                <h3 className="text-xl font-bold mb-3">Power Tools, Hand Tools & Accessories</h3>
                <p className="text-sm mb-4 leading-relaxed">
                  Professional-grade power tools and hand tools for contractors and DIY enthusiasts. Complete your
                  toolkit with our wide selection of quality tools.
                </p>
                <Link href="/products/power-tools-accessories">
                  <Button variant="outline" className="bg-white text-[#a61827] hover:bg-gray-100 border-white">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Brands Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl lg:text-4xl font-bold text-center text-neutral-900 mb-12">OUR BRANDS</h2>
          <div className="flex justify-center">
            <Image
              src="/images/our-20brands.png"
              alt="Our Brands"
              width={1000}
              height={600}
              className="object-contain max-w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch max-w-6xl mx-auto shadow-lg">
            <div className="relative h-96 lg:h-auto">
              <Image src="/modern-window-ocean-view.jpg" alt="Modern window view" fill className="object-cover" />
            </div>
            <div className="bg-neutral-900 text-white p-12 flex flex-col justify-center">
              <h2 className="text-3xl font-bold mb-4">DON'T SEE WHAT YOU'RE LOOKING FOR?</h2>
              <p className="mb-6 text-neutral-300 leading-relaxed">
                We do special orders to our store for certain products.
              </p>
              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white w-fit">Create a Special Order</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
