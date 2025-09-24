import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Palette, Camera, Rocket, Code } from "lucide-react"
import { motion } from "framer-motion"

const services = [
  {
    name: "Brand Identity Design",
    description:
      "Transform your business with impactful logos, dynamic typography, and memorable, cohesive branding assets that truly set you apart.",
    image:
      "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
    icon: Palette,
    accent: "from-violet-500 to-pink-500",
  },
  {
    name: "Social Media Graphics",
    description:
      "Launch bold, scroll-stopping visuals—from animated stories to polished campaign assets—tailored for today’s digital media platforms.",
    image:
      "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80",
    icon: Sparkles,
    accent: "from-yellow-400 to-orange-500",
  },
  {
    name: "Motion & Video Graphics",
    description:
      "Bring your brand to life through kinetic visuals: slick animations, branded intros, and eye-catching short-form video elements.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80",
    icon: Camera,
    accent: "from-cyan-400 to-blue-500",
  },
  {
    name: "Print & Editorial Design",
    description:
      "Intuitive layouts for magazines, packaging, posters, and brochures—print materials as vivid as your digital presence.",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
    icon: Rocket,
    accent: "from-emerald-400 to-teal-500",
  },
  {
    name: "Web & App UI Assets",
    description:
      "Modern, user-friendly website and app graphics—high-fidelity UI components, custom icons, banners, and headers.",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    icon: Code,
    accent: "from-indigo-400 to-fuchsia-500",
  },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] },
  },
}

const sectionTitle =
  "Vibrant Services that Amplify Your Brand"
const sectionDescription =
  "Explore a spectrum of creative solutions crafted to beautifully communicate your story. Each service infuses modern trends, bold color, and tailored detail for unforgettable results."

function ServicesSection() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative isolate py-20 xl:py-28 bg-gradient-to-br from-white via-fuchsia-50 to-fuchsia-100"
    >
      {/* BG gradients & noisy texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
      >
        <div className="absolute top-0 left-0 w-[40vw] h-[36vw] max-w-[550px] blur-2xl rounded-full opacity-20 bg-gradient-to-br from-pink-400 via-amber-200 to-yellow-400" />
        <div className="absolute left-[60%] top-[60%] w-96 h-96 blur-3xl opacity-25 bg-gradient-to-br from-purple-300 via-fuchsia-400 to-violet-500" />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-10">
        <header className="text-center mb-14">
          <motion.h2
            id="services-heading"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
            className="text-4xl md:text-5xl font-extrabold bg-gradient-to-br from-fuchsia-600 via-orange-500 to-amber-400 bg-clip-text text-transparent leading-tight tracking-tighter"
          >
            {sectionTitle}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="mt-4 text-lg md:text-xl text-neutral-700 max-w-xl mx-auto font-medium"
          >
            {sectionDescription}
          </motion.p>
        </header>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.name}
              variants={cardVariants}
              aria-label={service.name}
            >
              <Card className="group relative overflow-hidden px-0 py-0 rounded-3xl border-0 shadow-lg shadow-fuchsia-300/20 bg-white/80 backdrop-blur-xl !transition-transform hover:scale-[1.03] hover:shadow-2xl focus-within:scale-[1.03]">
                <div className={`relative isolate flex items-start justify-center h-52 rounded-t-3xl overflow-hidden bg-gradient-to-br ${service.accent}`}>
                  <img
                    src={service.image}
                    alt={service.name}
                    loading="lazy"
                    className="object-cover w-full h-full mix-blend-hard-light opacity-90 transition-all duration-300 group-hover:scale-105"
                  />
                  <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 shadow-md rounded-full">
                    <span className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br ${service.accent} w-16 h-16 shadow-lg ring-[4px] ring-white`}>
                      <service.icon className="w-8 h-8 text-white drop-shadow-lg" aria-hidden />
                    </span>
                  </span>
                </div>
                <CardHeader className="pt-10 pb-2 flex flex-col items-center text-center bg-transparent">
                  <Badge
                    className="mb-1 uppercase font-bold tracking-wide border-0 px-3 py-1 bg-gradient-to-br from-fuchsia-500/80 via-orange-400/70 to-pink-400/80 text-white text-xs shadow-md"
                  >
                    {service.name}
                  </Badge>
                  <CardTitle className="font-bold text-2xl tracking-tight text-neutral-900 mb-1">
                    {service.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-6 pb-7 pt-1 flex flex-col text-center gap-2">
                  <p className="text-base text-neutral-700 font-medium">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ServicesSection