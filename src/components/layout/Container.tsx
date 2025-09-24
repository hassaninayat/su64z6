import React from "react"

type ContainerProps = {
  children: React.ReactNode
  className?: string
}

const Container = ({ children, className = "" }: ContainerProps) => {
  return (
    <div
      className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 2xl:px-12
        py-4 md:py-8 
        ${className}
      `}
      style={{
        // Slight glassmorphic accent for creative edge
        backdropFilter: "blur(2px)",
        background:
          "linear-gradient(120deg,rgba(239,68,255,0.07) 0%,rgba(252,211,77,0.09) 47.06%,rgba(56,189,248,0.07) 100%)",
        borderRadius: "2rem",
        boxShadow: "0 3px 32px 0 rgba(68,25,165,0.08), 0 0.5px 2px rgba(239,68,255,.06)",
      }}
      aria-label="Content Section"
    >
      {children}
    </div>
  )
}

export default Container