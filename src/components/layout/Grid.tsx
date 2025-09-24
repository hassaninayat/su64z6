? `2xl:grid-cols-${cols["2xl"]}` : "",
        ]
          .filter(Boolean)
          .join(" ");

  // Compose responsive gap classes
  const gapClass =
    typeof gap === "string"
      ? gap
      : [
          gap.base ?? "gap-6",
          gap.sm ? `sm:${gap.sm}` : "",
          gap.md ? `md:${gap.md}` : "",
          gap.lg ? `lg:${gap.lg}` : "",
          gap.xl ? `xl:${gap.xl}` : "",
          gap["2xl"] ? `2xl:${gap["2xl"]}` : "",
        ]
          .filter(Boolean)
          .join(" ");

  // Creative, memorable grid frame
  return (
    <div
      className={`relative w-full
        grid
        ${colClass}
        ${gapClass}
        items-stretch
        rounded-3xl
        bg-gradient-to-br from-pink-400/20 via-yellow-300/10 to-indigo-400/20
        p-4 md:p-6
        shadow-2xl shadow-accent/10
        border border-white/10
        backdrop-blur-md
        ${className}
        `}
      aria-label={ariaLabel}
      role={role}
    >
      {children}
      {/* Decorative visual accent for the grid - modern, but subtle */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-3xl bg-gradient-to-br from-transparent via-white/5 to-[#74ffea44] opacity-60"
      />
    </div>
  );
};

export default Grid