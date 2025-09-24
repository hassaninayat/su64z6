import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { Sparkles, Mail, User, MessageSquare, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import FormInput from "./FormInput"
import FormTextarea from "./FormTextarea"

type FormState = {
  name: string
  email: string
  message: string
}

type ErrorState = {
  name?: string
  email?: string
  message?: string
}

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
}

const validateEmail = (email: string) =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

const ContactForm = () => {
  const [formData, setFormData] = useState<FormState>(initialState)
  const [errors, setErrors] = useState<ErrorState>({})
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const formRef = useRef<HTMLFormElement | null>(null)

  const validate = (): ErrorState => {
    const errors: ErrorState = {}
    if (!formData.name.trim()) {
      errors.name = "Please enter your name."
    }
    if (!formData.email.trim()) {
      errors.email = "Please enter your email."
    } else if (!validateEmail(formData.email)) {
      errors.email = "Enter a valid email address."
    }
    if (!formData.message.trim()) {
      errors.message = "Your message can’t be empty."
    }
    return errors
  }

  const handleChange = (field: keyof FormState, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({
      ...prev,
      [field]: undefined,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitError(null)
    const newErrors = validate()
    setErrors(newErrors)
    if (Object.keys(newErrors).length !== 0) return

    setLoading(true)
    try {
      await new Promise(r => setTimeout(r, 1400))
      setSubmitted(true)
      setFormData(initialState)
    } catch {
      setSubmitError("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleFocus = () => {
    setSubmitted(false)
    setSubmitError(null)
  }

  return (
    <motion.form
      ref={formRef}
      onSubmit={handleSubmit}
      aria-label="Contact Form"
      className="w-full max-w-xl p-8 mt-4 shadow-2xl relative rounded-2xl bg-gradient-to-br from-pink-50 via-indigo-50 to-blue-50
        border border-white/40 backdrop-blur-xl"
      initial={{ y: 48, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "anticipate" }}
    >
      <div className="mb-8 flex flex-col gap-2">
        <span className="inline-flex items-center gap-1 text-sm font-medium uppercase tracking-wider bg-gradient-to-tr from-pink-400 to-purple-500 bg-clip-text text-transparent">
          <Sparkles className="w-5 h-5" aria-hidden />
          Let’s Connect
        </span>
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
          Contact Me
        </h2>
        <p className="max-w-xl text-base text-gray-600">
          Drop a quick hello, request a quote, or ask any question.
          I'll reply within 24 hours.
        </p>
      </div>

      <div className="flex flex-col gap-5">
        <FormInput
          id="name"
          name="name"
          label="Name"
          icon={User}
          placeholder="Your full name"
          autoComplete="name"
          value={formData.name}
          onChange={v => handleChange("name", v)}
          error={errors.name}
          onFocus={handleFocus}
          aria-required="true"
          aria-invalid={!!errors.name}
        />

        <FormInput
          id="email"
          name="email"
          label="Email"
          icon={Mail}
          type="email"
          placeholder="your@email.com"
          autoComplete="email"
          value={formData.email}
          onChange={v => handleChange("email", v)}
          error={errors.email}
          onFocus={handleFocus}
          aria-required="true"
          aria-invalid={!!errors.email}
        />

        <FormTextarea
          id="message"
          name="message"
          label="Message"
          icon={MessageSquare}
          placeholder="What's your project or enquiry?"
          value={formData.message}
          onChange={v => handleChange("message", v)}
          error={errors.message}
          onFocus={handleFocus}
          aria-required="true"
          aria-invalid={!!errors.message}
          rows={5}
        />
      </div>

      <div className="mt-6 flex items-center">
        <Button
          type="submit"
          aria-label="Send message"
          size="lg"
          className="bg-gradient-to-tr from-pink-500 via-purple-500 to-blue-500 text-white font-semibold
            shadow-md hover:scale-105 transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-blue-400/70
            w-full disabled:opacity-70"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" /> Sending...
            </>
          ) : (
            <>
              <Mail className="w-5 h-5 mr-2" /> Send Message
            </>
          )}
        </Button>
      </div>

      {/* Form success and error */}
      <div className="mt-6 min-h-[56px]">
        <AnimatePresence mode="wait">
          {submitted && (
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.38, type: "spring", bounce: 0.35 }}
            >
              <Alert
                variant="default"
                className="bg-gradient-to-bl from-green-200/90 via-green-50 to-white border-green-400/50
                text-green-900 font-medium shadow-lg flex items-center gap-2"
                role="status"
              >
                <CheckCircle className="w-5 h-5 text-green-600" />
                <div>
                  <AlertTitle className="sr-only">Message Sent!</AlertTitle>
                  <AlertDescription>
                    Thank you, your message is on the way! I'll get back to you soon.
                  </AlertDescription>
                </div>
              </Alert>
            </motion.div>
          )}

          {submitError && (
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.34, type: "spring", bounce: 0.32 }}
            >
              <Alert
                variant="destructive"
                className="bg-gradient-to-bl from-red-100 via-white to-pink-50 border-red-200 shadow-lg
                  text-red-900 font-medium flex items-center gap-2"
                role="alert"
              >
                <AlertCircle className="w-5 h-5 text-red-600" />
                <div>
                  <AlertTitle className="sr-only">Error</AlertTitle>
                  <AlertDescription>
                    {submitError}
                  </AlertDescription>
                </div>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.form>
  )
}

export default ContactForm