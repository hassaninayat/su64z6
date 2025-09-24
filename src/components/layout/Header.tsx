import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X, Mail, Instagram, Behance, Dribbble } from "lucide-react"
import Link from "next/link"

const NAV_ITEMS = [
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
]

const SOCIAL_LINKS = [
  { icon: <Instagram className="w-5 h-5" />, href: "https://instagram.com/janedoe.design", label: "Instagram" },
  { icon: <Behance className="w-5 h-5" />, href: "https://behance.net/janedoe", label: "Behance" },
  { icon: <Dribbble className="w-5 h-5" />, href: "https://dribbble.com/janedoe", label: "Dribbble" },
]

const LOGO_URL = "/logo-bright.svg"
const LOGO_ALT = "Jane Doe Design Logo"
const CONTACT_EMAIL = "contact@janedoedesign.com"

const headerGradient =
  "bg-gradient-to-br from-[#FF47A3] via-[#5DADFF] to-[#FFC947]"
const glassEffect =
  "backdrop-blur-xl bg-white/60 border border-white/30 shadow-2xl"
const mobileMenuBg =
  "bg-gradient-to-b from-pink-50/90 via-blue-50/90 to-yellow-50/90 dark:from-[#222E38]/95 dark:to-[#321F2E]/95"

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header
      className={`${headerGradient} fixed w-full z-40 top-0 left-0 ${glassEffect} transition-shadow`}
      aria-label="Main site header"
    >
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/" aria-label="Home" className="flex items-center">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-lg mr-2 ring-2 ring-offset-2 ring-accent/50">
              <img
                src={LOGO_URL}
                alt={LOGO_ALT}
                className="object-contain w-8 h-8"
                draggable={false}
              />
            </span>
            <span className="font-extrabold text-lg md:text-2xl tracking-tight text-accent drop-shadow-md uppercase select-none transition-colors">
              Jane Doe
              <span className="block text-xs font-semibold text-secondary tracking-wide leading-snug -mt-1">
                Graphic Designer
              </span>
            </span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center space-x-2 lg:space-x-5"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="relative font-semibold px-3 py-1.5 rounded-md text-md text-neutral-800 hover:text-accent transition-all duration-200 hover:bg-white/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              aria-label={item.label}
              tabIndex={0}
            >
              {item.label}
              <span
                className="absolute left-1/2 -bottom-1 w-0 h-0.5 bg-accent rounded-full transition-all duration-300 group-hover:w-5 group-focus:w-5"
                aria-hidden="true"
              />
            </Link>
          ))}
          <Button
            asChild
            className="bg-accent/80 hover:bg-accent text-white font-bold rounded-xl transition-all ml-2 shadow-md"
            size="sm"
            tabIndex={0}
            aria-label="Contact"
          >
            <a href={`mailto:${CONTACT_EMAIL}`}>
              <Mail className="w-4 h-4 mr-1" />
              Contact
            </a>
          </Button>
        </nav>

        {/* Social icons for desktop, visible on xl+ */}
        <div className="hidden xl:flex items-center ml-6 space-x-2">
          {SOCIAL_LINKS.map(({ icon, href, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/80 backdrop-blur-md border border-accent/30 hover:bg-accent hover:text-white text-accent transition-all duration-200 ring-2 ring-transparent hover:ring-yellow-300 shadow-lg"
              tabIndex={0}
            >
              {icon}
            </a>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="ml-2 flex md:hidden items-center justify-center rounded-lg border border-accent/40 p-2 bg-white/80 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          <span className="sr-only">{menuOpen ? "Close" : "Open"} main menu</span>
          {menuOpen ? (
            <X className="w-6 h-6 text-accent" aria-hidden="true" />
          ) : (
            <Menu className="w-6 h-6 text-accent" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            className={`fixed inset-0 z-50 flex flex-col md:hidden ${mobileMenuBg} ${glassEffect}`}
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40, transition: { duration: 0.13 } }}
            transition={{ type: "spring", duration: 0.32, bounce: 0.14 }}
            aria-label="Mobile navigation menu"
          >
            <div className="flex items-center justify-between px-6 pt-6 pb-2 border-b border-white/20">
              <div className="flex items-center">
                <img
                  src={LOGO_URL}
                  alt={LOGO_ALT}
                  className="w-8 h-8 mr-2"
                  draggable={false}
                />
                <span className="font-extrabold text-lg text-accent uppercase select-none tracking-wide">
                  Jane Doe
                </span>
              </div>
              <button
                type="button"
                className="flex items-center justify-center p-2 rounded-lg border border-accent/30 bg-white/80 hover:bg-white focus:outline-none"
                aria-label="Close mobile menu"
                onClick={() => setMenuOpen(false)}
              >
                <X className="w-7 h-7 text-accent" aria-hidden="true" />
              </button>
            </div>
            <ul className="flex-1 flex flex-col justify-center items-center space-y-6 pt-2 pb-4 min-h-min">
              {NAV_ITEMS.map((item) => (
                <li key={item.label} className="w-full flex justify-center">
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-bold text-lg text-accent px-4 py-3 rounded-xl hover:scale-105 hover:bg-accent/10 hover:text-yellow-600 transition-all w-11/12 text-center shadow-md"
                    tabIndex={0}
                    aria-label={item.label}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="w-full flex justify-center mt-2">
                <Button
                  asChild
                  className="w-full bg-accent/90 hover:bg-accent text-white font-bold rounded-xl transition-all shadow-lg text-lg"
                  size="lg"
                  tabIndex={0}
                  aria-label="Contact"
                >
                  <a href={`mailto:${CONTACT_EMAIL}`}>
                    <Mail className="w-5 h-5 mr-2" />
                    Contact
                  </a>
                </Button>
              </li>
            </ul>
            <div className="border-t border-white/20 px-6 py-3 flex items-center justify-between mb-2">
              <div className="flex items-center space-x-1.5 text-sm">
                {SOCIAL_LINKS.map(({ icon, href, label }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-8 h-8 rounded-full flex items-center justify-center bg-white border border-accent/20 text-accent hover:bg-accent hover:text-white transition-all duration-150 shadow"
                  >
                    {icon}
                  </a>
                ))}
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center text-neutral-800 hover:text-accent font-semibold transition-colors px-2"
                aria-label={`Email: ${CONTACT_EMAIL}`}
              >
                <Mail className="w-4 h-4 mr-1 -mt-0.5" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header