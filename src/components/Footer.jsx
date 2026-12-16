import { Link } from "react-router-dom"
import { studio } from "../data/site"
import Logo from "./Logo"

const year = new Date().getFullYear()

const footerLinks = [
  { to: "/work", label: "Work" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
]

export default function Footer() {
  return (
    <footer className="bg-[#fdfdfd] pt-10 pb-8 text-[#111118]">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* Dark Rounded "Get in Touch" Banner */}
        <div className="relative overflow-hidden rounded-[24px] bg-[#0b0914] px-5 py-7 shadow-[0_20px_48px_-12px_rgba(11,9,20,0.42)] sm:px-10 sm:py-11 lg:px-14">
          {/* Exact Ribbon Graphic from Reference */}
          <img
            src="/images/footer-ribbon.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 h-full w-auto max-w-[46%] select-none object-cover object-left opacity-35 md:opacity-100"
          />

          <div className="relative z-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center md:pl-[33%] lg:pl-[31%]">
            <div className="max-w-xl">
              <h2 className="font-sans text-2xl font-bold leading-[1.16] tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.15rem]">
                Let’s Build Something
                <span className="block">Extraordinary Together</span>
              </h2>
              <p className="mt-2.5 text-sm font-normal text-white/80 sm:text-[15px]">
                Your growth is our creativity.
              </p>
            </div>

            <div className="relative w-full shrink-0 pt-2 sm:w-auto md:pt-0">
              {/* Looped Curved Arrow Accent above button */}
              <svg
                viewBox="0 0 68 32"
                className="pointer-events-none absolute -top-8 right-1 hidden h-7 w-14 text-white/85 md:block"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M9 24 C19 6, 45 5, 56 18 C61 23, 55 27, 51 23 C49 21, 52 18, 55 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 18 L9 25 L15 23"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#0b0914] shadow-md transition-all hover:bg-slate-100 active:scale-[0.98] sm:w-auto"
              >
                <span>Get in Touch</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Middle Footer Bar: Original Logo | Social Icons | Nav Links */}
        <div className="mt-10 flex flex-col items-center justify-between gap-6 pb-8 md:flex-row">
          <Link to="/" aria-label="Mindfull Creative Studio">
            <Logo />
          </Link>

          <div className="flex items-center gap-5 text-[#111118]">
            <a
              href={studio.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="transition-opacity hover:opacity-60"
            >
              <svg className="h-[22px] w-[22px]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={studio.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="transition-opacity hover:opacity-60"
            >
              <svg className="h-[22px] w-[22px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
            </a>
            <a
              href={studio.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="transition-opacity hover:opacity-60"
            >
              <svg className="h-[22px] w-[22px]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2m5.81 13.97c-.24.68-1.41 1.3-1.95 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1.01-.33-1.74-.64-3.06-1.32-5.06-4.42-5.21-4.63-.15-.21-1.24-1.65-1.24-3.15s.78-2.23 1.06-2.54c.28-.31.61-.39.81-.39h.58c.19 0 .44-.07.69.52.25.6.86 2.09.94 2.24.08.15.13.33.03.54-.1.2-.15.33-.31.51-.15.18-.32.4-.46.54-.15.15-.31.32-.13.62.18.31.78 1.29 1.68 2.09 1.15 1.03 2.12 1.35 2.43 1.5.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.2-.31.41-.26.69-.15.28.1 1.79.84 2.1.99.31.15.51.23.59.36.08.13.08.74-.16 1.42z" />
              </svg>
            </a>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm font-medium text-[#111118]">
            {footerLinks.map((item) => (
              <Link key={item.to} to={item.to} className="transition-opacity hover:opacity-60">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Bottom Hairline & Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#e5e5e8] pt-6 text-center text-xs text-slate-600 sm:flex-row sm:text-left sm:text-sm">
          <p className="font-medium text-[#111118]/80">Strategy · Creativity · Growth</p>
          <p className="text-[#111118]/75">© {year} Mindfull Creative Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
