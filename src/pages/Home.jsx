import { Link } from "react-router-dom"
import Films from "../components/Films"
import { clients, gallery, process, services, stats, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function Home() {
  usePageTitle("Mindfull Creative Studio · Branding & Digital Marketing, Pune")

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative bg-white pt-12 pb-20 md:pt-20 md:pb-28">
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Headline & Action */}
            <div className="rise lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-slate-700 shadow-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-700" />
                Pimple Saudagar · Pune, India
              </div>

              <h1 className="mt-6 font-display text-[2.75rem] font-extrabold leading-[1.05] tracking-tight text-slate-950 sm:text-6xl md:text-7xl">
                Transforming bold ideas into{" "}
                <span className="text-slate-900 block sm:inline underline decoration-slate-300 decoration-wavy underline-offset-8">
                  iconic brands.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 sm:text-xl">
                {studio.tagline} We craft identities that resonate and high-converting marketing campaigns that consistently drive quality leads.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-[10px] bg-slate-900 px-7 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 active:bg-slate-950"
                >
                  <span>Start a Project</span>
                </Link>
                <Link
                  to="/work"
                  className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-400 hover:bg-slate-50 hover:text-slate-900"
                >
                  <span>See Selected Work</span>
                </Link>
              </div>

              {/* Trust highlights */}
              <div className="mt-12 flex flex-wrap items-center gap-8 border-t border-slate-200 pt-8 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-800 font-bold text-xs">✓</span>
                  <span className="font-medium text-slate-700">150+ Happy Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-800 font-bold text-xs">✓</span>
                  <span className="font-medium text-slate-700">200+ Delivered Projects</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-800 font-bold text-xs">✓</span>
                  <span className="font-medium text-slate-700">Real Estate & Consumer Brands</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Box */}
            <div className="rise rise-delay lg:col-span-5">
              <div className="relative overflow-hidden border border-slate-200 bg-slate-50 p-3 shadow-xs">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                  <img
                    src="/images/campaign.jpg"
                    alt="Team planning digital campaigns"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
                  <div className="absolute right-5 bottom-5 left-5 text-white">
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-300">
                      Company note
                    </p>
                    <p className="mt-1 font-display text-xl font-bold leading-snug">
                      "{studio.belief}"
                    </p>
                  </div>
                </div>

                {/* Stat Cards Grid below photo - Sharp Box Type */}
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div className="bg-slate-900 p-5 text-white">
                    <p className="font-display text-4xl font-extrabold tracking-tight">150+</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Happy Clients
                    </p>
                  </div>
                  <div className="bg-slate-800 p-5 text-white">
                    <p className="font-display text-4xl font-extrabold tracking-tight text-white">200+</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-300">
                      Projects Completed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Figures Bar */}
      <section className="border-y border-slate-200 bg-slate-50 py-10" aria-label="Key Figures">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <dl className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="border-l-2 border-slate-900 pl-4 sm:pl-6">
                <dt className="font-display text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-sm font-medium text-slate-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 md:py-32" aria-labelledby="services-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700 shadow-xs">
                Core Capabilities
              </span>
              <h2 id="services-heading" className="mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                From brand strategy to the leads that follow.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              <span>Explore all services</span>
            </Link>
          </div>

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Link
                key={service.id}
                to={`/services/${service.id}`}
                className="card-hover-glow group flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-7 shadow-xs transition-all duration-200 hover:bg-slate-100 hover:border-slate-300"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-sm font-bold tracking-widest text-slate-400 group-hover:text-black transition-colors">
                      {service.index}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-slate-600 group-hover:text-black transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-500">
                    {service.summary}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-slate-100 text-xs font-semibold text-slate-400 group-hover:text-black transition-colors">
                  Learn more
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Marquee (Continuously moving, positioned after Core Capabilities) */}
      <section className="overflow-hidden border-y border-slate-200 bg-white py-12" aria-label="Trusted Clients">
        <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Trusted by Industry Leaders Across Pune & Maharashtra
        </p>
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex items-center gap-6 pr-6">
                {[...clients, ...clients].map((client, idx) => (
                  <li key={`${copy}-${client.name}-${idx}`}>
                    <div className="flex h-22 w-56 items-center justify-center rounded-2xl border border-slate-200 bg-white px-6 py-3 shadow-xs transition-all duration-200 hover:border-slate-400">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className="max-h-12 max-w-full object-contain"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Work Showcase */}
      <section className="border-t border-slate-200 bg-white py-24 md:py-32" aria-labelledby="work-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
                Case Studies
              </span>
              <h2 id="work-heading" className="mt-4 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
                Businesses we help show up with intent.
              </h2>
            </div>
            <Link
              to="/work"
              className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-slate-900 hover:text-slate-900"
            >
              <span>View full client roster</span>
            </Link>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 3xl:grid-cols-3!">
            {clients.map((client) => (
              <article
                key={client.name}
                className="card-hover-glow group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xs transition-all duration-200"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={client.image}
                    alt={client.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
                  
                  {/* Floating Client Logo Badge */}
                  <div
                    className={`absolute bottom-4 left-4 flex h-14 w-32 items-center justify-center rounded-xl p-3 shadow-md backdrop-blur-md ${
                      client.logoOnDark ? "bg-slate-950" : "bg-white"
                    }`}
                  >
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-9 max-w-full object-contain"
                    />
                  </div>

                  <span className="absolute top-4 right-4 rounded-[10px] bg-slate-950/80 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                    {client.industry}
                  </span>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                    <span>{client.place}</span>
                    <span>{client.support}</span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900 transition-colors">
                    {client.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {client.summary}
                  </p>
                  {client.url && (
                    <a
                      href={client.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center text-sm font-semibold text-slate-900 hover:text-slate-600 transition-colors"
                    >
                      <span>Visit Live Website</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Photo Mosaic */}
      <section className="py-20 bg-slate-50 border-y border-slate-200" aria-label="Company photographs">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((photo) => (
              <div key={photo.src} className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-xs">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-64 w-full object-cover transition-transform duration-300 hover:scale-105 4xl:h-80!"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section ("How We Work") */}
      <section className="py-24 md:py-32 bg-white" aria-labelledby="process-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              The Methodology
            </span>
            <h2 id="process-heading" className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
              A calm, structured process for high-impact results.
            </h2>
          </div>

          <ol className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {process.map((item) => (
              <li
                key={item.step}
                className="relative rounded-3xl border border-slate-200 bg-slate-50/50 p-8 shadow-xs"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 font-display text-lg font-black text-white shadow-xs">
                  {item.step}
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Instagram Reel Section */}
      <Films />

      {/* High-Impact Pre-Footer CTA (Light Executive Palette) */}
      <section className="relative bg-white py-20 text-slate-900 md:py-28 border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 text-center relative z-10">
          <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-2xs">
            Let's Collaborate
          </span>
          <h2 className="mt-6 font-display text-3xl font-black tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
            Tell us what you want your brand to achieve next.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Whether you need a full rebrand, high-converting performance marketing, or custom web development, our Pune team is ready.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-[10px] bg-slate-900 px-8 py-4 text-base font-bold text-white shadow-md transition-colors hover:bg-slate-800 active:bg-slate-950"
            >
              <span>Write to us</span>
            </Link>
            <a
              href={`tel:${studio.phoneTel}`}
              className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-7 py-4 text-base font-semibold text-slate-800 shadow-2xs transition-colors hover:border-slate-900 hover:bg-slate-50"
            >
              <span>Call {studio.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
