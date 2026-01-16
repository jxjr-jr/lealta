"use client"

import type React from "react"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Facebook, Linkedin, ChevronUp } from "lucide-react"
import { useState } from "react"

export default function RenovationsThatAddValuePage() {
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
          <p className="text-neutral-500 text-sm mb-4">Feb 25, 2021</p>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-8">
            RENOVATIONS THAT ADD VALUE TO YOUR HOME
          </h1>

          <div className="mb-8 flex justify-center">
            <Image
              src="/images/lealta-building-supplies-35.png"
              alt="Renovations That Add Value to Your Home - Modern house exterior"
              width={1200}
              height={675}
              className="w-full max-w-2xl h-auto"
              priority
            />
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-neutral-700 leading-relaxed mb-4">
              Home value, it's huge. If you are planning to sell or re-mortgage, the goal is to have less money into it
              than what it's worth. Sometimes you want a refresh without breaking the bank, so let's take a look at some
              easy DIY renovations that pay you back big in the end.
            </p>

            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Kitchen</strong> – This is the big one. Yes, it can easily be where you spend the most amount of
              money, but it's also one of the main factors in resale. If you are working with a smaller budget, you can
              still update your kitchen without changing the floorplan and get a better response from potential buyers.
              Or if you just want to update your kitchen without spending a fortune.
            </p>

            <ol className="list-decimal pl-6 mb-4 space-y-1">
              <li className="text-neutral-700 leading-relaxed">Paint your cabinets</li>
              <li className="text-neutral-700 leading-relaxed">Add new hardware to your cabinets</li>
              <li className="text-neutral-700 leading-relaxed">Replace old flooring</li>
              <li className="text-neutral-700 leading-relaxed">
                Replace your countertops with laminate (without replacing your cabinets)
              </li>
              <li className="text-neutral-700 leading-relaxed">Replace faucets</li>
            </ol>

            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Bathroom</strong> – Second, but certainly just as impactful, is your home's bathrooms. You don't
              need to gut your bathroom to update it; here are some things you can do to upgrade that tired old space.
            </p>

            <ol className="list-decimal pl-6 mb-4 space-y-1">
              <li className="text-neutral-700 leading-relaxed">Re-glaze or have a tub insert put in</li>
              <li className="text-neutral-700 leading-relaxed">
                Replace the vanity (this is less cumbersome than you might think)
              </li>
              <li className="text-neutral-700 leading-relaxed">Paint the vanity</li>
              <li className="text-neutral-700 leading-relaxed">
                Replace the toilet (toilets are easy to install and if you have an outdated colour, this makes a huge
                difference)
              </li>
            </ol>

            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Create Space</strong> – This doesn't always mean an addition or anything so costly; here are some
              ways to 'create' space where you already have it.
            </p>

            <ol className="list-decimal pl-6 mb-4 space-y-1">
              <li className="text-neutral-700 leading-relaxed">Finish your basement</li>
              <li className="text-neutral-700 leading-relaxed">Convert your attic to living space</li>
              <li className="text-neutral-700 leading-relaxed">
                Take down a wall (which gives the illusion of more space)
              </li>
              <li className="text-neutral-700 leading-relaxed">
                Convert your garage into a livable space (think game room or den)
              </li>
            </ol>

            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Energy-efficiency</strong> – It not only looks good to potential buyers, but it also saves you
              money as you live in the home. It doesn't need to be a huge price tag to help your home be more energy
              efficient.
            </p>

            <ol className="list-decimal pl-6 mb-4 space-y-1">
              <li className="text-neutral-700 leading-relaxed">Make sure your home has sufficient insulation</li>
              <li className="text-neutral-700 leading-relaxed">Replace the weather stripping around doors</li>
              <li className="text-neutral-700 leading-relaxed">Add a programmable thermostat</li>
              <li className="text-neutral-700 leading-relaxed">Switch to energy-efficient light bulbs</li>
              <li className="text-neutral-700 leading-relaxed">Replace an ageing exterior door</li>
            </ol>

            <p className="text-neutral-700 leading-relaxed mb-4">
              <strong>Paint</strong> – The easiest and quickest way to update anything really; you can use paint in so
              many ways to update your home without spending top dollar. Here are some things you can refinish and make
              your space look brand new.
            </p>

            <ol className="list-decimal pl-6 mb-4 space-y-1">
              <li className="text-neutral-700 leading-relaxed">Kitchen cabinets</li>
              <li className="text-neutral-700 leading-relaxed">Bathroom vanities</li>
              <li className="text-neutral-700 leading-relaxed">Walls</li>
              <li className="text-neutral-700 leading-relaxed">Furniture</li>
              <li className="text-neutral-700 leading-relaxed">Doors</li>
              <li className="text-neutral-700 leading-relaxed">Trim</li>
            </ol>

            <p className="text-neutral-700 leading-relaxed mb-4">
              These are just some do-it-yourself ideas to bump up the value of your home that don't break the bank.
              Remember to go with neutral colours if you are planning to sell. If you have any questions or want quotes
              on any of your home renovation ideas, pop into the store, our knowledgeable staff will help you with a
              quote and talk with you about the work it will take to give your space an update. Renovating doesn't have
              to be scary; you can have fun with it when you have Lealta at your back ready to help!
            </p>
          </div>

          {/* Social Share */}
          <div className="flex gap-4 mb-12 pb-12 border-b">
            <a
              href="https://www.facebook.com/sharer/sharer.php?u=https://www.lealta.supply/post/renovations-that-add-value-to-your-home"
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
              href="https://x.com/intent/post?url=https%3A%2F%2Fwww.lealta.supply%2Fpost%2Frenovations-that-add-value-to-your-home"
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
              href="https://www.linkedin.com/uas/login?session_redirect=https%3A%2F%2Fwww.linkedin.com%2FshareArticle%3Fmini%3Dtrue%26url%3Dhttps%3A%2F%2Fwww.lealta.supply%2Fpost%2Frenovations-that-add-value-to-your-home"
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
