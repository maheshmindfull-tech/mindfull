export default function PageHeader({ eyebrow, title, backgroundImage, children }) {
  return (
    <header className="studio-hero studio-grid relative flex min-h-[calc(100dvh-64px)] items-center overflow-hidden border-b border-[#ded9ce] py-16 sm:min-h-[calc(100dvh-76px)] md:py-24">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-right"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#fffdf8]/95 via-[#fffdf8]/85 to-[#fffdf8]/55 sm:via-[#fffdf8]/75 sm:to-transparent lg:via-[#fffdf8]/45"
            aria-hidden="true"
          />
        </>
      )}
      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        {eyebrow && (
          <span className="eyebrow-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#17172d]">
            <span className="h-2 w-2 rounded-full bg-[#17172d]" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-6 max-w-3xl font-serif text-4xl leading-[0.98] font-semibold tracking-[-0.04em] text-[#17172d] sm:text-6xl md:text-7xl">
          {title}
        </h1>
        {children ? (
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-700 md:text-xl">
            {children}
          </p>
        ) : null}
      </div>
    </header>
  )
}
