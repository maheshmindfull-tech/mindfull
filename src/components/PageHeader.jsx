export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="studio-hero studio-grid relative border-b border-[#ded9ce] py-16 md:py-24">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {eyebrow && (
          <span className="eyebrow-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#17172d]">
            <span className="h-2 w-2 rounded-full bg-[#17172d]" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[0.98] font-semibold tracking-[-0.04em] text-[#17172d] sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {children ? (
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 md:text-xl">
            {children}
          </p>
        ) : null}
      </div>
    </header>
  )
}
