import { Mail, Facebook, Instagram } from "lucide-react"
import Link from "next/link"
import { Logo } from "@/components/logo"

export function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: "#252525" }}>
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Left Column - Logo and Contact */}
          <div>
            <Link href="/" className="inline-block mb-6">
              <Logo className="h-16 w-auto" />
            </Link>
            <h3 className="font-bold text-white mb-4">Contact</h3>
            <div className="space-y-1 text-neutral-400 text-sm">
              <p>Lealta Building Supplies</p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=240+Stafford+Drive+North+Lethbridge+AB+T1H+6N6"
                target="_blank"
                rel="noopener noreferrer"
                className="block hover:text-[#a61827] transition-colors"
              >
                <p>240 Stafford Drive North</p>
                <p>Lethbridge, AB T1H 6N6</p>
              </a>
              <p className="pt-3">
                <span className="text-white">📞</span>{" "}
                <a href="tel:403-328-3031" className="text-neutral-400 hover:text-[#a61827]">
                  403-328-3031
                </a>
              </p>
              <p>
                Toll-free: <span className="text-white">📞</span>{" "}
                <a href="tel:1-877-328-5300" className="text-neutral-400 hover:text-[#a61827]">
                  1-877-328-5300
                </a>
              </p>
              <a
                href="mailto:salesdesk@lealta.supply"
                className="flex items-center pt-2 hover:text-[#a61827] transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                salesdesk@lealta.supply
              </a>
            </div>
          </div>

          {/* Middle Column - Hours */}
          <div>
            <h3 className="font-bold text-white mb-4">Hours</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-neutral-400">Monday - Friday</span>
                <span className="text-white">07:00 AM - 05:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Saturday</span>
                <span className="text-white">08:00 AM - 12:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-400">Sunday</span>
                <span className="text-white">Closed</span>
              </div>
            </div>
          </div>

          {/* Right Column - Social */}
          <div>
            <h3 className="font-bold text-white mb-4">Social</h3>
            <div className="flex gap-3">
              <Link
                href="https://www.facebook.com/lealtabuildingsupplies/?ref=ts"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#a61827] p-3 rounded-full hover:bg-[#8a1420] transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="https://x.com/LealtaBuilding"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#a61827] p-3 rounded-full hover:bg-[#8a1420] transition-colors"
                aria-label="X (Twitter)"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </Link>
              <Link
                href="https://ca.pinterest.com/lealtabuildingsupplies/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#a61827] p-3 rounded-full hover:bg-[#8a1420] transition-colors"
                aria-label="Pinterest"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </Link>
              <Link
                href="https://www.instagram.com/lealtabuildingsupplies/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#a61827] p-3 rounded-full hover:bg-[#8a1420] transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-neutral-100 py-4 px-4">
        <div className="container mx-auto text-center text-neutral-600 text-sm">
          <p>
            Copyright{" "}
            <Link
              href="https://www.yellowpages.ca/bus/Alberta/Lethbridge/Lealta-Building-Supplies/2370430.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a61827] font-semibold hover:underline"
            >
              Lealta Building Supplies
            </Link>{" "}
            -{" "}
            <Link
              href="https://www.lealta.supply/_files/ugd/ba2cd3_77abcb047453409a844977eaa80a129a.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#a61827] hover:underline"
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
