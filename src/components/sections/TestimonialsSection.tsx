import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { motion } from "framer-motion"

const testimonials = [
  {
    quote:
      "Working with Maya transformed our brand identity. Her logos and visuals made us unforgettable to our audience—she simply delivers magic with every design!",
    name: "Linda Bennett",
    title: "CEO, Artistry Marketing",
    image:
      "https://randomuser.me/api/portraits/women/47.jpg",
  },
  {
    quote:
      "As an app founder, I’ve hired dozens of designers—and Maya truly stands head and shoulders above. Creative, professional, ultra-reliable.",
    name: "Trevor Lambert",
    title: "Founder, FigmaBox",
    image:
      "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    quote:
      "Exceptionally vibrant creative direction! Every campaign Maya touches feels fresh, energized, and compelling. Clients consistently praise her work.",
    name: "Priya Solanki",
    title: "Creative Director, Visionary Agency",
    image:
      "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    quote:
      "I was blown away! Maya always nails the brief, no matter how ambitious the project. I trust her with every major visual need our company has.",
    name: "Jonas Mehr",
    title: "Brand Strategy Lead, Ultralight Labs",
    image:
      "https://randomuser.me/api/portraits/men/35.jpg",
  },
]

const sectionVariants = {
  hidden: { opacity: 0, y: 64 },
  visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.12, delayChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, scale: 0.93 },
  visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 200, damping: 22 } },
}

function stringToInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
}

const accentColors = [
  "from-pink-500 via-orange-400 to-yellow-400",
  "from-sky-500 via-blue-400 to-cyan-400",
  "from-violet-500 via-fuchsia-400 to-pink-500",
  "from-green-400 via-teal-400 to-blue-400",
]

const TestimonialsSection = () => (
  <section
    id="testimonials"
    aria-labelledby="testimonials-title"
    className="relative py-20 px-4 md:px-8 lg:px-0 bg-gradient-to-br
    from-[oklch(80.94%_0.19_301.12)] via-[oklch(91.47%_0.23_31.61)] 
    to-[oklch(98.18%_0.12_72.39)]"
  >
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.24 }}
      variants={sectionVariants}
      className="mx-auto max-w-5xl flex flex-col items-center"
    >
      <motion.header variants={cardVariants} className="flex flex-col items-center mb-12">
        <h2
          id="testimonials-title"
          className="text-[2.1rem] sm:text-4xl font-bold tracking-tight 
            text-transparent bg-clip-text bg-gradient-to-r 
            from-pink-600 via-rose-500 to-yellow-400
            drop-shadow-md"
        >
          Real Words. Real Impact.
        </h2>
        <p className="text-lg mt-4 font-medium text-zinc-600 max-w-xl text-center">
          See what clients say after elevating their brands with stunning design. My work blends creativity and strategy to make you unforgettable.
        </p>
      </motion.header>
      <div className="w-full grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {testimonials.map((t, idx) => (
          <motion.div
            variants={cardVariants}
            key={t.name}
            whileHover={{
              y: -8,
              scale: 1.045,
              boxShadow:
                "0 12px 34px 4px oklch(34% 0.21 33.8 / 0.18), 0 1.5px 12px 2px oklch(40% 0.10 77.7 / 0.12)",
            }}
            tabIndex={0}
            aria-label={`Testimonial from ${t.name}, ${t.title}`}
          >
            <Card
              className="h-full transition-all group bg-white bg-opacity-80 focus:outline-none focus:ring-4 
                focus:ring-rose-200 hover:shadow-rose-100/50 shadow-xl hover:scale-[1.03] border-0
                overflow-hidden relative"
            >
              <div
                className={`absolute left-0 top-0 h-[110%] w-full -z-10 blur-[34px] opacity-60 group-hover:opacity-85 
                  pointer-events-none bg-gradient-to-br
                  ${accentColors[idx % accentColors.length]}`}
                aria-hidden
              />
              <CardHeader className="flex flex-row items-center gap-3 pb-2">
                <Avatar className="h-14 w-14 ring-2 ring-offset-2 ring-[oklch(67.49%_0.24_58.51)] border-4 border-white shadow-xl shadow-pink-100/20">
                  <AvatarImage
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                  />
                  <AvatarFallback>
                    {stringToInitials(t.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col ml-2">
                  <CardTitle as="div" className="text-base md:text-lg font-bold text-pink-700 leading-snug">
                    {t.name}
                  </CardTitle>
                  <span className="text-xs font-medium text-zinc-400">{t.title}</span>
                </div>
              </CardHeader>
              <CardContent className="flex flex-1">
                <blockquote
                  className="pt-3 leading-relaxed text-md md:text-[1.02rem] font-medium font-sans 
                    text-zinc-700 dark:text-zinc-100 relative z-20"
                >
                  <span className="text-[1.65rem] -ml-2 leading-none text-opacity-40 text-pink-400 select-none">“</span>
                  {t.quote}
                  <span className="text-[1.3rem] ml-1 align-top -mt-4 text-zinc-400">&rdquo;</span>
                </blockquote>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  </section>
)

export default TestimonialsSection