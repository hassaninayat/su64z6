import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=1200&q=80"
const HERO_ALT = "Colorful abstract design in vibrant colors"

const introText =
  "I'm Alex Rivers, a passionate graphic designer who turns ideas into striking visuals. Welcome to my creative portfolio—where vibrant colors and bold stories come to life for brands that want to stand out."

const ctaText = "View My Work"

const ctaSubtext = "Discover bold visuals, creative thinking, and unforgettable design."

const containerVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.15,
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
    },
  },
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 0.81,
    transition: { duration: 1.25, ease: [0.42, 0, 0.58, 1] },
  },
}

const HeroSection = () => (
  <section
    id="hero"
    className="relative w-full h-screen min-h-[600px] overflow-hidden flex items-center pt-12 lg:pt-0 bg-neutral-900"
    aria-label="Promotional hero banner with featured graphic"
  >
    <img
      src={HERO_IMAGE_URL}
      alt={HERO_ALT}
      className="absolute inset-0 object-cover w-full h-full select-none pointer-events-none"
      draggable={false}
      aria-hidden="true"
      loading="eager"
      style={{ zIndex: 1 }}
    />
    <motion.div
      className="absolute inset-0 bg-gradient-to-br from-pink-500/80 via-[#FCE345]/60 to-cyan-500/70"
      initial="hidden"
      animate="visible"
      variants={overlayVariants}
      style={{ zIndex: 2, backdropFilter: "blur(6px)" }}
      aria-hidden="true"
    />
    <div
      className="relative mx-auto px-6 z-10 max-w-4xl w-full flex flex-col items-center text-center"
      style={{ zIndex: 3 }}
    >
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="flex flex-col gap-8 items-center"
      >
        <div className="mb-4">
          <h1
            className="bg-gradient-to-br from-pink-500 via-yellow-300 to-cyan-400 bg-clip-text text-transparent
              drop-shadow-[0_2px_16px_rgba(201,48,251,0.26)]
              text-[2.35rem] leading-tight font-extrabold md:text-5xl lg:text-6xl tracking-tight"
            tabIndex={0}
          >
            Captivating <span className="whitespace-nowrap">Graphic Design</span><br />
            with <span className="text-cyan-400">Bright & Bold Flair</span>
          </h1>
        </div>
        <p
          className="md:text-lg text-base font-medium max-w-xl mx-auto text-stone-900/90 dark:text-neutral-50"
          tabIndex={0}
        >
          {introText}
        </p>
        <motion.div
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.99 }}
        >
          <Button
            size="lg"
            className="px-8 py-4 rounded-full font-bold text-base bg-gradient-to-r from-pink-500 via-yellow-300 to-cyan-400 shadow-2xl shadow-stone-900/10 hover:opacity-90 transition-all duration-300 outline-none ring-0 focus-visible:ring-4 focus-visible:ring-cyan-300"
            aria-label="View portfolio gallery"
            tabIndex={0}
            onClick={() => {
              const gallerySection = document.getElementById("portfolio");
              if (gallerySection) {
                gallerySection.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            {ctaText}
          </Button>
        </motion.div>
        <div className="pt-2 text-sm md:text-base text-gray-800/80 font-semibold uppercase tracking-wide select-none">
          {ctaSubtext}
        </div>
      </motion.div>
    </div>
    <div
      aria-hidden="true"
      className="absolute left-0 bottom-0 w-full z-[4] pointer-events-none"
    >
      <svg
        viewBox="0 0 1920 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-28 md:h-40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0 20C820 120 1134.74 13.6969 1920 70V120H0V20Z"
          fill="url(#wave-gradient)"
          opacity="0.6"
        />
        <defs>
          <linearGradient id="wave-gradient" x1="0%" y1="20%" x2="100%" y2="80%">
            <stop stopColor="#F472B6" />
            <stop offset="0.5" stopColor="#FCD34D" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </section>
)

export default HeroSection