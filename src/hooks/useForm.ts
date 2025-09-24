import { useState, useCallback, ChangeEvent, FormEvent } from "react"

type ValidatorFn<T> = (value: T) => string | null

type Validators<T extends Record<string, any>> = {
  [K in keyof T]?: ValidatorFn<T[K]>[]
}

type UseFormOptions<T> = {
  initialValues: T
  validators?: Validators<T>
  onSubmit: (values: T) => Promise<void> | void
}

type FormErrors<T> = {
  [K in keyof T]?: string | null
}

function validateField<T, K extends keyof T>(
  value: T[K],
  validators?: ValidatorFn<T[K]>[]
): string | null {
  if (!validators) return null
  for (let validator of validators) {
    const error = validator(value)
    if (error) return error
  }
  return null
}

function useForm<T extends Record<string, any>>({
  initialValues,
  validators = {},
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors<T>>({})
  const [touched, setTouched] = useState<{ [K in keyof T]?: boolean }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = useCallback(
    (
      e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
      const { name, value, type, checked } = e.target
      setValues((prev) => ({
        ...prev,
        [name]:
          type === "checkbox"
            ? checked
            : value,
      }))
      if (touched[name as keyof T]) {
        setErrors((prev) => ({
          ...prev,
          [name]: validateField(
            type === "checkbox"
              ? checked
              : value,
            validators[name as keyof T]
          ),
        }))
      }
    },
    [touched, validators]
  )

  const handleBlur = useCallback(
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const { name, value, type, checked } = e.target
      setTouched((prev) => ({ ...prev, [name]: true }))
      setErrors((prev) => ({
        ...prev,
        [name]: validateField(
          type === "checkbox"
            ? checked
            : value,
          validators[name as keyof T]
        ),
      }))
    },
    [validators]
  )

  const validateAll = useCallback(() => {
    const nextErrors: FormErrors<T> = {}
    let valid = true
    for (const key in values) {
      const error = validateField(
        values[key],
        validators[key as keyof T]
      )
      if (error) {
        valid = false
        nextErrors[key] = error
      }
    }
    setErrors(nextErrors)
    return valid
  }, [validators, values])

  const handleSubmit = useCallback(
    async (e?: FormEvent) => {
      if (e) e.preventDefault()
      setTouched(Object.keys(values).reduce((acc, key) => ({ ...acc, [key]: true }), {} as typeof touched))
      const isValid = validateAll()
      if (isValid) {
        setIsSubmitting(true)
        try {
          await onSubmit(values)
        } finally {
          setIsSubmitting(false)
          setIsSubmitted(true)
        }
      }
    },
    [onSubmit, validateAll, values]
  )

  const resetForm = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitted(false)
    setIsSubmitting(false)
  }, [initialValues])

  const setFieldValue = useCallback(
    (field: keyof T, value: T[keyof T]) => {
      setValues((prev) => ({
        ...prev,
        [field]: value,
      }))
      if (touched[field]) {
        setErrors((prev) => ({
          ...prev,
          [field]: validateField(value, validators[field]),
        }))
      }
    },
    [touched, validators]
  )

  return {
    values,
    setValues,
    errors,
    touched,
    isSubmitted,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setFieldValue,
  }
}

export default useForm