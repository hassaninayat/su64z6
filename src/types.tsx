import { ReactNode } from "react"

export type HeroData = {
  headline: string
  subheadline: string
  ctas: {
    text: string
    variant?: "default" | "secondary" | "accent" | "outline"
    href?: string
    icon?: ReactNode
  }[]
  heroImages: {
    src: string
    alt: string
    ariaLabel?: string
    objectFit?: "cover" | "contain"
    priority?: boolean
  }[]
  badges?: {
    text: string
    color?: string
    icon?: ReactNode
  }[]
  backgroundGradient?: string
  backgroundImageUrl?: string
  sectionId?: string
}

export type ServiceData = {
  id: string
  title: string
  description: string
  icon?: ReactNode
  image?: string
  features?: string[]
}

export type TestimonialData = {
  id: string
  name: string
  role?: string
  company?: string
  testimonial: string
  avatarUrl?: string
  rating?: number
}

export type AboutData = {
  headline: string
  text: string
  image: string
  highlights?: string[]
  badges?: {
    text: string
    color?: string
    icon?: ReactNode
  }[]
}

export type FAQItem = {
  question: string
  answer: string
  id?: string
}

export type ContactInfo = {
  email: string
  phone?: string
  location?: string
  socials?: {
    type:
      | "facebook"
      | "twitter"
      | "linkedin"
      | "instagram"
      | "behance"
      | "dribbble"
      | "github"
      | "x"
      | "website"
      | string
    url: string
    label?: string
    icon?: ReactNode
  }[]
  addressLines?: string[]
}

export type ContactFormFields = {
  name: string
  email: string
  message: string
}

export type BookingData = {
  success: boolean
  error?: string
  form: {
    labels: {
      name: string
      email: string
      details: string
      date?: string
    }
    placeholders: {
      name: string
      email: string
      details: string
      date?: string
    }
  }
}

export type NavItem = {
  label: string
  href: string
  icon?: ReactNode
  active?: boolean
}

export type SocialLink = {
  type: string
  url: string
  label?: string
  icon?: ReactNode
}

export type GridConfig = {
  cols: number
  gap?: number | string
  responsive?: {
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
}

export type ImageGalleryItem = {
  id: string
  src: string
  alt: string
  caption?: string
  tags?: string[]
}

export default {}