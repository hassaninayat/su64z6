import { Mail, Instagram, Dribbble, Linkedin, Twitter, Behance, Copyright, MapPin } from "lucide-react"
import { Separator } from "@/components/ui/separator"

const SOCIALS = [
  {
    name: "Instagram",
    href: "https://instagram.com/creativedesigner",
    icon: Instagram,
    color: "bg-gradient-to-tr from-pink-500 via-yellow-400 to-purple-600 text-white",
    label: "Instagram Profile"
  },
  {
    name: "Behance",
    href: "https://behance.net/creativedesigner",
    icon: Behance,
    color: "bg-gradient-to-tr from-blue-500 via-sky-400 to-indigo-600 text-white",
    label: "Behance Profile"
  },
  {
    name: "Dribbble",
    href: "https://dribbble.com/creativedesigner",
    icon: Dribbble,
    color: "bg-gradient-to-tr from-pink-400 via-red-400 to-orange-300 text-white",
    label: "Dribbble Profile"
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/creativedesigner",
    icon: Linkedin,
    color: "bg-gradient-to-tr from-blue-600 via-sky-400 to-cyan-200 text-white",
    label: "LinkedIn Profile"
  },
  {
    name: "Twitter",
    href: "https://twitter.com/creativebydesigner",
    icon: Twitter,
    color: "bg-gradient-to-tr from-sky-400 via-blue-500 to-blue-600 text-white",
    label: "Twitter Profile"
  }
]

const CONTACT = {
  email: "hello@graphicdesignstudio.com",
  location: "Brooklyn, NY – Remote Worldwide"
}

const Footer = () => (
  <footer
    className="relative min-h-32 pb-4 pt-10 md:pt-20 bg-gradient-to-b from-[#fff5e0] via-[#f5d9f6]/50 to-[#e8f0fb] flex flex-col items-center w-full border-t border-white/10 z-40 overflow-hidden"
    aria-label="Site Footer"
  >
    <div className="max-w-6xl w-full px-6 flex flex-col md:flex-row justify-between items-center gap-10">
      <div className="flex flex-col items-center md:items-start gap-4 w-full md:w-auto text-center md:text-left">
        <span className="flex items-center gap-2 text-[27px] font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-tr from-pink-500 via-purple-500 to-yellow-500 select-none mb-1">
          {`Graphic Designer`}
        </span>
        <div className="flex items-center text-base gap-2 text-gray-700">
          <Mail className="h-5 w-5 text-accent mr-1" aria-hidden="true" />
          <a
            className="font-medium transition-all text-accent-foreground hover:text-primary focus-visible:outline-accent underline underline-offset-2"
            href={`mailto:${CONTACT.email}`}
            tabIndex={0}
            aria-label={`Contact by email: ${CONTACT.email}`}
          >
            {CONTACT.email}
          </a>
        </div>
        <div className="flex items-center text-sm gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" aria-hidden="true" />
          <span className="">
            {CONTACT.location}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-3">
        <nav aria-label="Social Media" className="flex gap-2 flex-wrap justify-center">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener"
              aria-label={`Visit ${s.name}`}
              className={`w-10 h-10 rounded-full flex items-center justify-center group focus-visible:ring-2 ring-offset-2 ring-offset-background outline-none transition-all ${s.color} shadow-lg hover:scale-110 hover:shadow-2xl active:scale-95 duration-200`}
            >
              <span className="sr-only">{s.label}</span>
              <s.icon className="h-5 w-5" strokeWidth={2} />
            </a>
          ))}
        </nav>
        <div className="text-xs text-muted-foreground mt-2 md:mt-0 whitespace-nowrap">
          Let’s make something extraordinary together ✦
        </div>
      </div>
    </div>
    <div className="w-full px-6 mt-10 flex flex-col items-center">
      <Separator className="bg-gradient-to-r from-transparent via-pink-300/30 to-transparent h-[2px] w-full mb-4" />
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-2">
        <div className="flex items-center text-xs text-muted-foreground tracking-wide gap-1 whitespace-nowrap select-none">
          <Copyright className="w-4 h-4 mr-1" aria-hidden="true" />
          {new Date().getFullYear()}
          <span className="mx-1">—</span>
          <span>All Rights Reserved.</span>
        </div>
        <div className="flex items-center text-[13px] gap-2">
          <a
            href="/"
            className="font-medium text-accent-foreground transition hover:text-primary focus-visible:outline-accent underline underline-offset-4"
            aria-label="Homepage"
          >
            Portfolio
          </a>
          <span className="text-base text-gray-400 select-none">•</span>
          <a
            href="/contact"
            className="font-medium text-accent-foreground transition hover:text-primary focus-visible:outline-accent underline underline-offset-4"
            aria-label="Contact Page"
          >
            Contact
          </a>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer