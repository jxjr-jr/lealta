"use client"

import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"

export default function WindowsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <PageHero
        imageSrc="/images/lealta-building-supplies-85.jpg"
        imageAlt="Windows for Lethbridge and surrounding areas"
        title="WINDOWS FOR LETHBRIDGE AND THE SURROUNDING AREAS"
      />

      {/* All Weather Windows Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">ALL WEATHER WINDOWS</h2>

              <div className="space-y-6 text-neutral-700 leading-relaxed">
                <p>
                  When you need options for windows in Lethbridge and the surrounding areas, choose All Weather Windows
                  offered by Lealta Building Supplies. This brand has all the window options you may need. Features
                  include PVC windows, acrylic wrap, and aluminum-clad PVC.
                </p>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/awning-windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Awning:
                    </a>{" "}
                    All Weather Windows offers two types of awning windows. These products are sold as leak-proof and
                    the exterior frame comes in a variety of colours.
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Bay:
                    </a>{" "}
                    This window can't be beaten for elegance and function. Choose All Weather Windows' bay windows to
                    give your property that extra style while keeping it leak-free.
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/casement-windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Casement:
                    </a>{" "}
                    Choose this window for a classic look in several different colours. Like every All Weather Windows
                    product, this one comes with a long-lasting acrylic wrap.
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/fixed-windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Fixed:
                    </a>{" "}
                    For durability and long service life, keep your room full of light while not letting in any moisture
                    with a fixed window.
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/hung-windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Hung:
                    </a>{" "}
                    Give yourself the options of a fixed or picture window with the sliding panel that a hung window
                    affords. As always, the window offers a number of frame colours.
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/picture-windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Picture:
                    </a>{" "}
                    Frame the outdoors just like a painting with this classic window. The best part about this painting
                    of the great outdoors is that you can open it to let in the fresh air.
                  </p>
                </div>

                <div>
                  <p className="mb-2">
                    <a
                      href="https://allweatherathome.ca/windows/slider-windows/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#a61827] hover:underline"
                    >
                      Sliders:
                    </a>{" "}
                    Give yourself lots of options in your rec room, living room, or kitchen with sliding windows. These
                    are energy efficient with removable sashes.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative h-[600px] lg:h-auto">
              <Image
                src="/house-windows-residential-exterior.jpg"
                alt="Modern windows"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Kohltech Section */}
      <section className="py-16 px-4" style={{ backgroundColor: "#a61827" }}>
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px]">
              <Image
                src="/beautiful-window-installation-modern-home.jpg"
                alt="Kohltech window"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>

            <div className="text-white">
              <h2 className="text-3xl lg:text-4xl font-bold mb-6">KOHLTECH</h2>

              <div className="space-y-4 leading-relaxed">
                <p>
                  We understand that each customer has unique requirements when it comes to choosing windows. Kohltech
                  windows are designed to meet your special requirements and add beauty, comfort and safety to your
                  property. Our windows are built with skilled craftsmanship. Kohltech believes in offering various
                  window styles, glass, hardware, and colours.
                </p>

                <p>
                  At Lealta Building Supplies, we focus on tilt and turn windows. This innovative window design offers
                  unmatched versatility. Enjoy our best features of casement, fixed and tilting designs. These windows
                  are designed to open inwards just like a door for maximum ventilation and easy cleaning. This type of
                  tilted windows gives your property an elegant look and improves the look of the overall building.
                </p>

                <p>
                  <Link href="/contact" className="font-bold hover:underline">
                    Contact us
                  </Link>{" "}
                  today to choose the best window for your project.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Lealta Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">
                WHY CHOOSE LEALTA BUILDING SUPPLIES?
              </h2>

              <div className="space-y-6 text-neutral-700 leading-relaxed">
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
                src="/modern-luxury-living-room-interior-grey-sofa.jpg"
                alt="Modern interior"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Affordable Window Supplies Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[400px]">
              <Image
                src="/house-windows-residential-exterior.jpg"
                alt="Affordable window supplies"
                fill
                className="object-cover rounded-lg shadow-lg"
              />
            </div>

            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-neutral-900 mb-6">AFFORDABLE WINDOW SUPPLIES</h2>

              <p className="text-neutral-700 leading-relaxed mb-6">We offer quality windows throughout Lethbridge.</p>

              <Link href="/contact">
                <Button className="bg-[#a61827] hover:bg-[#8a1420] text-white">Call Us</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
