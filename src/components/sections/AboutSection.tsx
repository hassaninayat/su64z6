import { motion } from "framer-motion"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Palette } from "lucide-react"

const BIOGRAPHY = `
Hey! I'm Alex Rivera, a passionate graphic designer who turns bold ideas into captivating visuals. With over 8 years crafting brands, campaigns, and digital experiences, I believe great design tells amazing stories.
I've collaborated with startups, creative agencies, and global brands to bring their vision to life through vibrant colors, striking layouts, and contemporary style. My expertise spans visual identities, web & print design, editorial work, packaging, and standout portfolios (yes, just like this site!).
Currently based in Barcelona, I thrive at the intersection of art and strategy—seeing every project as a playground to inspire emotion and connection.
`

const MISSION = `Transforming imagination into bold, memorable visuals that inspire, connect, and elevate brands to new vibrant heights.`

const PROFILE_IMG =
  "https://images.unsplash.com/photo-1511367461989-f85a21fda167?auto=format&fit=facearea&w=512&h=512&q=80"

const ABOUT_VARIANTS = {
  hidden: { opacity: 0, y: 50, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", duration: 1, bounce: 0.2 } },
}

const AboutSection = () => (
  <section id="about" aria-labelledby="about-heading" className="relative min-h-[80vh] py-16 md:py-28 bg-gradient-to-br from-amber-300 via-fuchsia-200 to-pink-200">
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
      <div className="absolute left-0 top-1/2 w-[120vw] h-[50vw] rounded-full bg-gradient-to-tr from-pink-400/20 via-amber-200/10 to-indigo-400/20 blur-3xl rotate-[-7deg]" />
      <div className="absolute right-[-15vw] top-8 w-[40vw] h-[40vw] bg-gradient-to-tr from-fuchsia-300/40 to-pink-400/10 rounded-full blur-2xl" />
      <div className="absolute left-1/3 top-0 w-[26vw] h-[22vw] bg-gradient-to-br from-sky-400/40 to-indigo-300/20 rounded-full blur-2xl" />
    </div>
    <motion.div
      variants={ABOUT_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      className="relative max-w-5xl mx-auto flex flex-col md:flex-row md:items-center z-10 px-6 md:px-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0, transition: { duration: 0.8, type: 'spring' } }}
        viewport={{ once: true, amount: 0.8 }}
        className="flex-shrink-0 mb-8 md:mb-0 md:mr-12 flex flex-col items-center relative z-10"
      >
        <Avatar className="w-36 h-36 md:w-44 md:h-44 border-4 border-white shadow-[0_8px_24px_rgba(255,177,200,0.29)] shadow-fuchsia-400/40 bg-pink-100/70">
          <AvatarImage src={PROFILE_IMG} alt="Alex Rivera profile portrait" />
          <AvatarFallback className="bg-gradient-to-tr from-pink-400 to-fuchsia-200 text-white font-bold text-4xl">AR</AvatarFallback>
        </Avatar>
        <Badge
          variant="default"
          className="mt-4 mb-2 uppercase rounded-full font-semibold text-white text-xs px-3 py-1 bg-gradient-to-br from-orange-500 to-pink-600 shadow-lg shadow-pink-600/20 flex items-center inline-flex gap-1 tracking-wide"
          aria-label="Graphic Designer"
        >
          <Palette className="w-4 h-4 mr-1 -ml-1" aria-hidden />
          Graphic Designer
        </Badge>
      </motion.div>

      <div className="w-full">
        <div className="mb-6 flex gap-2 items-center">
          <motion.h2
            id="about-heading"
            className="text-3xl md:text-4xl font-extrabold text-pink-800"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.65, delay: 0.12 } }}
            viewport={{ once: true }}
          >
            Hello, I’m Alex Rivera
          </motion.h2>
          <motion.span
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1, transition: { duration: 0.7, delay: 0.3 } }}
            viewport={{ once: true }}
          >
            <Sparkles
              className="w-6 h-6 text-amber-400 drop-shadow-lg animate-sparkle"
              aria-hidden
            />
          </motion.span>
        </div>
        <motion.p
          className="text-lg md:text-xl text-neutral-900/90 font-medium mb-6 max-w-prose leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.22 } }}
          viewport={{ once: true }}
        >
          {BIOGRAPHY}
        </motion.p>
        <div className="py-5 px-6 sm:py-7 sm:px-9 rounded-2xl bg-white/60 backdrop-blur-xl shadow-xl shadow-pink-400/15 border border-white/15 space-y-3 relative">
          <span className="absolute -left-5 top-3 bg-gradient-to-br from-pink-500 via-amber-400 to-fuchsia-400 w-3 h-16 rounded-full opacity-70 blur-md" aria-hidden />
          <p className="uppercase text-xs md:text-sm tracking-widest font-semibold text-fuchsia-700 mb-0 flex items-center gap-1">
            <Sparkles className="w-4 h-4 text-pink-500" aria-hidden /> MISSION STATEMENT
          </p>
          <q className="relative block mt-1 text-balance text-lg md:text-xl italic font-semibold text-sky-900">
            {MISSION}
          </q>
        </div>
      </div>
    </motion.div>
  </section>
)

export default AboutSection