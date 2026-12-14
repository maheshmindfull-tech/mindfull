import { useEffect, useState } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { services } from "../data/site"
import Logo from "./Logo"

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/corporate", label: "Corporate" },
  { to: "/industries", label: "Industries" },
  { to: "/careers", label: "Careers" },
]

function Chevron({ open }) {
  return (
    <svg
      className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? "rotate-180" : ""}`}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2.4"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileServices, setMobileServices] = useState(false)
  const location = useLocation()
  const routeKey = `${location.pathname}${location.hash}`
  const [prevRouteKey, setPrevRouteKey] = useState(routeKey)
  const activeService = services.find((service) => location.pathname === `/services/${service.id}`)

  if (routeKey !== prevRouteKey) {
    setPrevRouteKey(routeKey)
    setOpen(false)
    setServicesOpen(false)
    setMobileServices(false)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-1 rounded-full px-4 py-2 text-sm transition-all duration-150 ${isActive
      ? "bg-[#17172d] text-white font-bold"
      : "text-[#4d4c60] hover:text-[#17172d] hover:bg-[#eeeae1] font-medium"
    }`

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-200 ${scrolled || open
          ? "border-b border-[#ded9ce] bg-[#fffdf8]/95 shadow-xs backdrop-blur-md"
          : "border-b border-[#ded9ce]/70 bg-[#f7f5ef]/90 backdrop-blur-md"
          }`}
      >
        <div className="relative mx-auto flex h-16 sm:h-[4.75rem] max-w-7xl items-center justify-between px-5 sm:px-8">
          <div className="flex items-center">
            <NavLink
              to="/"
              end
              aria-label="Mindfull Creative Studio, home"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2"
            >
              <Logo />
            </NavLink>
          </div>

          <nav
            className="absolute left-1/2 hidden -translate-x-1/2 items-center md:flex"
            aria-label="Primary Navigation"
          >
            <div className="flex items-center gap-1">
              {links.map((link) =>
                link.to === "/services" ? (
                  <div
                    key={link.to}
                    className="relative"
                    onMouseEnter={() => setServicesOpen(true)}
                    onMouseLeave={() => setServicesOpen(false)}
                    onFocus={() => setServicesOpen(true)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) {
                        setServicesOpen(false)
                      }
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Escape") setServicesOpen(false)
                    }}
                  >
                    <NavLink
                      to={link.to}
                      className={linkClass}
                      aria-haspopup="true"
                      aria-expanded={servicesOpen}
                    >
                      <span className="whitespace-nowrap">
                        {activeService ? activeService.title : link.label}
                      </span>
                      <Chevron open={servicesOpen} />
                    </NavLink>

                    {servicesOpen && (
                    <div className="absolute top-full left-1/2 z-50 w-64 max-w-[calc(100vw-2.5rem)] -translate-x-1/2 pt-3">
                      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-xl">
                        <div className="flex flex-col gap-0.5">
                          <NavLink
                            to="/services"
                            end
                            onClick={() => setServicesOpen(false)}
                            className={({ isActive }) =>
                              `flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                                isActive
                                  ? "bg-[#17172d] text-white"
                                  : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                              }`
                            }
                          >
                            {({ isActive }) => (
                              <>
                                <span>All Services</span>
                                {isActive && <span className="h-2 w-2 rounded-full bg-[#ff805f]" />}
                              </>
                            )}
                          </NavLink>
                          <div className="my-1 border-t border-slate-100" />
                          {services.map((service) => (
                            <NavLink
                              key={service.id}
                              to={`/services/${service.id}`}
                              onClick={() => setServicesOpen(false)}
                              className={({ isActive }) =>
                                `flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                                  isActive
                                    ? "bg-[#17172d] text-white"
                                    : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                                }`
                              }
                            >
                              {({ isActive }) => (
                                <>
                                  <span>{service.title}</span>
                                  {isActive && <span className="h-2 w-2 rounded-full bg-[#ff805f]" />}
                                </>
                              )}
                            </NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                    )}
                  </div>
                ) : (
                  <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                    {link.label}
                  </NavLink>
                ),
              )}
            </div>
          </nav>

          <div className="flex items-center gap-3">
            <NavLink
              to="/contact"
              className="hidden md:inline-flex items-center rounded-full bg-[#17172d] px-5 py-2.5 text-sm font-bold text-white shadow-xs transition-all hover:-translate-y-0.5 hover:bg-[#ff805f] hover:text-[#17172d]"
            >
              <span>Contact</span>
            </NavLink>

            <button
              type="button"
              className="relative z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white shadow-xs transition-colors hover:bg-slate-50 active:bg-slate-100 md:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              onClick={() =>
                setOpen((prev) => {
                  const next = !prev
                  if (!next) setMobileServices(false)
                  return next
                })
              }
            >
              {open ? (
                <svg className="h-5 w-5 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5 text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          className="fixed inset-0 top-16 z-40 bg-slate-900/30 backdrop-blur-xs sm:top-[4.75rem] md:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {open && (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 top-16 z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-100 bg-white px-6 py-6 shadow-2xl sm:top-[4.75rem] md:hidden"
        >
          <div className="flex flex-col">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.25em] text-slate-400">
              Navigation
            </p>
            <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
              {links.map((link) =>
                link.to === "/services" ? (
                  <div key={link.to}>
                    <div className="flex items-center gap-1">
                      <NavLink
                        to={link.to}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `flex flex-1 items-center rounded-[10px] px-4 py-3 text-lg font-bold tracking-tight transition-colors ${isActive
                            ? "bg-slate-100 text-slate-950"
                            : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                          }`
                        }
                      >
                        {activeService ? activeService.title : link.label}
                      </NavLink>
                      <button
                        type="button"
                        className="inline-flex h-12 w-12 items-center justify-center rounded-[10px] text-slate-700 hover:bg-slate-50"
                        aria-expanded={mobileServices}
                        aria-controls="mobile-services"
                        aria-label={mobileServices ? "Hide services" : "Show services"}
                        onClick={() => setMobileServices((prev) => !prev)}
                      >
                        <Chevron open={mobileServices} />
                      </button>
                    </div>
                    {mobileServices && (
                      <ul id="mobile-services" className="mt-1 mb-2 ml-3 space-y-1 border-l border-slate-200 pl-3">
                        <li>
                          <NavLink
                            to="/services"
                            end
                            onClick={() => {
                              setOpen(false)
                              setMobileServices(false)
                            }}
                            className={({ isActive }) =>
                              `block rounded-[10px] px-3 py-2 text-sm font-semibold transition-colors ${
                                isActive
                                  ? "bg-[#17172d] text-white"
                                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                              }`
                            }
                          >
                            All Services
                          </NavLink>
                        </li>
                        {services.map((service) => (
                          <li key={service.id}>
                            <NavLink
                              to={`/services/${service.id}`}
                              onClick={() => setOpen(false)}
                              className={({ isActive }) =>
                                `block rounded-[10px] px-3 py-2 text-sm font-semibold transition-colors ${isActive
                                  ? "bg-slate-100 text-slate-950"
                                  : "text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                                }`
                              }
                            >
                              {service.title}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.end}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center rounded-[10px] px-4 py-3 text-lg font-bold tracking-tight transition-colors ${isActive
                        ? "bg-slate-100 text-slate-950 font-bold"
                        : "text-slate-700 hover:bg-slate-50 hover:text-slate-950"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ),
              )}

              <div className="mt-3 border-t border-slate-100 pt-3">
                <NavLink
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center rounded-[10px] bg-slate-900 py-3.5 text-center text-base font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 active:bg-slate-950"
                >
                  <span>Contact</span>
                </NavLink>
              </div>
            </nav>
          </div>
        </div>
      )}
    </>
  )
}
