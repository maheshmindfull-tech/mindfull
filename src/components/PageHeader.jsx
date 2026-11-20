export default function PageHeader({ eyebrow, title, children }) {
  return (
    <header className="relative border-b border-slate-200 bg-white py-16 md:py-24">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
            <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
            {eyebrow}
          </span>
        )}
        <h1 className="mt-5 max-w-4xl font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl md:leading-[1.1]">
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
