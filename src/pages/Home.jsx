import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import Films from "../components/Films"
import { clientLogos, clients, gallery, process, services, stats, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function Home() {
  const servicesRef = useRef(null)
  const [revealedServices, setRevealedServices] = useState(() => new Set())
  const [activeProcess, setActiveProcess] = useState(0)

  useEffect(() => {
    const section = servicesRef.current
    if (!section) return

    if (!("IntersectionObserver" in window)) {
      setRevealedServices(new Set(services.map((service) => service.id)))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          const serviceId = entry.target.dataset.serviceReveal
          setRevealedServices((current) => new Set(current).add(serviceId))
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.08, rootMargin: "0px 0px 12% 0px" },
    )

    section.querySelectorAll("[data-service-reveal]").forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  usePageTitle("Mindfull Creative Studio · Branding & Digital Marketing, Pune")

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100dvh-76px)] overflow-hidden border-b border-[#ded9ce] bg-[#fffefa]">
        <div className="mx-auto grid min-h-[calc(100dvh-76px)] max-w-[1600px] items-center px-5 py-8 sm:px-8 lg:grid-cols-[1.08fr_.92fr] lg:px-12 lg:py-6 xl:px-16">
          <div className="rise relative z-10">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">
              <span className="h-px w-10 bg-[#17172d]" />
              Pune · Maharashtra · India
            </div>

            <h1 className="max-w-5xl text-[clamp(3.6rem,7.4vw,8.5rem)] leading-[0.82] font-black tracking-[-0.075em] text-[#17172d]">
              <span className="block">WE MAKE</span>
              <span className="block font-serif font-semibold italic tracking-[-0.06em] text-[#17172d]">brands move.</span>
            </h1>

            <div className="mt-8 flex flex-col items-start gap-7 sm:flex-row sm:items-end">
              <p className="max-w-md text-base leading-relaxed text-[#626174] sm:text-lg">
                Strategy, identity and digital experiences for businesses ready to be remembered.
              </p>
              <Link
                to="/contact"
                className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-[#17172d] py-2 pl-6 pr-2 text-sm font-bold text-white transition-all duration-300 hover:bg-[#ff805f] hover:text-[#17172d]"
              >
                Start a project
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg text-[#17172d] transition-transform duration-300 group-hover:rotate-45">
                  ↗
                </span>
              </Link>
            </div>

            <div className="mt-10 flex gap-8 text-xs font-bold uppercase tracking-[0.14em] text-[#74738a]">
              <span>150+ clients</span>
              <span>200+ projects</span>
              <span className="hidden sm:inline">12+ years</span>
            </div>
          </div>

          <div className="rise rise-delay relative hidden h-[500px] items-center justify-center lg:flex xl:h-[560px]">
            <div className="hero-orbit absolute h-[470px] w-[470px] rounded-full border border-dashed border-[#b8b5aa] xl:h-[530px] xl:w-[530px]" />
            <div className="hero-orbit-reverse absolute h-[390px] w-[390px] rounded-full border border-[#ded9ce] xl:h-[440px] xl:w-[440px]" />

            <div className="hero-art relative h-[360px] w-[360px] overflow-hidden rounded-full bg-[#17172d] shadow-[0_30px_80px_rgba(23,23,45,0.16)] xl:h-[410px] xl:w-[410px]">
              <img
                src="/images/campaign.jpg"
                alt="Creative team planning a brand campaign"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 rounded-full bg-[#17172d]/10" />
              <div className="absolute right-8 bottom-14 left-8 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.24em]">Mindfull creative studio</p>
                <p className="mt-2 font-serif text-2xl leading-tight italic">Ideas with a job to do.</p>
              </div>
            </div>

            <div className="absolute top-10 right-2 rounded-full bg-[#ff805f] px-5 py-3 text-xs font-black uppercase tracking-[0.12em] text-[#17172d]">
              Brand + growth
            </div>
            <div className="absolute bottom-12 left-2 rounded-full border border-[#ded9ce] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#17172d] shadow-sm">
              Built in Pune
            </div>
          </div>
        </div>

        <Link
          to="/contact"
          className="absolute right-0 bottom-20 hidden -translate-y-1/2 rotate-90 items-center gap-3 border-l border-[#ded9ce] bg-[#fffefa] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#17172d] lg:flex"
        >
          Start a conversation <span className="text-base">↗</span>
        </Link>
      </section>

      <section className="overflow-hidden border-b border-[#ded9ce] bg-[#17172d] py-4 text-white" aria-label="Capabilities ticker">
        <div className="kinetic-ticker-track flex">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {["Brand strategy", "Identity", "Websites", "Campaigns", "Content", "Performance"].map((item) => (
                <span key={`${copy}-${item}`} className="flex items-center text-sm font-bold uppercase tracking-[0.16em]">
                  <span className="px-7 sm:px-10">{item}</span>
                  <span className="text-[#ff805f]">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Figures Bar */}
      <section className="border-b border-[#ded9ce] bg-[#fffdf8] py-12" aria-label="Key Figures">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <dl className="grid grid-cols-2 divide-x divide-[#ded9ce] md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="px-5 first:pl-0 sm:px-8">
                <dt className="font-serif text-4xl font-semibold leading-none tracking-tight text-[#17172d] sm:text-6xl">
                  {stat.value}
                </dt>
                <dd className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#74738a]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="studio-grid bg-[#f7f5ef] py-24 md:py-32" aria-labelledby="services-heading">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">Services</p>
              <h2 id="services-heading" className="mt-5 max-w-3xl text-4xl font-black leading-[0.95] tracking-[-0.05em] text-[#17172d] sm:text-5xl md:text-6xl">
                Five disciplines. <span className="font-serif font-semibold italic">One brand</span> in motion.
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#17172d] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#17172d] transition-colors hover:bg-[#17172d] hover:text-white"
            >
              <span>Browse all services</span><span className="transition-transform group-hover:translate-x-1">↗</span>
            </Link>
          </div>

          <div className="mt-14">
            {services.slice(0, 5).map((service, index) => {
              const isDark = index % 2 === 0

              return (
                <article
                  key={service.id}
                  className="service-showcase-item pb-5"
                  data-service-reveal={service.id}
                  data-revealed={revealedServices.has(service.id)}
                  style={{
                    "--service-index": index,
                    "--service-delay": `${Math.min(index, 4) * 70}ms`,
                  }}
                >
                  <div className="service-showcase-heading grid grid-cols-[56px_minmax(0,1fr)] items-stretch gap-4 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-8">
                    <span className="flex aspect-square items-center justify-center border-r border-[#17172d]/15 bg-[#ff805f] font-sans text-xl font-extrabold tracking-tight text-[#17172d] sm:text-3xl">
                      {service.index}
                    </span>
                    <h3 className="service-showcase-title flex min-h-14 items-center text-lg font-bold tracking-[-0.025em] text-[#17172d] sm:min-h-[5.5rem] sm:text-2xl">
                      {service.title}
                    </h3>
                  </div>

                  <div className={`service-showcase-panel grid gap-8 px-6 py-8 sm:px-10 md:grid-cols-2 md:items-center md:gap-12 lg:px-16 lg:py-12 ${isDark ? "bg-[#17172d] text-white" : "bg-[#eeeae1] text-[#17172d]"}`}>
                    <p className={`max-w-xl text-sm font-medium leading-relaxed sm:text-base lg:text-lg ${isDark ? "text-white/85" : "text-[#4d4c60]"}`}>
                      {service.details}
                    </p>
                    <div>
                      <ul className={`divide-y ${isDark ? "divide-white/25" : "divide-[#17172d]/25"}`}>
                        {service.includes.map((item) => (
                          <li key={item} className="py-2.5 text-xs leading-relaxed sm:text-sm first:pt-0 last:pb-0">
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link
                        to={`/services/${service.id}`}
                        className={`mt-6 inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.15em] transition-colors ${isDark ? "border-[#ff805f] text-[#ff805f] hover:bg-[#ff805f] hover:text-[#17172d]" : "border-[#17172d] text-[#17172d] hover:bg-[#17172d] hover:text-white"}`}
                      >
                        Know more <span>↗</span>
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Client Logos Marquee (Continuously moving, positioned after Core Capabilities) */}
      <section className="overflow-hidden border-y border-slate-200 bg-white py-12" aria-label="Trusted Clients">
        <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Trusted by Brands Across Industries
        </p>
        <div className="marquee-mask overflow-hidden">
          <div className="marquee-track flex w-max items-center">
            {[0, 1].map((copy) => (
              <ul key={copy} className="flex items-center gap-6 pr-6">
                {[...clientLogos, ...clientLogos].map((client, idx) => (
                  <li key={`${copy}-${client.name}-${idx}`}>
                    <div
                      className={`flex h-22 w-56 items-center justify-center rounded-2xl border px-6 py-3 shadow-xs transition-all duration-200 hover:border-slate-400 ${
                        client.darkSurface ? "border-[#17172d] bg-[#17172d]" : "border-slate-200 bg-white"
                      }`}
                    >
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className={`${client.largeDisplay ? "max-h-16" : "max-h-12"} max-w-full object-contain`}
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
      <section className="border-t border-[#ded9ce] bg-[#f7f5ef] py-20 md:py-24" aria-labelledby="work-heading">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">Selected work</p>
              <h2 id="work-heading" className="mt-5 max-w-4xl text-5xl font-black leading-[0.92] tracking-[-0.055em] text-[#17172d] sm:text-6xl md:text-7xl">
                Built to make <span className="font-serif font-semibold italic">a mark.</span>
              </h2>
            </div>
            <Link
              to="/work"
              className="group inline-flex items-center gap-3 border-b border-[#17172d] pb-2 text-sm font-bold"
            >
              <span>View full roster</span><span className="transition-transform group-hover:translate-x-1">↗</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden border border-[#ded9ce] bg-[#ded9ce] sm:grid-cols-2 lg:grid-cols-4">
            {clients.map((client, index) => (
              <article
                key={client.name}
                className="group flex flex-col justify-between overflow-hidden bg-[#fffdf8]"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#17172d]">
                    <img
                      src={client.image}
                      alt={client.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#17172d]/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 text-[11px] font-bold tracking-[0.16em] text-white">0{index + 1}</span>
                    <span className="absolute top-3 right-3 rounded-full border border-white/30 bg-[#17172d]/50 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      {client.industry}
                    </span>
                    <div className="absolute bottom-3 left-3 flex h-10 w-28 items-center justify-center rounded-full bg-white px-3 shadow-md">
                      <img
                        src={client.logo}
                        alt={`${client.name} logo`}
                        className="max-h-7 max-w-full object-contain"
                      />
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.14em] text-[#74738a]">
                      <span>{client.place}</span>
                      <span>{client.support}</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-extrabold tracking-[-0.025em] text-[#17172d]">
                      {client.name}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#74738a]">
                      {client.summary}
                    </p>
                    {client.url && (
                      <a
                        href={client.url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center text-xs font-semibold text-slate-900 transition-colors hover:text-slate-600"
                      >
                        <span>Visit Live Website</span>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Photo Mosaic */}
      <section className="border-y border-[#ded9ce] bg-[#17172d] py-10" aria-label="Company photographs">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((photo) => (
              <div key={photo.src} className="group overflow-hidden border border-white/10 bg-white/5">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="h-64 w-full object-cover grayscale-[15%] transition-transform duration-500 group-hover:scale-[1.04] group-hover:grayscale-0 4xl:h-80!"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section ("How We Work") */}
      <section className="bg-[#fffdf8] py-20 md:py-28" aria-labelledby="process-heading">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid items-center gap-10 lg:grid-cols-[0.34fr_0.66fr] lg:gap-12">
            {/* Left Column: Heading & CTA */}
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">
                The process
              </p>
              <h2
                id="process-heading"
                className="mt-4 text-4xl font-black leading-[1.02] tracking-[-0.04em] text-[#17172d] sm:text-5xl"
              >
                Calm thinking.{" "}
                <span className="font-serif font-semibold italic">Bold execution.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#626174] sm:text-base">
                Ask better questions. Find sharper answers. Make better work. Repeat.
              </p>
              <Link
                to="/about"
                className="group mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#17172d] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#17172d] transition-colors hover:bg-[#17172d] hover:text-white"
              >
                <span>Explore more</span>
                <span className="transition-transform group-hover:translate-x-0.5">↗</span>
              </Link>
            </div>

            {/* Right Column: Dark Interactive Process Showcase */}
            <div className="bg-[#111116] px-6 py-12 sm:px-8 sm:py-16 lg:px-10 lg:py-20">
              <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {process.map((item, idx) => {
                  const isActive = activeProcess === idx

                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => setActiveProcess(idx)}
                      onMouseEnter={() => setActiveProcess(idx)}
                      className={`group flex flex-col items-center justify-center text-center transition-colors duration-300 ${
                        isActive
                          ? "h-[310px] bg-[#ff805f] p-6 text-[#17172d] shadow-xl"
                          : "h-[195px] bg-[#1c1c24] p-5 text-white hover:bg-[#252530]"
                      }`}
                    >
                      {/* Minimalist Animated Geometric Graphic */}
                      <div className="flex h-28 w-full items-center justify-center">
                        {idx === 0 && (
                          <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                            <g className="process-spin-slow">
                              <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.7" />
                              <circle cx="24" cy="28" r="2.5" fill="currentColor" />
                              <circle cx="56" cy="52" r="2.5" fill="currentColor" />
                            </g>
                            <circle cx="40" cy="40" r="14" stroke="currentColor" strokeWidth="1.2" opacity="0.9" className="process-pulse" />
                            <circle cx="40" cy="40" r="4" fill="currentColor" />
                          </svg>
                        )}
                        {idx === 1 && (
                          <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                            <line x1="16" y1="24" x2="64" y2="24" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 4" opacity="0.6" />
                            <line x1="16" y1="36" x2="64" y2="36" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 4" opacity="0.6" />
                            <line x1="16" y1="48" x2="64" y2="48" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 4" opacity="0.6" />
                            <line x1="16" y1="60" x2="64" y2="60" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 4" opacity="0.6" />
                            <circle cx="32" cy="24" r="3.5" fill={isActive ? "#17172d" : "#ff805f"} className="process-slide-a" />
                            <circle cx="50" cy="36" r="3.5" fill={isActive ? "#17172d" : "#ff805f"} className="process-slide-b" />
                            <circle cx="26" cy="48" r="3.5" fill={isActive ? "#17172d" : "#ff805f"} className="process-slide-a" />
                            <circle cx="56" cy="60" r="3.5" fill={isActive ? "#17172d" : "#ff805f"} className="process-slide-b" />
                          </svg>
                        )}
                        {idx === 2 && (
                          <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                            <path d="M16 58 C24 22, 56 22, 64 58" stroke="currentColor" strokeWidth="1.5" opacity="0.85" />
                            <g className="process-slide-a">
                              <line x1="26" y1="26" x2="54" y2="26" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
                              <circle cx="40" cy="26" r="5" fill={isActive ? "#17172d" : "#ff805f"} />
                            </g>
                            <circle cx="16" cy="58" r="3" fill="currentColor" />
                            <circle cx="64" cy="58" r="3" fill="currentColor" />
                          </svg>
                        )}
                        {idx === 3 && (
                          <svg viewBox="0 0 80 80" className="h-20 w-20" fill="none">
                            <circle cx="40" cy="40" r="24" stroke="currentColor" strokeWidth="1.2" opacity="0.5" className="process-pulse" />
                            <circle cx="40" cy="40" r="15" stroke="currentColor" strokeWidth="1.2" opacity="0.75" />
                            <circle cx="40" cy="40" r="6" fill={isActive ? "#17172d" : "#ff805f"} />
                            <g className="process-spin-reverse">
                              <circle cx="40" cy="16" r="3.5" fill={isActive ? "#17172d" : "#ff805f"} />
                              <circle cx="62" cy="44" r="3" fill={isActive ? "#17172d" : "#ff805f"} />
                            </g>
                          </svg>
                        )}
                      </div>

                      {/* Step Title & Description */}
                      <div className="mt-4">
                        <h3 className="text-xs font-extrabold uppercase tracking-[0.16em]">
                          {item.title}
                        </h3>
                        {isActive && (
                          <p className="mt-2.5 text-xs leading-relaxed text-[#17172d]/85">
                            {item.text}
                          </p>
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Reel Section */}
      <Films />

      {/* High-Impact Pre-Footer CTA (Light Executive Palette) */}
      <section className="relative overflow-hidden border-t border-[#17172d] bg-[#ff805f] py-24 text-[#17172d] md:py-32">
        <div className="absolute -right-24 -bottom-40 h-96 w-96 rounded-full border-[70px] border-white/25" />
        <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em]">Start something</p>
          <h2 className="mt-5 max-w-5xl text-5xl font-black leading-[0.92] tracking-[-0.055em] sm:text-7xl md:text-8xl">
            Make your next move <span className="font-serif font-semibold italic">unmissable.</span>
          </h2>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-[#17172d]/75">
            Full rebrand, performance marketing or a digital experience—we'll shape the right team around the outcome.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-5 rounded-full bg-[#17172d] py-2 pl-6 pr-2 text-sm font-bold text-white"
            >
              <span>Write to us</span><span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-lg text-[#17172d] transition-transform group-hover:rotate-45">↗</span>
            </Link>
            <a
              href={`tel:${studio.phoneTel}`}
              className="inline-flex items-center rounded-full border border-[#17172d] px-7 py-4 text-base font-bold text-[#17172d] transition-colors hover:bg-white"
            >
              <span>Call {studio.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
