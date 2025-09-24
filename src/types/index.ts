// Project-wide type definitions for portfolio content and section data

export type NavigationItem = {
  label: string
  href: string
  external?: boolean
  icon?: React.ReactNode
}

export type SocialLink = {
  platform: string
  url: string
  icon?: React.ReactNode
  ariaLabel?: string
}

export type HeroContent = {
  headline: string
  subheadline?: string
  description: string
  ctaLabel: string
  ctaHref: string
  backgroundImageUrl?: string
}

export type AboutContent = {
  name: string
  bio: string
  profileImage: string
  skills?: string[]
  experienceYears?: number
}

export type Service = {
  id: string
  title: string
  description: string
  imageUrl: string
  icon?: React.ReactNode
}

export type Testimonial = {
  id: string
  name: string
  description: string
  avatarUrl?: string
  company?: string
  role?: string
  rating?: number // 1-5
}

export type FAQ = {
  id: string
  question: string
  answer: string
}

export type ContactDetails = {
  email: string
  phone?: string
  address?: string
  socialLinks: SocialLink[]
}

export type ContactFormFields = {
  name: string
  email: string
  message: string
}

export type BookingFormFields = {
  name: string
  email: string
  projectType: string
  details: string
  desiredDate?: Date
}

export type PortfolioProject = {
  id: string
  title: string
  category: string
  mainImageUrl: string
  projectImages: string[]
  description: string
  year?: number
  client?: string
  projectUrl?: string
  tags?: string[]
}

export type BlogPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  author: string
  imageUrl?: string
  tags?: string[]
}

export type ThemeConfig = {
  primaryColor: string
  accentColor: string
  secondaryColor: string
  style: 'modern' | 'classic' | 'minimal' | 'experimental'
  darkMode: boolean
}

export interface SiteConfig {
  siteTitle: string
  logoUrl: string
  description: string
  theme: ThemeConfig
  navigation: NavigationItem[]
  contact: ContactDetails
  socialLinks: SocialLink[]
}

export interface FormError {
  field: string
  message: string
}

export interface FormStatus {
  submitting: boolean
  success: boolean
  error: string | null
}

export type GridConfig = {
  columns: number
  gap: number | string
  responsive?: {
    sm?: number
    md?: number
    lg?: number
    xl?: number
  }
}

export default {}