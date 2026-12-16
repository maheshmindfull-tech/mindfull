import { useState } from "react"
import { clients, films } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

const projects = [
  ...clients.map((client) => ({
    key: client.name,
    type: "image",
    serviceIds: client.serviceIds ?? [],
    image: client.image,
    alt: client.imageAlt,
  })),
  ...films.map((film) => ({
    key: film.id,
    type: "video",
    serviceIds: [],
    image: film.image,
    alt: film.title,
    href: film.url ?? `https://www.instagram.com/reel/${film.id}/`,
  })),
]

const filters = [
  { id: "all", label: "All" },
  { id: "branding-identity", label: "Branding", serviceIds: ["branding"] },
  {
    id: "digital-performance-marketing",
    label: "Marketing",
    serviceIds: ["digital-marketing", "performance"],
  },
  { id: "graphic-design-creative", label: "Design", serviceIds: ["graphic-design"] },
  { id: "content-writing-strategy", label: "Content", serviceIds: ["content-writing"] },
  {
    id: "website-development-ui-ux",
    label: "Development",
    serviceIds: ["websites", "ui-ux"],
  },
  { id: "collateral-advertising", label: "Advertising", serviceIds: ["collateral"] },
  { id: "film-video-production", label: "Production", projectType: "video" },
]

export default function Work() {
  usePageTitle("Selected Work & Client Case Studies · Mindfull Creative Studio")
  const [activeFilter, setActiveFilter] = useState("all")
  const selectedFilter = filters.find((filter) => filter.id === activeFilter)
  const visibleProjects =
    selectedFilter.id === "all"
      ? projects
      : selectedFilter.projectType
        ? projects.filter((project) => project.type === selectedFilter.projectType)
        : projects.filter((project) =>
            selectedFilter.serviceIds.some((serviceId) => project.serviceIds.includes(serviceId)),
          )

  return (
    <div className="overflow-hidden bg-[#fffdf8]">
      <header className="relative flex min-h-[calc(100dvh-64px)] items-center overflow-hidden border-b border-[#ded9ce] bg-[#f7f4ec] sm:min-h-[calc(100dvh-76px)]">
        <img
          src="/images/work-hero-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#fffdf8]/95 via-[#fffdf8]/75 to-transparent lg:via-[#fffdf8]/45"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full px-5 py-16 sm:px-8 md:py-24 lg:px-12 xl:px-16">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#74738a]">Mindfull / Selected work</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-[0.92] tracking-[-0.05em] text-[#17172d] sm:text-7xl md:text-8xl">
            Work that <span className="font-serif font-semibold italic">moves.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#4d4c60] md:text-xl">
            A collection of client collaborations and studio films—made to catch the eye, tell a story, and stay with you.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-[1500px] px-5 py-12 sm:px-8 md:py-16" aria-label="Portfolio projects">
        <div className="mb-10 flex gap-6 overflow-x-auto border-b border-[#ded9ce] pb-3" role="group" aria-label="Filter projects">
          {filters.map((filter) => {
            const isActive = filter.id === activeFilter
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(filter.id)}
                className={`shrink-0 border-b-2 px-0 py-2 text-xs font-extrabold uppercase tracking-[0.1em] transition-colors ${
                  isActive
                    ? "border-[#ed6647] text-[#ed6647]"
                    : "border-transparent text-[#17172d] hover:border-[#ed6647]/50 hover:text-[#ed6647]"
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" aria-live="polite">
          {visibleProjects.length === 0 ? (
            <p className="col-span-full py-12 text-center text-sm text-[#74738a]" role="status">
              No projects are currently tagged under this service.
            </p>
          ) : visibleProjects.map((project) => {
            const artwork = (
              <div className="group relative aspect-square overflow-hidden bg-[#eeeae1]">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                {project.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/90 text-[#17172d] shadow-lg transition-transform group-hover:scale-110 sm:h-14 sm:w-14">
                      <svg className="ml-1 h-5 w-5 sm:h-6 sm:w-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                )}
              </div>
            )

            return project.type === "video" ? (
              <a
                key={project.key}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`Watch ${project.alt} on Instagram`}
                className="block"
              >
                {artwork}
              </a>
            ) : (
              <div key={project.key}>{artwork}</div>
            )
          })}
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-[#74738a]">
          Service filters show only work explicitly tagged to that service. Photography represents project creative directions and campaigns produced or managed with our partner brands.
        </p>
      </section>
    </div>
  )
}
