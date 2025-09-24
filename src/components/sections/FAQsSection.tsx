import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Sparkles } from "lucide-react"

const faqs = [
  {
    question: "What design services do you offer?",
    answer:
      "I specialize in branding, logo design, web and app UI, editorial layouts, advertising artwork, social media graphics, and more. If you have an idea in mind, let’s talk!",
  },
  {
    question: "Can I request a custom project or style?",
    answer:
      "Absolutely! Bespoke creativity is my thing. Share your vision and let's collaborate to make something uniquely you.",
  },
  {
    question: "How do I start a project with you?",
    answer:
      "Simply use the booking or contact form on my site, or connect via email/social links. I’ll follow up for a quick consult to outline your goals and next steps.",
  },
  {
    question: "What file formats will I receive?",
    answer:
      "You’ll receive optimized files for both print and web: such as SVG, PDF, PNG, JPG and source files like PSD or AI—tailored to your project’s requirements.",
  },
  {
    question: "How long will my project take?",
    answer:
      "It depends on complexity and scope, but most projects (like logos or small brand kits) are ready in 1–2 weeks. Larger projects may require extra time, but I always communicate expected timelines upfront.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Every client is unique, so project pricing is tailored to your needs. I offer flat-rate packages for common design work, as well as custom quotes for larger or specialty projects. Contact me and let’s find the right fit.",
  },
  {
    question: "Will I own the artwork you design?",
    answer:
      "Yes—when the project is complete and all payments are settled, the rights belong to you! I may share designs in my portfolio (unless you request otherwise).",
  },
  {
    question: "Can I see more of your work?",
    answer:
      "Of course—the gallery on my site is just a sneak peek. Reach out for a private showcase or follow my social channels for the latest creative drops.",
  },
]

const faqVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.10, duration: 0.55, ease: "easeOut" },
  }),
}

const FAQsSection = () => {
  return (
    <section
      id="faqs"
      aria-labelledby="faqs-title"
      className="relative z-10 w-full overflow-x-hidden py-20 px-4 bg-gradient-to-br from-[#fee140] via-[#fa709a] via-60% to-[#7ee8fa] rounded-[2.8rem] max-w-6xl mx-auto shadow-xl shadow-fuchsia-400/20 lg:px-12"
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-180px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto flex flex-col items-center max-w-2xl mb-12"
      >
        <span className="inline-flex items-center rounded-full bg-white/70 backdrop-blur-md px-4 py-1 mb-4 shadow shadow-fuchsia-300/25 text-xs font-medium uppercase text-fuchsia-800 tracking-widest select-none">
          <Sparkles className="w-4 h-4 mr-1.5 text-pink-400" strokeWidth={2.2} />
          FAQ
        </span>
        <h2
          id="faqs-title"
          className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-clip bg-gradient-to-r from-fuchsia-800 to-pink-600 text-transparent bg-clip-text mb-2 tracking-tight text-center leading-snug"
        >
          Frequently Asked
          <br className="hidden md:inline" /> Questions
        </h2>
        <p className="text-lg mt-2 text-fuchsia-900/80 font-medium text-center max-w-lg">
          Everything you wanted to know about my creative graphic design process. Still curious? Reach out!
        </p>
      </motion.div>
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="mx-auto w-full md:max-w-2xl"
      >
        <Accordion
          type="single"
          collapsible
          className="[&>div]:!border-none rounded-2xl divide-y divide-fuchsia-400/10 shadow-lg shadow-blue-400/10 bg-white/60 backdrop-blur-lg"
        >
          {faqs.map((faq, i) => (
            <motion.div
              custom={i}
              variants={faqVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              key={faq.question}
            >
              <AccordionItem value={`faq-${i}`}>
                <AccordionTrigger className="group font-semibold text-pink-900/90 hover:text-fuchsia-700 text-base lg:text-lg py-0 transition-colors focus:outline-none px-4 pr-8">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pl-4 pr-4 pb-5 pt-1 text-fuchsia-900 text-base leading-relaxed md:text-lg">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </motion.div>
    </section>
  )
}

export default FAQsSection