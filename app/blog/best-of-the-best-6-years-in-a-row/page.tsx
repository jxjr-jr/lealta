"use client"

import type React from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Facebook, Linkedin, ChevronUp } from "lucide-react"
import { useState } from "react"

export default function BestOfTheBest6YearsPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [comment, setComment] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log({ name, email, comment })
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Main Content */}
      <article className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Date */}
          <p className="text-neutral-500 text-sm mb-4">Jun 26, 2022</p>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-8">BEST OF THE BEST: 6 YEARS IN A ROW!</h1>

          <div className="mb-8 flex justify-center">
            <Image
              src="/best-of-the-best-awards.png"
              alt="Best of the Best awards badges for 2018-2023"
              width={900}
              height={300}
              className="w-full max-w-2xl h-auto"
              priority
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-neutral-700 leading-relaxed mb-4">
              We wanted to thank all of Lethbridge and surrounding areas for voting us Lethbridge's Best of the Best for
              6 years in a row, it means the world to us!
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              Building together is not only the slogan for Lealta Building Supplies, it is the driving motivation behind
              everything the Lealta team does. And we could not do what we do if it wasn't for you!
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">
              At Lealta, we are really big on building relationships with our customers, with our suppliers and within
              the community, and getting your vote for the best building supply store for the last 6 years has been a
              bright light for our local business.
            </p>
            <p className="text-neutral-700 leading-relaxed mb-4">Thank you again!</p>
          </div>

          {/* Social Share */}
          <div className="flex gap-4 mb-12 pb-12 border-b">
            <a
              href="https://www.facebook.com/sharer/sharer.php?u=https://www.lealta.supply/post/best-of-the-best-6-years-in-a-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="icon"
                className="text-neutral-600 hover:text-blue-600"
                aria-label="Share on Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Button>
            </a>
            <a
              href="https://x.com/intent/post?url=https%3A%2F%2Fwww.lealta.supply%2Fpost%2Fbest-of-the-best-6-years-in-a-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="ghost" size="icon" className="text-neutral-600 hover:text-black" aria-label="Share on X">
                {/* X Logo */}
                <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.514l-5.106-6.67-5.829 6.67H2.306l7.644-8.74L2.25 2.25h6.734l4.888 6.469L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
                </svg>
              </Button>
            </a>
            <a
              href="https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2FshareArticle%3Fmini%3Dtrue%26url%3Dhttps%3A%2F%2Fwww.lealta.supply%2Fpost%2Fbest-of-the-best-6-years-in-a-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="ghost"
                size="icon"
                className="text-neutral-600 hover:text-blue-700"
                aria-label="Share on LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </Button>
            </a>
          </div>

          {/* Comments Section */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">Comments</h2>
            <div className="mb-8">
              <input
                type="text"
                placeholder="Write a comment..."
                className="w-full px-4 py-3 border border-neutral-300 focus:outline-none focus:border-neutral-400"
              />
            </div>
          </div>

          {/* Leave a Comment Form */}
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-neutral-900 mb-6">LEAVE A COMMENT</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                  Name*
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-neutral-300 border-0 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                  Email*
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-2 bg-neutral-300 border-0 focus:outline-none focus:ring-2 focus:ring-neutral-400"
                />
              </div>
              <div>
                <label htmlFor="comment" className="block text-sm font-medium text-neutral-700 mb-2">
                  Comment*
                </label>
                <textarea
                  id="comment"
                  placeholder="Leave a comment"
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                  rows={6}
                  className="w-full px-4 py-2 bg-neutral-300 border-0 focus:outline-none focus:ring-2 focus:ring-neutral-400 resize-none"
                />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="recaptcha" required className="h-6 w-6" />
                <label htmlFor="recaptcha" className="text-sm text-neutral-600">
                  I'm not a robot
                </label>
              </div>
              <Button type="submit" className="bg-[#a61827] hover:bg-[#8a1420] text-white px-8 py-2">
                Submit
              </Button>
            </form>
          </div>
        </div>
      </article>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-neutral-800 hover:bg-neutral-700 text-white p-3 rounded-full shadow-lg transition-colors"
        aria-label="Scroll to top"
      >
        <ChevronUp className="h-6 w-6" />
      </button>

      <Footer />
    </div>
  )
}
