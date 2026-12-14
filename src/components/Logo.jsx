export default function Logo({ tone = "ink", className = "" }) {
  const src = tone === "light" ? "/images/mindfull-logo-light.png" : "/images/mindfull-logo.png"

  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src={src}
        alt="Mindfull Creative Technology"
        className="h-14 w-auto object-contain sm:h-16"
        loading="eager"
      />
    </span>
  )
}
