import React from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

type FormInputProps = {
  id: string
  label: string
  type?: React.HTMLInputTypeAttribute
  name?: string
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void
  placeholder?: string
  autoComplete?: string
  disabled?: boolean
  required?: boolean
  error?: string
  ariaDescribedBy?: string
  className?: string
  inputClassName?: string
  maxLength?: number
  minLength?: number
}

const FormInput: React.FC<FormInputProps> = ({
  id,
  label,
  type = "text",
  name,
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  disabled = false,
  required = false,
  error,
  ariaDescribedBy,
  className = "",
  inputClassName = "",
  maxLength,
  minLength,
}) => {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <Label
        htmlFor={id}
        className="font-semibold tracking-tight text-base text-black/90 drop-shadow-sm"
      >
        {label}
        {required && <span aria-hidden="true" className="text-[color:oklch(65%_0.21_270)] ml-1 select-none">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        required={required}
        aria-invalid={!!error}
        aria-describedby={ariaDescribedBy || (error ? `${id}-error` : undefined)}
        aria-label={label}
        maxLength={maxLength}
        minLength={minLength}
        className={`
          rounded-xl border-2 border-transparent focus:border-[color:oklch(74.14%_0.18_325.65)]
          focus:ring-2 focus:ring-[color:oklch(74.14%_0.18_325.65)/70] text-black/90
          placeholder:text-slate-400 font-medium py-3 px-4
          bg-gradient-to-br from-white via-[color:oklch(95%_0.08_215)] to-[color:oklch(99%_0.05_90)]
          transition-all duration-200 shadow-xl shadow-[color:oklch(70%_0.09_310)/15]
          hover:shadow-2xl hover:shadow-[color:oklch(81%_0.18_270)/16]
          ${error ? "border-[color:oklch(70%_0.23_17)] focus:border-[color:oklch(70%_0.23_17)]" : ""}
          ${inputClassName}
        `}
      />
      {error && (
        <span
          id={`${id}-error`}
          className="mt-1 text-sm font-semibold text-[color:oklch(70%_0.23_17)]"
          role="alert"
        >
          {error}
        </span>
      )}
    </div>
  )
}

export default FormInput