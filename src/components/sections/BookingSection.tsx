import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import { toast } from "react-hot-toast"
import { Sparkles, Calendar as CalendarIcon } from "lucide-react"
import FormInput from "../forms/FormInput"
import FormTextarea from "../forms/FormTextarea"

type BookingFormState = {
  name: string
  email: string
  projectType: string
  date: Date | undefined
  details: string
}

const initialFormState: BookingFormState = {
  name: "",
  email: "",
  projectType: "",
  date: undefined,
  details: "",
}

const projectOptions = [
  "Logo Design",
  "Branding & Identity",
  "Packaging Design",
  "Web Graphics",
  "Social Media Kit",
  "Illustration",
  "Other",
]

const BookingSection: React.FC = () => {
  const [form, setForm] = useState<BookingFormState>(initialFormState)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [calendarOpen, setCalendarOpen] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleDateChange = (date: Date | undefined) => {
    setForm({ ...form, date })
    setCalendarOpen(false)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    await new Promise((resolve) => setTimeout(resolve, 1200))

    // Simple fake validation for demonstration
    if (!form.name.trim() || !form.email.includes("@") || !form.date || !form.projectType.trim()) {
      setError("Please fill all required fields with valid information.")
      setSubmitting(false)
      return
    }

    setSuccess(true)
    toast.success("Booking request sent!")
    setTimeout(() => setSuccess(false), 6000)
    setForm(initialFormState)
    setSubmitting(false)
  }

  return (
    <section
      id="booking"
      aria-labelledby="booking-heading"
      className="relative py-20 overflow-hidden bg-gradient-to-br from-[#ffe259] via-[#ff6c7d] to-[#5ac8fa] bg-no-repeat"
    >
      {/* Glass background swirl effect */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -z-10 left-0 top-0 right-0 h-full w-full"
        initial={{ opacity: 0, y: 70, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, delay: 0.2, ease: "easeInOut" }}
      >
        <div className="absolute inset-x-1/4 top-10 w-[850px] h-[850px] bg-amber-300/10 rounded-full blur-[130px]" />
        <div className="absolute right-1/3 bottom-0 w-[380px] h-[380px] bg-[#ff86e9]/20 rounded-full blur-[105px]" />
        <div className="absolute lg:left-[66%] xl:left-[72%] 2xl:left-[76%] -bottom-14 w-[400px] h-[240px] bg-cyan-400/10 rounded-3xl blur-[45px]" />
      </motion.div>

      <div className="max-w-2xl mx-auto px-4 md:px-6 z-10 relative">
        <Card className="backdrop-blur-xl bg-white/70 border-0 shadow-2xl shadow-purple-400/15 transition-all">
          <CardHeader className="text-center">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.75 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff86e9] via-[#ffe259] to-[#5ac8fa] p-2 mb-4 shadow-md shadow-yellow-300/30">
                <Sparkles className="text-white w-5 h-5" />
              </span>
              <CardTitle asChild>
                <h2
                  id="booking-heading"
                  className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-[#ff6c7d] via-[#ffe259] to-[#5ac8fa] bg-clip-text text-transparent tracking-tight drop-shadow-md"
                >
                  Book a Strategy Session
                </h2>
              </CardTitle>
              <p className="mt-3 text-md md:text-lg text-gray-700 font-medium">
                Let&apos;s collaborate and bring your next creative vision to life. Fill out the form &mdash; let&apos;s make design magic together!
              </p>
            </motion.div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} autoComplete="off" className="grid gap-6">
              <div className="grid md:grid-cols-2 gap-5">
                <FormInput
                  label="Your Name"
                  name="name"
                  type="text"
                  required
                  disabled={submitting}
                  placeholder="Alex Johnson"
                  value={form.name}
                  onChange={handleInputChange}
                  autoComplete="name"
                  aria-label="Your name"
                  theme="booking"
                />
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  disabled={submitting}
                  placeholder="alex@email.com"
                  value={form.email}
                  onChange={handleInputChange}
                  aria-label="Your email address"
                  theme="booking"
                />
              </div>
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-1.5 min-w-0">
                  <Label htmlFor="projectType" className="font-semibold text-gray-850">
                    Project Type
                  </Label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="block px-3 py-2 pr-10 rounded-lg bg-gradient-to-tr from-[#ffe259]/50 to-[#5ac8fa]/40 border border-gray-300 focus:border-[#ff6c7d] focus:ring-2 focus:ring-yellow-200/50 focus:outline-none font-medium transition shadow-md text-gray-900"
                    disabled={submitting}
                    value={form.projectType}
                    onChange={handleInputChange}
                    required
                    aria-label="Project type"
                  >
                    <option value="" disabled>
                      Select your project
                    </option>
                    {projectOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5 min-w-0 relative">
                  <Label htmlFor="date" className="font-semibold text-gray-850">
                    Preferred Call Date
                    <span className="ml-1 text-accent">*</span>
                  </Label>
                  <Button
                    size="lg"
                    variant="outline"
                    className={`w-full px-3 justify-between rounded-lg font-medium text-base bg-white/60 border-gray-300
                      hover:border-[#5ac8fa] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-indigo-400/70
                      flex items-center gap-2`}
                    type="button"
                    onClick={() => setCalendarOpen(!calendarOpen)}
                    disabled={submitting}
                    aria-label="Select preferred call date"
                    tabIndex={0}
                  >
                    {form.date ? (
                      form.date.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })
                    ) : (
                      <span className="text-gray-400">Choose a date</span>
                    )}
                    <CalendarIcon className="ml-2 h-5 w-5 text-[#5ac8fa]" aria-hidden />
                  </Button>
                  <AnimatePresence>
                    {calendarOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.94 }}
                        transition={{ duration: 0.22, type: "tween" }}
                        className="absolute z-50 mt-2 w-[min(300px,100vw-3rem)]"
                      >
                        <Card className="p-3 shadow-lg border border-yellow-200">
                          <Calendar
                            initialFocus
                            mode="single"
                            selected={form.date}
                            onSelect={handleDateChange}
                            disabled={(date) => date < new Date()}
                            aria-label="Choose preferred date for call"
                          />
                        </Card>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
              <FormTextarea
                label="Project Details"
                name="details"
                required
                value={form.details}
                disabled={submitting}
                onChange={handleInputChange}
                aria-label="Tell me about your project"
                placeholder="Describe your goals, inspirations, deadline, brand values or any details that matter. Let's build your dream together!"
                rows={5}
                theme="booking"
              />

              <div className="flex flex-col-reverse md:flex-row md:justify-between md:items-center gap-4 md:gap-0 mt-1">
                <Alert
                  variant={error ? "destructive" : "default"}
                  className={`px-5 py-2 border-none bg-transparent text-base shadow-none
                    transition-all duration-200 ${error ? "text-rose-600" : "text-green-700"} w-full ${
                    error || success ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                  tabIndex={-1}
                  aria-live="assertive"
                  aria-atomic="true"
                >
                  {error && (
                    <>
                      <AlertTitle className="sr-only">Error</AlertTitle>
                      <AlertDescription>{error}</AlertDescription>
                    </>
                  )}
                  {success && (
                    <>
                      <AlertTitle className="sr-only">Success</AlertTitle>
                      <AlertDescription>
                        Your request was received — you&apos;ll get an email response soon!
                      </AlertDescription>
                    </>
                  )}
                </Alert>
                <div className="grow flex flex-row items-stretch justify-end gap-2">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={submitting}
                    className="rounded-full py-3
                      shadow-lg shadow-[#5ac8fa]/20 bg-gradient-to-tr from-[#ff6c7d] via-[#ffe259] to-[#5ac8fa]
                      font-bold uppercase text-white tracking-wide px-8
                      hover:scale-105 focus:scale-105  duration-150
                      transition-all focus-visible:outline-none border-none"
                    aria-label={submitting ? "Submitting" : "Submit booking"}
                  >
                    {submitting ? (
                      <span>
                        <span className="inline-block animate-spin mr-2 align-middle">⏳</span>
                        Submitting...
                      </span>
                    ) : (
                      <>Request Booking</>
                    )}
                  </Button>
                </div>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}

export default BookingSection