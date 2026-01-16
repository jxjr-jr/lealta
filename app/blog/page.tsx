"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PageHero } from "@/components/page-hero"
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function BlogPage() {
  const blogPosts = [
    {
      title: "BEST OF THE BEST: 6 YEARS IN A ROW!",
      description:
        "We wanted to thank all of Lethbridge and surrounding areas for voting us Lethbridge's Best of the Best for 6 years in a row. It means the...",
      image: "/best-of-the-best-awards.png", // Updated to use new awards image
      link: "/blog/best-of-the-best-6-years-in-a-row",
    },
    {
      title: "RENOVATIONS THAT ADD VALUE TO YOUR HOME",
      description:
        "Home value, it's huge. If you are planning to sell or re-mortgage, the goal is to have less money into it than what it's worth. Sometimes...",
      image: "/images/lealta-building-supplies-35.png",
      link: "/blog/renovations-that-add-value-to-your-home",
    },
    {
      title: "Lethbridge's Best of the Best 2020",
      description:
        "Thank you, Lethbridge and Southern Alberta! We are honoured to be voted Lethbridge's Best of the Best #1 Best Building Supply Store (3...",
      image: "/images/lealta-building-supplies-37.png",
      link: "#",
    },
    {
      title: "THE START OF OUR BLOG",
      description:
        "We love connecting with our customers in every way that we can, and what better way to keep you updated on what's going on in the store...",
      image: "/images/lealta-building-supplies-38.png",
      link: "#",
    },
    {
      title: "COMPARING DECKING MATERIALS",
      description:
        "We may only have four or five months in Lethbridge that can properly be considered 'deck weather,' so you want to be sure that you make...",
      image: "/images/lealta-building-supplies-36.png",
      link: "#",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with red box overlay */}
      <PageHero imageSrc="/Lealta_24.jpg" imageAlt="Woodworking tools" title="BLOGS" />

      {/* Welcome Section */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-neutral-900 mb-6">WELCOME TO OUR BLOG!</h2>
          <p className="text-neutral-700 leading-relaxed max-w-4xl">
            We love connecting with our customers in every way that we can, and what better way to keep you updated on
            what's going on in the store than to create a blog. We will be featuring all sorts of products to help you
            choose what's right for your project and add a little employee spotlight here and there so you can get to
            know who we are and what we can help you with.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-8 px-4 pb-16">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post, index) => (
              <Link key={index} href={post.link}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                  <div className="relative h-64">
                    <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">{post.title}</h3>
                    <p className="text-neutral-600 leading-relaxed mb-4">{post.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
