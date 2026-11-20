import { Link } from "react-router-dom"
import usePageTitle from "../hooks/usePageTitle"

export default function NotFound() {
  usePageTitle("Page Not Found · Mindfull Creative Studio")

  return (
    <section className="relative overflow-hidden py-32 text-center bg-white">
      <div className="mx-auto max-w-3xl px-5">
        <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
          404 Error
        </span>
        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-slate-900 sm:text-6xl">
          Page Not Found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-slate-600">
          The link you followed may have moved or no longer exists. Our services and work are just a click away.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center rounded-[10px] bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-slate-800"
          >
            <span>Return to Home</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:border-slate-400"
          >
            <span>Contact us</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
