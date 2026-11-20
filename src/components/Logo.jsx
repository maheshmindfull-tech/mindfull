export default function Logo({ className = "" }) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src="/images/mindfull-logo.png"
        alt="Mindfull Creative Technology"
        className="h-14 w-auto object-contain sm:h-16"
        loading="eager"
      />
    </span>
  )
}
