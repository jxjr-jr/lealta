import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="relative h-[400px] md:h-[500px]">
        <Image
          src="/images/lealta-26.jpg"
          alt="Lealta Building Supplies team and vehicles"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/20" />
        {/* Red overlay box - positioned at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-center">
          <div className="bg-[#a61827]/70 text-white text-center px-8 md:px-16 py-4 md:py-6 max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-bold tracking-wide">SERVING LETHBRIDGE SINCE 1960</h1>
          </div>
        </div>
      </section>

      {/* Company History Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="space-y-6 text-neutral-700 leading-relaxed">
            <p>
              Lealta Building Supplies started as a locally owned business in 1960, founded by Eugene Modrzejewski. When
              first established, Lealta's main focus was on finishing materials, specializing in plywood and hardwoods.
              In 1999, the business was moved to a new location, allowing for an expansion in the materials supplied to
              our customers. With this expansion, Lealta was able to offer products to a whole new array of customers.
              As the years have passed, we have been able to build many solid relationships with our customers,
              suppliers and within the community.
            </p>
            <p>
              In 2012, Dave and Tammy Jackson became the sole owners of Lealta Building Supplies. Dave has brought with
              him his dedication to and knowledge of the renovation and home building industry and has made great
              strides in the growth of Lealta. Lealta building supplies is honoured to be voted by the community,
              Lethbridge's best of the best award for Best Buildings supply store four years in a row!
            </p>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="py-16 px-4" style={{ backgroundColor: "#a61827" }}>
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
            A PROUD PART OF THE LETHBRIDGE COMMUNITY
          </h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="flex justify-center">
              <div className="bg-white p-3 shadow-lg">
                <Image
                  src="/images/lealta-20building-20supplies-20team.png"
                  alt="Lealta team in the community"
                  width={400}
                  height={500}
                  className="w-full h-auto"
                />
              </div>
            </div>

            {/* Content */}
            <div className="text-white space-y-6">
              <p className="leading-relaxed">
                At Lealta Building Supplies, we feel a strong connection to our community. We believe in supporting
                locally owned businesses and organizations. Lealta works in conjunction with other local businesses,
                helping to make our city better, not only today, but tomorrow and into the future. "Building Together"
                is our motto, representing the sense of value that we carry into the community.
              </p>

              <div>
                <p className="font-semibold mb-3">
                  As part of our commitment to the community, we donate to and/or sponsor these organizations:
                </p>
                <ul className="space-y-2">
                  <li>• Lethbridge Community College Trades Building</li>
                  <li>
                    •{" "}
                    <Link
                      href="https://stars.ca/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80"
                    >
                      STARS Air Ambulance
                    </Link>
                  </li>
                  <li>
                    •{" "}
                    <Link
                      href="https://www.shelterhelps.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80"
                    >
                      Shelter Canada
                    </Link>
                  </li>
                  <li>
                    •{" "}
                    <Link
                      href="https://sacla.ca/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80"
                    >
                      Southern Alberta Community Living Association
                    </Link>
                  </li>
                  <li>• Beauty from the inside out</li>
                  <li>
                    •{" "}
                    <Link
                      href="https://ltra.ca/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80"
                    >
                      Therapeutic Riding Association
                    </Link>
                  </li>
                  <li>
                    •{" "}
                    <Link
                      href="https://lethbridgefoodbank.ca/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:opacity-80"
                    >
                      Lethbridge Food Bank
                    </Link>
                  </li>
                  <li>• Sponsor of many local fundraising events</li>
                </ul>
              </div>

              <p className="mt-6">
                Please{" "}
                <Link href="/contact" className="font-semibold underline hover:opacity-80">
                  contact our office
                </Link>{" "}
                to schedule a personal consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-16 px-4 bg-neutral-50">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-800">OUR PARTNERS</h2>

          <div className="flex justify-center">
            <Image
              src="/our-partners.png"
              alt="Our Partners - All Weather Windows, Makita, Trex, Allura, CertainTeed, Milwaukee, Weiser, Taymor, Alliance, Metrie, Taiga, Irwin, Trade-A-Blade, Madero, Schlage, Royal Building Products, Simpson Strong-Tie, Sika, OnWard, Amvic, Pfister, Kohltech, Loewen, Velux, Vista"
              width={1280}
              height={960}
              className="w-full max-w-5xl h-auto"
            />
          </div>
        </div>
      </section>

      {/* Professional Affiliations Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-neutral-800">
            PROFESSIONAL AFFILIATIONS
          </h2>

          <div className="flex flex-col items-center gap-8">
            <Link
              href="https://www.chba.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/canadian-20home-20builders-20association-20-28chba-29.png"
                alt="Canadian Home Builders Association (CHBA)"
                width={250}
                height={100}
                className="object-contain"
              />
            </Link>
            <Link
              href="https://supplybuild.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/western-20retail-20lumber-20association-20-28wrla-29.png"
                alt="Western Retail Lumber Association (WRLA)"
                width={200}
                height={100}
                className="object-contain"
              />
            </Link>
            <Link
              href="https://www.youracsa.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/alberta-20construction-20safety-20association.png"
                alt="Alberta Construction Safety Association"
                width={250}
                height={100}
                className="object-contain"
              />
            </Link>
            <Link
              href="https://www.lethconst.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              <Image
                src="/images/lethbridge-20construction-20association.png"
                alt="Lethbridge Construction Association"
                width={250}
                height={100}
                className="object-contain"
              />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
