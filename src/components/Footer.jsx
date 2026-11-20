import { Link } from "react-router-dom"
import { services, studio } from "../data/site"
import Logo from "./Logo"

const year = new Date().getFullYear()
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(studio.mapQuery)}`

const companyLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
]

const socialLinks = [
  { href: studio.instagram, label: "Instagram" },
  { href: studio.linkedin, label: "LinkedIn" },
  { href: studio.whatsapp, label: "WhatsApp" },
]

export default function Footer() {
  return (
    <footer className="relative bg-slate-50 text-slate-600 border-t border-slate-200">
      {/* Top Banner */}
      <div className="border-b border-slate-200/80 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-700 shadow-2xs">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Let’s Connect
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-4xl">
              Have a project in mind?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center rounded-[10px] bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800 active:bg-slate-950"
            >
              <span>Contact us</span>
            </Link>
            <a
              href={studio.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 shadow-2xs transition-colors hover:border-slate-900 hover:text-slate-900 hover:bg-slate-50"
            >
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" aria-label="Mindfull Creative Studio">
              <Logo />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-slate-600">
              {studio.tagline} We build brand identities, digital experiences, and performance campaigns that deliver tangible commercial results.
            </p>
            <ul className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              {socialLinks.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-slate-600 transition-colors hover:text-slate-950"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900">Company</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {companyLinks.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="font-medium text-slate-600 transition-colors hover:text-slate-950">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900">Services</p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link to={`/services/${service.id}`} className="text-slate-600 transition-colors hover:text-slate-950 font-medium">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Address Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900">Pune office</p>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block text-sm leading-relaxed text-slate-600 not-italic transition-colors hover:text-slate-950"
            >
              {studio.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </a>
            <div className="mt-4 space-y-1.5 text-sm">
              <a href={`tel:${studio.phoneTel}`} className="block font-semibold text-slate-900 hover:text-black">
                {studio.phoneDisplay}
              </a>
              <a href={`mailto:${studio.email}`} className="block text-slate-600 hover:text-slate-950">
                {studio.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200/90 bg-white/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:px-8">
          <p>© {year} Mindfull Creative Studio LLP. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to="/privacy" className="font-medium text-slate-600 transition-colors hover:text-slate-950">
              Privacy policy
            </Link>
            <Link to="/contact" className="inline-flex items-center gap-1.5 font-medium text-emerald-700 transition-colors hover:text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Available for new projects
            </Link>
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-slate-600 transition-colors hover:text-slate-950"
            >
              Pune, Maharashtra
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
