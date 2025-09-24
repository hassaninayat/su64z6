import * as React from "react"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

export type FormTextareaProps = {
  id: string
  label: string
  name: string
  value: string
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  placeholder?: string
  required?: boolean
  minLength?: number
  maxLength?: number
  disabled?: boolean
  error?: string
  descriptiveText?: string
  rows?: number
  className?: string
}

const vibrantFocus =
  "focus-visible:ring-2 focus-visible:ring-accent transition-shadow duration-200"
const errorBorder = "border border-red-500"
const vibrantBorder =
  "border border-accent/70 focus:border-accent focus:ring-accent"

const FormTextarea: React.FC<FormTextareaProps> = ({
  id,
  label,
  name,
  value,
  onChange,
  placeholder,
  required = false,
  minLength,
  maxLength,
  disabled = false,
  error,
  descriptiveText,
  rows = 4,
  className = "",
}) => {
  return (
    <div className={`flex flex-col gap-2 w-full ${className}`}>
      <Label
        htmlFor={id}
        className={`font-semibold text-lg text-primary ${required ? "after:content-['*'] after:ml-1 after:text-accent" : ""
          }`}
      >
        {label}
      </Label>
      {(descriptiveText || maxLength) && (
        <div className="flex items-center justify-between mb-1 text-sm">
          {descriptiveText && (
            <span className="text-muted-foreground">{descriptiveText}</span>
          )}
          {typeof maxLength === "number" && (
            <span
              className={`px-1 rounded bg-muted text-xs tracking-wide ml-auto text-secondary-foreground font-medium ${value.length >= maxLength
                ? "text-red-500"
                : "text-accent"
                }`}
              aria-live="polite"
            >
              {value.length}/{maxLength}
            </span>
          )}
        </div>
      )}
      <Textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        minLength={minLength}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`
          bg-white bg-opacity-90 rounded-xl shadow-md outline-none font-sans text-primary transition
          placeholder:text-secondary-foreground/60
          ${error ? errorBorder : vibrantBorder}
          ${vibrantFocus}
        `}
      />
      {error && (
        <span
          id={`${id}-error`}
          className="text-red-500 text-sm mt-1 font-medium"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  )
}

export default FormTextarea