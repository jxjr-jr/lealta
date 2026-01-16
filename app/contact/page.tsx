"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Mail, Phone } from "lucide-react"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section with Awards */}
      <section className="relative h-[400px] bg-white">
        <div className="flex items-center justify-center h-full px-4">
          <Image
            src="/images/awards-badges.png"
            alt="Lealta Building Supplies Awards"
            width={1200}
            height={400}
            className="object-contain"
            priority
          />
        </div>
        <div className="absolute bottom-0 left-0 right-0 flex justify-center">
          <div className="bg-[#a61827]/70 text-white text-center px-8 md:px-16 py-4 md:py-6 max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold tracking-wide">VISIT US IN LETHBRIDGE</h2>
          </div>
        </div>
      </section>

      {/* Introduction Text */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none text-neutral-700 leading-relaxed space-y-4">
            <p>
              Lealta Buildings Supplies has what you need to renew and refresh. Whether you are looking for a
              revitalizing renovation or just a fun project, Lealta is here with the materials and professional advice
              to take it to the next level. Come in to see us in Lethbridge to help complete your project. We do special
              orders as well as delivery service for all our clients.
            </p>
            <p>
              Do you have a question about the selection at Lealta Building Supplies? Fill out the e-form and one of our
              team members will get back to you. You can also call us or visit us at the store during business hours to
              ask us in person! We look forward to meeting you.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-12">CONTACT US</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-neutral-700 mb-2">
                Name*
              </label>
              <Input id="name" required className="bg-neutral-300 border-0" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-2">
                Email*
              </label>
              <Input id="email" type="email" required className="bg-neutral-300 border-0" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-neutral-700 mb-2">
                Phone*
              </label>
              <Input id="phone" type="tel" required className="bg-neutral-300 border-0" />
            </div>
            <div>
              <label htmlFor="comment" className="block text-sm font-medium text-neutral-700 mb-2">
                Comment*
              </label>
              <Textarea id="comment" required rows={6} className="bg-neutral-300 border-0" />
            </div>
            <div className="flex items-center gap-2">
              <input type="checkbox" id="robot" required className="h-5 w-5" />
              <label htmlFor="robot" className="text-sm text-neutral-700">
                I'm not a robot
              </label>
            </div>
            <Button type="submit" className="bg-[#a61827] hover:bg-[#8a1420] text-white">
              Send
            </Button>
          </form>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-neutral-900 mb-12">CONTACT INFORMATION</h2>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Left Column - Address & Contact */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Main Address</h3>
                <div className="text-neutral-700 space-y-1">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=240+Stafford+Drive+North+Lethbridge+AB+T1H+6N6"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#a61827] transition-colors inline-block"
                  >
                    Lealta Building Supplies
                    <br />
                    240 Stafford Drive North
                    <br />
                    Lethbridge, AB T1H 6N6
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Contact</h3>
                <div className="text-neutral-700 space-y-2">
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#a61827]" />
                    <a href="tel:403-328-3031" className="hover:text-[#a61827]">
                      403-328-3031
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">Toll-free:</span>
                    <a href="tel:1-877-328-5300" className="hover:text-[#a61827]">
                      1-877-328-5300
                    </a>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="text-sm">F:</span>
                    <span>403-329-8098</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4 text-[#a61827]" />
                    <a href="mailto:salesdesk@lealta.supply" className="hover:text-[#a61827]">
                      salesdesk@lealta.supply
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Hours</h3>
                <div className="text-neutral-700 space-y-2">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>07:00 AM - 05:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>08:00 AM - 12:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Email Contacts */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Email</h3>
                <div className="space-y-4 text-neutral-700">
                  <div>
                    <p className="font-medium">Sales Desk, Sales People:</p>
                    <a
                      href="mailto:salesdesk@lealta.supply"
                      className="text-[#a61827] hover:underline flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      salesdesk@lealta.supply
                    </a>
                  </div>
                  <div>
                    <p className="font-medium">Brenda, Window and Exterior Door Specialist:</p>
                    <a
                      href="mailto:brenda@lealta.supply"
                      className="text-[#a61827] hover:underline flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      brenda@lealta.supply
                    </a>
                  </div>
                  <div>
                    <p className="font-medium">Ashleigh, Accounts Payable:</p>
                    <a
                      href="mailto:accounts@lealta.supply"
                      className="text-[#a61827] hover:underline flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      accounts@lealta.supply
                    </a>
                  </div>
                  <div>
                    <p className="font-medium">Laurie, General Manager:</p>
                    <a
                      href="mailto:laurie@lealta.supply"
                      className="text-[#a61827] hover:underline flex items-center gap-2"
                    >
                      <Mail className="h-4 w-4" />
                      laurie@lealta.supply
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-4">Methods of Payment</h3>
                <div className="flex gap-4 items-center">
                  <div className="bg-[#FF9900] p-3 rounded">
                    <div className="text-white font-bold text-sm">Interac</div>
                  </div>
                  <div className="bg-white p-2 rounded border">
                    <div className="text-[#EB001B] font-bold text-sm">MasterCard</div>
                  </div>
                  <div className="bg-[#1A1F71] p-3 rounded">
                    <div className="text-white font-bold text-sm">VISA</div>
                  </div>
                  <div className="bg-[#5FAD56] p-3 rounded">
                    <div className="text-white font-bold text-sm">CASH</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 bg-neutral-100">
        <div className="container mx-auto">
          <div className="rounded-lg overflow-hidden shadow-lg border-4 border-white">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2545.8691637394545!2d-112.81953668424!3d49.71661997938738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x536e86f1c5f5f5f5%3A0x5f5f5f5f5f5f5f5!2s240%20Stafford%20Dr%20N%2C%20Lethbridge%2C%20AB%20T1H%206N6!5e0!3m2!1sen!2sca!4v1234567890123!5m2!1sen!2sca"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lealta Building Supplies Location"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
