// src/utils/helpers.ts

// Simple string capitalizer
export function capitalize(str: string): string {
  if (!str) return ""
  return str.charAt(0).toUpperCase() + str.slice(1)
}

// Format date as e.g., "Apr 15, 2025"
export function formatDate(date: string | number | Date): string {
  const d = typeof date === "string" || typeof date === "number" ? new Date(date) : date
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

// Email validation using Regex (RFC 5322 Official Standard)
export function isValidEmail(email: string): boolean {
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@(([^<>()[\]\.,;:\s@"]+\.)+[^<>()[\]\.,;:\s@"]{2,})$/i
  return re.test(String(email).toLowerCase())
}

// Merge multiple class names, ignore falsy
export function cn(...classes: (string | false | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ")
}

// Generate a unique ID (good for React keys)
export function uniqueId(prefix = "id_"): string {
  return prefix + Math.random().toString(36).substr(2, 9)
}

// Truncate string with ellipsis
export function truncate(str: string, max = 25): string {
  return str.length > max ? str.slice(0, max - 1) + "…" : str
}

// Scroll smoothly to element by id
export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" })
  }
}

// Get colorful gradient css class from theme palette for a section
export function getSectionGradient(section?: string) {
  // Can extend/override gradients by section name
  switch (section) {
    case "hero":
      return "bg-gradient-to-br from-[#FFD600] via-[#FF3FB3] to-[#21D4FD]"
    case "about":
      return "bg-gradient-to-br from-[#21D4FD] via-[#B721FF] to-[#FFB443]"
    case "gallery":
      return "bg-gradient-to-br from-[#12FFF7] via-[#A3FFCB] to-[#F9EA8F]"
    case "services":
      return "bg-gradient-to-br from-[#FF97A2] via-[#FFD6E0] to-[#FFFECB]"
    case "contact":
      return "bg-gradient-to-br from-[#21D4FD] via-[#FFD600] to-[#FF3FB3]"
    case "testimonials":
      return "bg-gradient-to-br from-accent via-secondary to-[#FFFAAF]"
    default:
      return "bg-gradient-to-tr from-[#C471F5] via-[#FA71CD] to-[#FFD600]"
  }
}

// Scroll locking utility for modals/mobile nav
export function lockBodyScroll() {
  if (typeof window === "undefined") return
  document.body.style.overflow = "hidden"
}

export function unlockBodyScroll() {
  if (typeof window === "undefined") return
  document.body.style.overflow = ""
}

// Convert a string to a valid slug
export function slugify(text: string): string {
  return text
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "")
}

const helpers = {
  capitalize,
  formatDate,
  isValidEmail,
  cn,
  uniqueId,
  truncate,
  scrollToId,
  getSectionGradient,
  lockBodyScroll,
  unlockBodyScroll,
  slugify,
}

export default helpers