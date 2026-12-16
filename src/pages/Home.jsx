import { useEffect, useRef, useState } from "react"
import { Link } from "react-router-dom"
import Films from "../components/Films"
import { clientLogos, clients, gallery, process, services, stats } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function Home() {
  const servicesRef = useRef(null)
  const [revealedServices, setRevealedServices] = useState(() => new Set())
  const [activeProcess, setActiveProcess] = useState(0)
  const [activeWorkFilter, setActiveWorkFilter] = useState("All")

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
      <section className="relative flex min-h-[calc(100dvh-76px)] items-center overflow-hidden bg-[#090914]">
        <img
          src="/images/hero-workspace.png"
          alt="Mindfull creative studio workspace"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090914]/80 via-[#090914]/35 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090914]/35 via-transparent to-[#090914]/15" />

        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 lg:px-12 xl:px-16">
          <div className="rise max-w-3xl">
            <h1 className="text-white">
              <span className="block text-[clamp(2.35rem,6.2vw,5.4rem)] leading-[0.95] font-black tracking-[-0.04em]">
                WE MAKE
              </span>
              <span className="mt-0.5 block font-serif text-[clamp(2.45rem,6.4vw,5.6rem)] leading-[0.95] font-bold italic tracking-[-0.03em]">
                brands move.
              </span>
            </h1>

            <div className="mt-5 h-[2.5px] w-44 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#a855f7] to-transparent" />

            <p className="mt-4 max-w-[440px] text-[15px] leading-[1.6] text-white/90 sm:text-[17px]">
              Strategy, identity and digital experiences for businesses ready to be remembered.
            </p>
          </div>
        </div>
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
          <dl className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-[#ded9ce]">
            {stats.map((stat) => (
              <div key={stat.label} className="px-0 md:px-6 md:first:pl-0 xl:px-8">
                <dt className="font-serif text-3xl font-semibold leading-none tracking-tight text-[#17172d] sm:text-5xl md:text-6xl">
                  {stat.value}
                </dt>
                <dd className="mt-2.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#74738a] sm:mt-3 sm:text-[11px] sm:tracking-[0.16em]">{stat.label}</dd>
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
              <h2 id="services-heading" className="mt-5 max-w-3xl text-3xl font-black leading-[0.95] tracking-[-0.04em] text-[#17172d] sm:text-5xl md:text-6xl">
                Five disciplines. <span className="font-serif font-semibold italic">One brand</span> in motion.
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#17172d] px-5 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-[#17172d] transition-colors hover:bg-[#17172d] hover:text-white"
            >
              <span>Browse all services</span>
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

                  <div className={`service-showcase-panel grid gap-6 px-4 py-6 sm:px-10 sm:py-8 md:grid-cols-2 md:items-center md:gap-12 lg:px-16 lg:py-12 ${isDark ? "bg-[#17172d] text-white" : "bg-[#eeeae1] text-[#17172d]"}`}>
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
                        Know more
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
                      className={`flex h-16 w-40 items-center justify-center rounded-2xl border px-4 py-2.5 shadow-xs transition-all duration-200 hover:border-slate-400 sm:h-22 sm:w-56 sm:px-6 sm:py-3 ${client.darkSurface ? "border-[#17172d] bg-[#17172d]" : "border-slate-200 bg-white"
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
      <section className="relative overflow-hidden border-t border-[#e9e6f2] bg-[#fbfbfe] py-20 md:py-24" aria-labelledby="work-heading">
        {/* Subtle decorative corner arcs */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-12 h-64 w-64 text-[#ede9fe]"
          viewBox="0 0 240 240"
          fill="none"
        >
          <circle cx="140" cy="100" r="115" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-6 h-72 w-72 text-[#ede9fe]"
          viewBox="0 0 260 260"
          fill="none"
        >
          <circle cx="130" cy="150" r="120" stroke="currentColor" strokeWidth="1.5" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          {/* Header */}
          <div className="text-center">
            <span className="inline-flex items-center rounded-full bg-[#f3edff] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7c3aed]">
              OUR WORK
            </span>
            <h2
              id="work-heading"
              className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[#111827] sm:text-5xl md:text-[54px]"
            >
              Selected <span className="text-[#7c3aed]">work</span>
            </h2>
            <p className="mx-auto mt-3.5 max-w-xl text-sm leading-relaxed text-[#64748b] sm:text-[15px]">
              Ideas that made an impact. Explore some of our recent projects where strategy meets creativity.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 sm:mt-8 sm:gap-2.5">
            {["All", "Branding", "Digital Marketing", "Web Development", "Graphic Design", "Performance Marketing"].map((filter) => {
              const isActive = activeWorkFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveWorkFilter(filter)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all sm:px-5 sm:py-2 sm:text-[13px] ${isActive
                      ? "bg-[#0a0a0c] text-white shadow-sm"
                      : "border border-[#e2e8f0] bg-white text-[#1f2937] hover:border-[#cbd5e1] hover:bg-[#f8fafc]"
                    }`}
                >
                  {filter}
                </button>
              )
            })}
          </div>

          {/* Asymmetric 2x2 Bento Grid */}
          {(() => {
            const workItems = [
              {
                id: "jubilee",
                category: "Branding",
                tags: ["Branding"],
                layout: "overlay-bottom-left",
                bg: "bg-[#09090d]",
                border: "border border-[#1a1a24]",
                image: "/images/work-jubilee-box.jpg",
                alt: "Jubilee luxury packaging box brand identity",
              },
              {
                id: "swastik-realty",
                category: "Web Development",
                tags: ["Web Development"],
                title: "Swastik Realty Group",
                subtitle: "Real Estate Developers Website",
                url: "https://swastikrealtygroup.com/",
                layout: "split-right-light",
                bg: "bg-[#f3f1f6]",
                border: "border border-[#eae7f0]",
                gradient: "from-transparent via-[#f3f1f6]/40 to-[#f3f1f6]/95",
                image: "/images/work-avm-laptop.jpg",
                alt: "Swastik Realty Group website on laptop",
              },
              {
                id: "tlwc",
                category: "Digital Marketing",
                tags: ["Digital Marketing", "Performance Marketing"],
                title: "TLWC",
                subtitle: "Salon & Medspa Brand Campaign",
                url: "https://tlwccanada.ca/",
                layout: "phone-mockup",
                bg: "bg-[#fdf2ec]",
                border: "border border-[#f6e4da]",
                alt: "TLWC salon and medspa brand campaign on mobile",
              },
              {
                id: "hidden-forest",
                category: "Graphic Design",
                tags: ["Graphic Design"],
                title: "The Hidden Forest",
                subtitle: "Brand Campaign",
                layout: "split-right-dark",
                bg: "bg-[#111114]",
                border: "border border-[#1f1f26]",
                gradient: "from-transparent via-[#111114]/45 to-[#111114]/95",
                image: "/images/work-hidden-forest.jpg",
                alt: "The Hidden Forest brand campaign poster",
              },
            ]

            const visibleItems =
              activeWorkFilter === "All"
                ? workItems
                : workItems.filter((item) => item.tags.includes(activeWorkFilter))

            const renderCard = (item, heightClass = "sm:h-[295px]") => {
              const isStackedMobile = item.layout === "split-right-light" || item.layout === "split-right-dark"
              const mobileHeight = item.layout === "overlay-bottom-left" ? "h-[245px]" : item.layout === "phone-mockup" ? "min-h-[210px]" : "h-auto"
              const cardClassName = `group relative ${isStackedMobile ? "flex flex-col sm:block" : "block"} ${mobileHeight} ${heightClass} overflow-hidden rounded-2xl ${item.bg} ${item.border} shadow-[0_4px_24px_rgba(15,23,42,0.04)] transition-transform duration-300 hover:-translate-y-0.5`
              const cardContent = (
                <>
                  {item.layout !== "phone-mockup" && (
                    <img
                      src={item.image}
                      alt={item.alt}
                      className={`${isStackedMobile ? "h-44 w-full object-cover object-center sm:h-full sm:object-left" : "h-full w-full object-cover object-left"} transition-transform duration-500 group-hover:scale-[1.03]`}
                    />
                  )}

                  {item.layout === "phone-mockup" ? (
                    <div className="relative flex h-full w-full items-center justify-between gap-2 px-3 py-4 sm:px-6 sm:py-0">
                      {/* Angled iPhone Mockup */}
                      <div className="relative flex h-full w-[46%] items-end justify-center pt-2 sm:w-[48%] sm:pt-5">
                        <div className="relative h-[195px] w-[112px] -rotate-3 overflow-hidden rounded-t-[22px] border-[4px] border-b-0 border-[#1c1c22] bg-white shadow-[0_18px_40px_rgba(23,23,45,0.2)] transition-transform duration-500 group-hover:scale-[1.03] sm:h-[250px] sm:w-[144px] sm:rounded-t-[26px] sm:border-[5px] sm:border-b-0">
                          {/* Notch */}
                          <div className="mx-auto mt-1.5 h-2 w-10 rounded-full bg-[#1c1c22] sm:h-2.5 sm:w-12" />
                          {/* Screen Header */}
                          <div className="flex items-center justify-between border-b border-slate-100 px-2 py-1.5 sm:px-2.5 sm:py-2">
                            <img src="/clients/tlwc-canada.png" alt="TLWC logo" className="h-4 w-auto object-contain sm:h-5" />
                            <span className="text-[6px] font-semibold uppercase tracking-wider text-slate-400 sm:text-[7px]">Medspa</span>
                          </div>
                          {/* Screen Body */}
                          <div className="px-2 pt-1.5 sm:px-2.5 sm:pt-2">
                            <p className="text-[8px] leading-[1.2] font-bold tracking-tight text-[#111827] sm:text-[9.5px]">
                              Luxury Hair, Skin &amp; Medspa Care
                            </p>
                            <div className="mt-1.5 h-20 w-full overflow-hidden rounded-lg bg-gradient-to-br from-[#f6dfd3] via-[#e7c4b0] to-[#c9977d] p-1.5 sm:mt-2 sm:h-24 sm:p-2">
                              <img
                                src="/images/services/branding.jpg"
                                alt={item.alt}
                                className="h-full w-full rounded object-cover opacity-90"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Content */}
                      <div className="flex w-[50%] flex-col justify-center pr-1 sm:w-[48%] sm:pr-4">
                        <h3 className="text-[17px] font-bold tracking-[-0.02em] text-[#111827] sm:text-[22px]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-[12px] leading-snug text-[#4b5563] sm:mt-1.5 sm:text-[14px]">
                          {item.subtitle}
                        </p>
                        <div className="mt-3.5 flex items-center gap-2 text-[11px] font-medium text-[#7c3aed] sm:mt-5 sm:gap-2.5 sm:text-[12px]">
                          <span className="h-[1.5px] w-4 bg-[#7c3aed] sm:w-5" />
                          <span>{item.category}</span>
                        </div>
                      </div>
                    </div>
                  ) : item.layout === "overlay-bottom-left" ? (
                    <>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#07070a]/90 via-[#07070a]/30 to-transparent" />
                      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8">
                        <h3 className="max-w-[240px] text-[21px] leading-[1.15] font-bold tracking-[-0.02em] text-white sm:max-w-[260px] sm:text-[28px]">
                          Building
                          <br />a stronger
                          <br />
                          brand <span className="text-[#8b5cf6]">identity</span>
                        </h3>
                        <div className="mt-3.5 flex items-center gap-2 text-[11.5px] font-medium text-[#cbd5e1] sm:mt-4 sm:gap-2.5 sm:text-[12px]">
                          <span className="h-[1.5px] w-4 bg-[#8b5cf6] sm:w-5" />
                          <span>{item.category}</span>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={`pointer-events-none hidden sm:block sm:absolute sm:inset-0 sm:bg-gradient-to-r ${item.gradient}`} />
                      <div className="flex flex-col justify-center p-5 sm:absolute sm:inset-y-0 sm:right-0 sm:w-[43%] sm:p-0 sm:pr-8 sm:pl-2">
                        <h3
                          className={`text-[18px] font-bold tracking-[-0.02em] sm:text-[22px] ${item.layout === "split-right-dark" ? "text-white" : "text-[#111827]"
                            }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`mt-1 text-[13px] leading-snug sm:mt-1.5 sm:text-[14px] ${item.layout === "split-right-dark" ? "text-[#cbd5e1]" : "text-[#4b5563]"
                            }`}
                        >
                          {item.subtitle}
                        </p>
                        <div
                          className={`mt-3.5 flex items-center gap-2 text-[11.5px] font-medium sm:mt-5 sm:gap-2.5 sm:text-[12px] ${item.layout === "split-right-dark" ? "text-[#a78bfa]" : "text-[#7c3aed]"
                            }`}
                        >
                          <span
                            className={`h-[1.5px] w-4 sm:w-5 ${item.layout === "split-right-dark" ? "bg-[#8b5cf6]" : "bg-[#7c3aed]"
                              }`}
                          />
                          <span>{item.category}</span>
                        </div>
                      </div>
                    </>
                  )}
                </>
              )

              if (item.url) {
                return (
                  <a
                    key={item.id}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className={cardClassName}
                  >
                    {cardContent}
                  </a>
                )
              }

              return (
                <Link key={item.id} to="/work" className={cardClassName}>
                  {cardContent}
                </Link>
              )
            }

            if (activeWorkFilter !== "All") {
              return (
                <div className="mt-9 grid gap-4 md:grid-cols-2">
                  {visibleItems.map((item) => renderCard(item, "h-[260px] sm:h-[290px]"))}
                </div>
              )
            }

            return (
              <div className="mt-9 space-y-4">
                <div className="grid gap-4 lg:grid-cols-[1.08fr_1.22fr]">
                  {renderCard(workItems[0], "h-[280px] sm:h-[310px]")}
                  {renderCard(workItems[1], "h-[280px] sm:h-[310px]")}
                </div>
                <div className="grid gap-4 lg:grid-cols-[0.94fr_1.36fr]">
                  {renderCard(workItems[2], "h-[245px] sm:h-[265px]")}
                  {renderCard(workItems[3], "h-[245px] sm:h-[265px]")}
                </div>
              </div>
            )
          })()}

          {/* Bottom CTA */}
          <div className="mt-10 flex justify-center">
            <Link
              to="/work"
              className="inline-flex items-center gap-2 rounded-full border border-[#cbd5e1] bg-white px-6 py-2.5 text-[13.5px] font-semibold text-[#111827] shadow-xs transition-all hover:border-[#111827] hover:bg-[#f8fafc]"
            >
              <span>View all work</span>
              <span aria-hidden="true">→</span>
            </Link>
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
      <section className="relative overflow-hidden bg-[#fbfbfe] py-20 md:py-28" aria-labelledby="process-heading">
        {/* Soft corner lavender shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full bg-[#efeafd]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#efeafd]/85"
        />

        <div className="relative z-10 mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
          <div className="grid items-center gap-10 lg:grid-cols-[0.35fr_0.65fr] lg:gap-12">
            {/* Left Column: Heading & CTA */}
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-7 bg-[#6d28d9]" />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#475569]">
                  The process
                </p>
              </div>
              <h2
                id="process-heading"
                className="mt-4 text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-[#0f172a] sm:text-5xl"
              >
                Calm thinking.{" "}
                <span className="font-serif font-bold italic text-[#6d28d9]">Bold execution.</span>
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#64748b] sm:text-[15px]">
                Ask better questions. Find sharper answers. Make better work. Repeat.
              </p>
              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-[#0f172a] bg-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.14em] text-[#0f172a] transition-colors hover:bg-[#0f172a] hover:text-white"
              >
                <span>Explore more</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Right Column: Dark Interactive Process Showcase */}
            <div className="relative">
              {/* Decorative lavender glow & concentric ring behind panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 right-12 h-64 w-64 rounded-full bg-[#d8c7fe]/60 blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 right-4 hidden h-72 w-72 rounded-full border border-[#e5dcfb] lg:block"
              >
                <span className="absolute top-6 right-9 h-2.5 w-2.5 rounded-full bg-[#6d28d9]" />
              </div>

              <div className="relative rounded-2xl bg-[#0a0916] p-4 shadow-[0_24px_64px_rgba(109,40,217,0.18)] sm:p-5">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                  {process.map((item, idx) => {
                    const isActive = activeProcess === idx

                    return (
                      <button
                        key={item.step}
                        type="button"
                        onClick={() => setActiveProcess(idx)}
                        onMouseEnter={() => setActiveProcess(idx)}
                        className={`group flex min-h-[205px] flex-col items-center justify-between rounded-xl px-5 py-6 text-center transition-all duration-300 sm:min-h-[265px] ${
                          isActive
                            ? "bg-gradient-to-b from-[#e1d0ff] via-[#efe5ff] to-[#faf7ff] text-[#0f172a] shadow-lg"
                            : "border border-white/10 bg-[#151326]/90 text-white hover:border-[#7c3aed]/50"
                        }`}
                      >
                        {/* Top Content: Icon, Title & Description */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-13 w-13 items-center justify-center rounded-full transition-colors ${
                              isActive
                                ? "bg-gradient-to-b from-[#d3bdfd] to-[#f1e8ff] text-[#6d28d9] shadow-inner"
                                : "text-[#7c3aed]"
                            }`}
                          >
                            {idx === 0 && (
                              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                                <path d="M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z" opacity="0.2" />
                                <path d="M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z" />
                              </svg>
                            )}
                            {idx === 1 && (
                              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                                <rect x="4" y="4" width="10" height="10" rx="2" />
                                <rect x="10" y="10" width="10" height="10" rx="2" />
                              </svg>
                            )}
                            {idx === 2 && (
                              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M18.5 3.5a2.12 2.12 0 0 1 3 3L11 17l-4 1 1-4 10.5-10.5z" />
                                <path d="M7 18c-1.5 0-2.5 1-2.5 2.5 0 .5-.5 1-1.5 1.5 2 0 4.5-.5 5.5-2" />
                              </svg>
                            )}
                            {idx === 3 && (
                              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M4 20V14h3v6H4zM10.5 20V10h3v10h-3zM17 20V6h3v14h-3z" />
                                <path d="M4 11l6-4 4 2 6-5" />
                                <path d="M17 4h3v3" />
                              </svg>
                            )}
                          </div>

                          <h3
                            className={`mt-4 text-xs font-extrabold uppercase tracking-[0.14em] ${
                              isActive ? "text-[#0f172a]" : "text-white"
                            }`}
                          >
                            {item.title}
                          </h3>

                          <p
                            className={`mt-2.5 text-[12px] leading-relaxed ${
                              isActive ? "text-[#334155]" : "text-[#94a3b8]"
                            }`}
                          >
                            {item.text}
                          </p>
                        </div>

                        {/* Bottom Progress Bar (no step numbers) */}
                        <div
                          className={`mt-6 h-[2px] w-full overflow-hidden rounded-full ${
                            isActive ? "bg-[#cbd5e1]" : "bg-white/10"
                          }`}
                        >
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isActive ? "w-1/3 bg-[#6d28d9]" : "w-1/4 bg-[#6d28d9]/65"
                            }`}
                          />
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Reel Section */}
      <Films />
    </div>
  )
}
