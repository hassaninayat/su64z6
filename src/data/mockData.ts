import { HeroData, AboutData, ServiceItem, TestimonialItem, FaqItem, ContactInfo, BookingField } from "@/types"

export const heroData: HeroData = {
  heading: "Hi, I’m Alex Pierson —\na Modern Graphic Designer.",
  highlighted: "Let's turn ideas\ninto visual stories.",
  description:
    "Professional design for bold brands and creators. Discover vibrant graphics, sleek layouts, and creative solutions that make your business memorable.",
  cta: {
    label: "View Portfolio",
    link: "#portfolio",
  },
  backgroundImage:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=cover&w=1400&q=80", // Bright, colorful studio/graphic desk
  socialLinks: [
    {
      name: "Instagram",
      icon: "instagram",
      url: "https://instagram.com/alexpierson.design",
    },
    {
      name: "Dribbble",
      icon: "dribbble",
      url: "https://dribbble.com/alexpierson",
    },
    {
      name: "Behance",
      icon: "behance",
      url: "https://behance.net/alexpierson",
    }
  ]
}

export const aboutData: AboutData = {
  name: "Alex Pierson",
  tagline: "Bright. Bold. Original.",
  profileImage:
    "https://randomuser.me/api/portraits/men/44.jpg",
  bio: [
    "I'm a modern graphic designer specializing in creating vibrant brands, energetic layouts, and visuals that spark emotion. My work lives at the intersection of technology and artistry.",
    "With 8+ years of industry experience, I’ve collaborated with startups, agencies, and artists worldwide — transforming briefs into compelling design stories with real impact.",
    "I believe great design is about connection, clarity, and standing out. Whether you’re branding a business, launching a campaign, or expressing your vision, I deliver brilliant, effective solutions.",
  ],
  mission: "To empower brands and people with striking, original, and effective visual identities.",
  contact: {
    email: "contact@alexpierson.design",
    location: "Amsterdam, NL",
    phone: "+31 (0)6 1234 5678"
  }
}

export const servicesData: ServiceItem[] = [
  {
    id: "branding",
    title: "Branding & Visual Identity",
    description:
      "Distinct logos, visual systems, color strategy & brand toolkits for startups and established brands. Stand out with a cohesive, unforgettable identity.",
    icon: "Palette",
    image:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=432&q=80"
  },
  {
    id: "webdesign",
    title: "Website & App Design",
    description:
      "Impactful, user-centered web & app layouts. From wireframes to final UI, your digital touchpoints will be engaging, accessible & visually vibrant.",
    icon: "Globe",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=432&q=80"
  },
  {
    id: "illustration",
    title: "Custom Illustration",
    description:
      "Original artwork, editorial graphics, icons & illustration systems tailored for brand, editorial, or campaign projects.",
    icon: "Camera",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=432&q=80"
  },
  {
    id: "print",
    title: "Print & Editorial Design",
    description:
      "Vibrant posters, brochures, publications & packaging. Elevate physical touchpoints that delight your audiences.",
    icon: "Briefcase",
    image:
      "https://images.unsplash.com/photo-1454023492550-5696f8ff10e1?auto=format&fit=crop&w=432&q=80"
  },
  {
    id: "consulting",
    title: "Design Consulting",
    description:
      "Ideation, creative direction, and review. Revamp your branding, digital experience, or creative outreach with strategic insight.",
    icon: "Sparkles",
    image:
      "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=432&q=80"
  }
]

export const testimonialsData: TestimonialItem[] = [
  {
    id: "sophie",
    name: "Sophie van Daal",
    role: "Founder, Blossom Bridal",
    text:
      "Alex isn't just a designer, but an artist and storyteller. Our brand gained a bold identity and our customers absolutely loved the new look!",
    avatar:
      "https://randomuser.me/api/portraits/women/75.jpg"
  },
  {
    id: "mark",
    name: "Mark Trenton",
    role: "Creative Director, Studio Loop",
    text:
      "Superb sense of color and form. Alex delivered on challenging briefs with imagination and meticulous craft. Expect passion, ideas, and authentic results.",
    avatar:
      "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: "pilar",
    name: "Pilar Gomez",
    role: "Head of Design, Olo Agency",
    text:
      "Working with Alex raised our visual game. Her branding and graphics gave our campaigns punch and harmony. Highly recommended for creative projects!",
    avatar:
      "https://randomuser.me/api/portraits/women/68.jpg"
  }
]

export const faqsData: FaqItem[] = [
  {
    id: "how-work",
    question: "How do you approach new projects?",
    answer:
      "Discovery first! I dive deep into understanding your brand, vision, and goals. From there, I ideate, sketch, and prototype multiple directions to capture your unique identity."
  },
  {
    id: "time",
    question: "What’s the typical turnaround time?",
    answer:
      "It depends on the scope. Simple branding or single-illustration projects usually take 1-2 weeks. Larger, multi-platform projects may take 3-6 weeks. I’ll always provide clear timelines."
  },
  {
    id: "budget",
    question: "Do you offer flexible rates for small businesses?",
    answer:
      "Absolutely! I’m passionate about helping startups and small teams—let’s chat about creative solutions within your budget."
  },
  {
    id: "revisions",
    question: "How many revisions are included?",
    answer:
      "Most projects include 2–3 major rounds of changes to ensure excellence and your satisfaction. Clear feedback and open conversation are always prioritized!"
  },
  {
    id: "process",
    question: "Can you help if we only need a consultation or design audit?",
    answer:
      "Yes. I offer standalone consulting—perfect either as a one-off audit or ongoing creative support for your team."
  }
]

export const contactData: ContactInfo = {
  email: "contact@alexpierson.design",
  phone: "+31 (0)6 1234 5678",
  location: "Amsterdam, NL",
  social: [
    {
      name: "Instagram",
      url: "https://instagram.com/alexpierson.design"
    },
    {
      name: "Dribbble",
      url: "https://dribbble.com/alexpierson"
    },
    {
      name: "Behance",
      url: "https://behance.net/alexpierson"
    }
  ]
}

export const bookingFields: BookingField[] = [
  {
    id: "name",
    label: "Your Name",
    type: "text",
    placeholder: "e.g. Samantha Park",
    required: true
  },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    placeholder: "e.g. samantha@email.com",
    required: true
  },
  {
    id: "service",
    label: "Project Type",
    type: "select",
    options: [
      "Branding",
      "Web/App Design",
      "Illustration",
      "Print Design",
      "Consultation"
    ],
    placeholder: "Select a service",
    required: true
  },
  {
    id: "details",
    label: "Project Details",
    type: "textarea",
    placeholder: "Tell me about your project or idea...",
    required: false
  },
  {
    id: "date",
    label: "Preferred Start Date",
    type: "date",
    required: false
  }
]

export default {
  heroData,
  aboutData,
  servicesData,
  testimonialsData,
  faqsData,
  contactData,
  bookingFields
}