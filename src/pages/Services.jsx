import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { services, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function Services() {
  usePageTitle("Our Capabilities & Services · Mindfull Creative Studio")

  return (
    <div className="overflow-hidden">
      <PageHeader
        eyebrow="Capabilities"
        title="Strategy, design, and performance that produce real commercial growth."
        backgroundImage="/images/services-hero-bg.jpg"
      >
        Digital marketing, brand identity, content creation, high-performance web development, and campaign collateral. Each capability stands firmly on its own, but delivers the greatest impact as an integrated system.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="space-y-8">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-28 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs"
            >
              <div className="grid lg:grid-cols-12">
                <div className={`relative min-h-64 bg-slate-100 lg:col-span-5 lg:min-h-[28rem] ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center p-8 sm:p-10 lg:col-span-7">
                  <span className="font-display text-sm font-bold tracking-widest text-slate-400">
                    {service.index}
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-base font-medium text-slate-700">
                    {service.summary}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {service.details}
                  </p>
                  <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="mt-0.5 font-bold text-slate-900">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/services/${service.id}`}
                    className="mt-8 inline-flex w-fit items-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
                  >
                    <span>View {service.title}</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Conversion Banner (Light Executive Palette) */}
      <section className="border-t border-slate-200 bg-slate-50 py-20 text-slate-900 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-2xs">
              Custom Engagements
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Not sure which service fits your immediate goals?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Tell us your target audience and objectives. We’ll design a custom scope tailored to your budget and timeline.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-[10px] bg-slate-900 px-7 py-3.5 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
            >
              <span>Talk to Our Strategists</span>
            </Link>
            <a
              href={`tel:${studio.phoneTel}`}
              className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-2xs hover:border-slate-900 hover:bg-slate-50 transition-colors"
            >
              <span>Call Us</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
