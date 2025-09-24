import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Container from "@/components/layout/Container"
import HeroSection from "@/components/sections/HeroSection"
import AboutSection from "@/components/sections/AboutSection"
import ServicesSection from "@/components/sections/ServicesSection"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import ContactSection from "@/components/sections/ContactSection"
import FAQsSection from "@/components/sections/FAQsSection"
import BookingSection from "@/components/sections/BookingSection"
import { useEffect } from "react"

const ScrollToTop = () => {
  useEffect(() => {
    const handleHashChange = () => {
      const { hash } = window.location
      if (hash) {
        const element = document.querySelector(hash)
        if (element) {
          element.scrollIntoView({ behavior: "smooth" })
        }
      }
    }
    handleHashChange()
    window.addEventListener("hashchange", handleHashChange, false)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])
  return null
}

function HomePage() {
  return (
    <Container>
      <main>
        <section id="home" aria-label="Hero Banner">
          <HeroSection />
        </section>
        <section id="about" aria-label="About Me" className="mt-24 sm:mt-32">
          <AboutSection />
        </section>
        <section id="portfolio" aria-label="My Work Gallery" className="mt-24 sm:mt-32">
          <ServicesSection />
        </section>
        <section id="testimonials" aria-label="Client Testimonials" className="mt-24 sm:mt-32">
          <TestimonialsSection />
        </section>
        <section id="faq" aria-label="Frequently Asked Questions" className="mt-24 sm:mt-32">
          <FAQsSection />
        </section>
        <section id="contact" aria-label="Contact Me" className="mt-24 sm:mt-32">
          <ContactSection />
        </section>
        <section id="booking" aria-label="Book a Consultation" className="mt-24 sm:mt-32 mb-32">
          <BookingSection />
        </section>
      </main>
    </Container>
  )
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-yellow-200 via-pink-100 to-fuchsia-200">
        <Header />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App