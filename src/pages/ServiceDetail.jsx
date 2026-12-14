import { Link, Navigate, useParams } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { clients, films, services, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function ServiceDetail() {
  const { serviceId } = useParams()
  const service = services.find((item) => item.id === serviceId)
  const workItems = [
    ...clients.map((client) => ({
      key: client.name,
      kind: "image",
      src: client.image,
      alt: client.imageAlt,
    })),
    ...films.map((film) => ({
      key: film.id,
      kind: "video",
      src: film.image,
      alt: film.title,
      href: `https://www.instagram.com/reel/${film.id}/`,
    })),
  ]
  usePageTitle(
    service
      ? `${service.title} · Mindfull Creative Studio`
      : "Services · Mindfull Creative Studio",
  )

  if (!service) {
    return <Navigate to="/services" replace />
  }

  return (
    <div className="overflow-hidden">
      <PageHeader
        eyebrow={`Service ${service.index}`}
        title={service.title}
      >
        {service.summary}
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xs">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="h-72 w-full object-cover sm:h-96 lg:h-[32rem]"
              />
            </div>
            <p className="mt-6 text-sm leading-relaxed text-slate-500">
              <Link to="/services" className="font-semibold text-slate-700 hover:text-slate-950">
                All services
              </Link>
              <span className="px-2 text-slate-300">/</span>
              {service.title}
            </p>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              The work
            </span>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">{service.details}</p>

            <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-7 shadow-xs">
              <h2 className="font-display text-xl font-bold tracking-tight text-slate-900">Who it is for</h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{service.forWhom}</p>
            </div>

            <h2 className="mt-10 font-display text-xl font-bold tracking-tight text-slate-900">What is included</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {service.includes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                  <span className="mt-0.5 font-bold text-slate-900">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
            <span className="font-display text-sm font-bold tracking-widest text-slate-400">01</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              What we need from you
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              These are the requirements that let this service start cleanly. If something is missing, we will help you gather it.
            </p>
            <ol className="mt-6 space-y-3">
              {service.requirements.map((item, index) => (
                <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold text-white">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10">
            <span className="font-display text-sm font-bold tracking-widest text-slate-400">02</span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              What you leave with
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              The outcome of a {service.title} engagement.
            </p>
            <ul className="mt-6 space-y-3">
              {service.outcomes.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-relaxed text-slate-700">
                  <span className="mt-0.5 font-bold text-slate-900">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700 shadow-xs">
          How it runs
        </span>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          How {service.title} moves from brief to delivery.
        </h2>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {service.steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs">
              <span className="font-display text-sm font-bold tracking-widest text-slate-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-slate-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-20 text-slate-900 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-2xs">
              Start with this service
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Ready to talk about {service.title}?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Tell us where you are and what you need. We will shape a scope around this service, your timeline, and your budget.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to={`/contact?service=${service.id}`}
              className="inline-flex items-center rounded-[10px] bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
            >
              <span>Enquire about this</span>
            </Link>
            <a
              href={`tel:${studio.phoneTel}`}
              className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-slate-900 hover:bg-slate-50"
            >
              <span>Call us</span>
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-[#ded9ce] bg-[#f7f5ef] py-20 md:py-28" aria-labelledby="selected-work-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">From the studio</p>
              <h2 id="selected-work-heading" className="mt-4 max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.05em] text-[#17172d] sm:text-5xl md:text-6xl">
                Selected studio <span className="font-serif font-semibold italic">work.</span>
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#74738a] sm:text-base">
                A glimpse of our wider studio collaborations and published films. These projects are not presented as case studies for {service.title}.
              </p>
            </div>
            <Link
              to="/work"
              className="group inline-flex w-fit items-center gap-3 border-b border-[#17172d] pb-2 text-sm font-bold text-[#17172d]"
            >
              Explore all work <span className="transition-transform group-hover:translate-x-1">↗</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {workItems.map((item) => {
              const artwork = (
                <div className="group relative aspect-[4/3] overflow-hidden bg-[#17172d]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {item.kind === "video" && (
                    <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#17172d] shadow-lg transition-transform group-hover:scale-110">
                        <svg className="ml-1 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </span>
                    </span>
                  )}
                </div>
              )

              return item.kind === "video" ? (
                <a
                  key={item.key}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Watch ${item.alt} on Instagram`}
                  className="block overflow-hidden border border-[#ded9ce] bg-[#fffdf8]"
                >
                  {artwork}
                </a>
              ) : (
                <div key={item.key} className="overflow-hidden border border-[#ded9ce] bg-[#fffdf8]">
                  {artwork}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
