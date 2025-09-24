import { Mail, Phone, MapPin, Sparkles } from "lucide-react"
import { motion } from "framer-motion"
import ContactForm from "../forms/ContactForm"

const contactDetails = {
  email: "hello@alexmorris.design",
  phone: "+1 (323) 555-0199",
  location: "Los Angeles, CA",
  availability: "Available for freelance & collaboration",
  tagline: "Ready to bring your vision to life? Let's connect.",
  cta: "Drop me a message. I reply within 24h."
}

const ContactSection = () => {
  return (
    <section
      id="contact"
      aria-label="Contact me"
      className="relative py-20 md:py-28 bg-gradient-to-br from-[#ffd300]/10 via-[#23fff8]/5 to-[#ff52e4]/30 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="relative z-20 container mx-auto px-6 flex flex-col md:flex-row md:items-start md:justify-between gap-12">
          <div className="max-w-lg flex-1">
            <motion.h2
              className="flex items-center text-4xl md:text-5xl font-extrabold bg-gradient-to-tr from-[#FFD300] via-[#23FFF8] to-[#FF52E4] bg-clip-text text-transparent tracking-tight"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.7 }}
              viewport={{ once: true }}
            >
              <Sparkles className="w-9 h-9 mr-3 text-[#FFD300] drop-shadow-[0_5px_10px_rgba(255,211,0,0.25)]" />
              Let's Connect
            </motion.h2>
            <motion.p
              className="mt-4 text-xl text-muted-foreground/90 max-w-md font-medium"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.22, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {contactDetails.tagline}
            </motion.p>
            <div className="mt-8 flex flex-col gap-5 text-base font-medium">
              <div className="flex items-center gap-4 group">
                <Mail className="w-6 h-6 flex-shrink-0 text-[#FF52E4] group-hover:scale-110 transition-transform" aria-hidden="true" />
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="text-black/90 hover:text-[#FF52E4] transition-colors underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF52E4] rounded"
                  aria-label={`Email: ${contactDetails.email}`}
                >
                  {contactDetails.email}
                </a>
              </div>
              <div className="flex items-center gap-4 group">
                <Phone className="w-6 h-6 flex-shrink-0 text-[#23FFF8] group-hover:scale-110 transition-transform" aria-hidden="true" />
                <a
                  href={`tel:${contactDetails.phone.replace(/\D/g, "")}`}
                  className="text-black/90 hover:text-[#23FFF8] transition-colors underline-offset-4 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#23FFF8] rounded"
                  aria-label={`Phone: ${contactDetails.phone}`}
                >
                  {contactDetails.phone}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <MapPin className="w-6 h-6 flex-shrink-0 text-[#FFD300]" aria-hidden="true" />
                <span className="select-text text-black/85">{contactDetails.location}</span>
              </div>
              <div className="flex items-center gap-3 mt-1 sm:mt-2">
                <span className="block bg-[#ff52e470] px-3 py-1 rounded-full whitespace-nowrap text-xs font-semibold tracking-tight text-white shadow-md">
                  {contactDetails.availability}
                </span>
              </div>
            </div>
            <motion.p
              className="mt-8 text-[1.13rem] text-neutral-800 font-semibold tracking-tight"
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.33, duration: 0.6 }}
              viewport={{ once: true }}
            >
              {contactDetails.cta}
            </motion.p>
          </div>
          <div className="w-full md:w-[460px] mx-auto bg-white/70 shadow-2xl shadow-[#FF52E4]/10 backdrop-blur-xl rounded-3xl p-6 md:p-9 border border-[#FFD300]/10 relative">
            <div
              aria-hidden="true"
              className="hidden md:block absolute blur-3xl -z-10 pointer-events-none"
              style={{
                top: '0',
                right: '-80px',
                width: '260px',
                height: '220px',
                background: 'radial-gradient(circle at 60% 70%, #FFD300 20%, #FF52E4 65%, transparent 82%)',
                opacity: 0.6
              }}
            />
            <ContactForm />
          </div>
        </div>
        {/* Decorative background accents */}
        <span
          aria-hidden="true"
          className="absolute select-none pointer-events-none hidden md:block -left-64 -top-20 h-[380px] w-[650px] bg-gradient-to-tr from-[#23FFF820] via-[#FF52E43D] to-[#FFD30015] rounded-full blur-3xl"
        />
        <span
          aria-hidden="true"
          className="absolute select-none pointer-events-none hidden md:block bottom-0 right-0 md:-right-64 md:-bottom-16 h-48 w-[400px] bg-gradient-to-l from-[#FFD30055] to-[#FF52E420] rounded-3xl blur-[60px] rotate-2"
        />
      </motion.div>
    </section>
  )
}

export default ContactSection