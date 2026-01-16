"use client"
import { Phone, Mail, ChevronDown } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { usePathname } from "next/navigation"
import { Logo } from "@/components/logo"
import { motion, AnimatePresence } from "framer-motion"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false)
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <>
      {/* Top Contact Bar */}
      <div className="text-white py-2 px-4" style={{ backgroundColor: "#252525" }}>
        <div className="container mx-auto flex flex-wrap justify-between items-center text-sm">
          <div className="flex flex-wrap gap-4">
            <a
              href="https://www.google.com/maps/search/?api=1&query=240+Stafford+Drive+North+Lethbridge+AB+T1H+6N6"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#a61827] transition-colors"
            >
              240 Stafford Drive North, Lethbridge, AB T1H 6N6
            </a>
            <span className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <a href="tel:403-328-3031" className="hover:text-[#a61827]">
                403-328-3031
              </a>
              {" | "}
              <a href="tel:1-877-328-5300" className="hover:text-[#a61827]">
                1-877-328-5300
              </a>
            </span>
          </div>
          <a href="mailto:salesdesk@lealta.supply" className="flex items-center gap-2 hover:text-[#a61827]">
            <Mail className="h-4 w-4" />
            salesdesk@lealta.supply
          </a>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-b border-neutral-800 sticky top-0 z-50 shadow-sm" style={{ backgroundColor: "#252525" }}>
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center py-4">
            <Link href="/" className="flex items-center">
              <Logo className="h-12 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-6">
              <Link
                href="/"
                className={`font-medium ${isActive("/") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
              >
                HOME
              </Link>
              <div
                className="relative"
                onMouseEnter={() => setProductsDropdownOpen(true)}
                onMouseLeave={() => setProductsDropdownOpen(false)}
              >
                <Link
                  href="/products"
                  className={`font-medium ${isActive("/products") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                >
                  PRODUCTS
                </Link>
                <AnimatePresence>
                  {productsDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute left-0 top-full pt-2 w-80"
                    >
                      <div className="bg-white shadow-lg border border-neutral-200 py-2">
                        <Link
                          href="/products/windows"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          WINDOWS
                        </Link>
                        <Link
                          href="/products/exterior-doors"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          EXTERIOR DOORS
                        </Link>
                        <Link
                          href="/products/siding-roofing"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          SIDING & ROOFING
                        </Link>
                        <Link
                          href="/products/lumber"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          LUMBER
                        </Link>
                        <Link
                          href="/products/decking"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          DECKING
                        </Link>
                        <Link
                          href="/products/flooring"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          FLOORING
                        </Link>
                        <Link
                          href="/products/interior-doors-mouldings"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          INTERIOR DOORS & MOULDINGS
                        </Link>
                        <Link
                          href="/products/railings"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          RAILINGS
                        </Link>
                        <Link
                          href="/products/bath-hardware"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          BATH HARDWARE
                        </Link>
                        <Link
                          href="/products/power-tools-accessories"
                          className="block px-4 py-3 text-sm font-semibold text-neutral-700 hover:bg-[#a61827] hover:text-white transition-colors"
                        >
                          POWER TOOLS & ACCESSORIES
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link
                href="/services"
                className={`font-medium ${isActive("/services") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
              >
                OUR SERVICES
              </Link>
              <Link
                href="/news"
                className={`font-medium ${isActive("/news") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
              >
                {"WHAT'S NEW?"}
              </Link>
              <Link
                href="/blog"
                className={`font-medium ${isActive("/blog") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
              >
                BLOG
              </Link>
              <Link
                href="/about"
                className={`font-medium ${isActive("/about") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
              >
                ABOUT US
              </Link>
              <Link
                href="/contact"
                className={`font-medium ${isActive("/contact") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
              >
                CONTACT US
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-neutral-300 w-6 h-6 relative focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileMenuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute left-0 top-0 w-6 h-0.5 bg-neutral-300 block"
              />
              <motion.span
                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.1 }}
                className="absolute left-0 top-2 w-6 h-0.5 bg-neutral-300 block"
              />
              <motion.span
                animate={mobileMenuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="absolute left-0 top-4 w-6 h-0.5 bg-neutral-300 block"
              />
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="lg:hidden overflow-hidden"
              >
                <div className="pb-4 space-y-2">
                  <Link
                    href="/"
                    className={`block py-2 font-medium ${isActive("/") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    HOME
                  </Link>
                  <div>
                    <button
                      onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                      className="w-full flex items-center justify-between py-2 font-medium text-neutral-300 hover:text-[#a61827]"
                    >
                      <span>PRODUCTS</span>
                      <motion.div animate={{ rotate: mobileProductsOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown className="h-4 w-4" />
                      </motion.div>
                    </button>
                    <AnimatePresence>
                      {mobileProductsOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pl-4 space-y-1"
                        >
                          <Link
                            href="/products/windows"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            WINDOWS
                          </Link>
                          <Link
                            href="/products/exterior-doors"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            EXTERIOR DOORS
                          </Link>
                          <Link
                            href="/products/siding-roofing"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            SIDING & ROOFING
                          </Link>
                          <Link
                            href="/products/lumber"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            LUMBER
                          </Link>
                          <Link
                            href="/products/decking"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            DECKING
                          </Link>
                          <Link
                            href="/products/flooring"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            FLOORING
                          </Link>
                          <Link
                            href="/products/interior-doors-mouldings"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            INTERIOR DOORS & MOULDINGS
                          </Link>
                          <Link
                            href="/products/railings"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            RAILINGS
                          </Link>
                          <Link
                            href="/products/bath-hardware"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            BATH HARDWARE
                          </Link>
                          <Link
                            href="/products/power-tools-accessories"
                            className="block py-2 text-sm font-medium text-neutral-400 hover:text-[#a61827]"
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            POWER TOOLS & ACCESSORIES
                          </Link>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  <Link
                    href="/services"
                    className={`block py-2 font-medium ${isActive("/services") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    OUR SERVICES
                  </Link>
                  <Link
                    href="/news"
                    className={`block py-2 font-medium ${isActive("/news") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {"WHAT'S NEW?"}
                  </Link>
                  <Link
                    href="/blog"
                    className={`block py-2 font-medium ${isActive("/blog") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    BLOG
                  </Link>
                  <Link
                    href="/about"
                    className={`block py-2 font-medium ${isActive("/about") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    ABOUT US
                  </Link>
                  <Link
                    href="/contact"
                    className={`block py-2 font-medium ${isActive("/contact") ? "text-[#a61827]" : "text-neutral-300 hover:text-[#a61827]"}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    CONTACT US
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </>
  )
}
