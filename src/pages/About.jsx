import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { beliefs, industries, stats, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function About() {
  usePageTitle("About · Mindfull Creative Studio Pune")

  return (
    <div className="overflow-hidden">
      <PageHeader
        eyebrow="The company"
        title="A Pune company for brands that refuse to be ignored."
        backgroundImage="/images/about-hero-bg.jpg"
      >
        Mindfull is a multi-disciplinary team of creative strategists, visual designers, and performance marketers.
        We blend high-craft aesthetics with commercial strategy so your business builds enduring recognition and generates quality leads.
      </PageHeader>

      {/* Main Studio Narrative */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src="/images/studio.jpg"
                alt="The team collaborating at the office"
                className="h-[28rem] w-full object-cover md:h-[34rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent" />
              <div className="absolute right-6 bottom-6 left-6 text-white">
                <span className="rounded-[10px] bg-slate-900/90 px-3 py-1 text-xs font-semibold tracking-wide text-white">
                  Pune, Maharashtra
                </span>
                <p className="mt-2 text-sm text-slate-200">
                  Located in Ganesham Commercial, Pimple Saudagar.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              Our Philosophy
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl leading-tight">
              "{studio.belief}"
            </h2>

            <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              <p>
                From brand inception to execution, every design and campaign we build is engineered to captivate, communicate, and convert. That might take the form of an identity system, a bespoke web application, a performance campaign, or viral social content.
              </p>
              <p>
                Headquartered in Pimple Saudagar (Pimpri-Chinchwad), Pune, we collaborate closely with entrepreneurs, real estate leaders, and ambitious consumer brands across Western India.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center rounded-[10px] bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
              >
                <span>Visit the office</span>
              </Link>
              <Link
                to="/work"
                className="inline-flex items-center rounded-[10px] border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-xs hover:border-slate-400"
              >
                <span>Explore Client Work</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Figures Bar */}
      <section className="border-y border-slate-200 bg-white py-12">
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

      {/* Core Principles */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 md:py-32">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
            Guiding Principles
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            How we approach every brief.
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {beliefs.map((item, idx) => (
            <div
              key={item.title}
              className="card-hover-glow rounded-3xl border border-slate-200 bg-white p-8 shadow-xs"
            >
              <span className="font-display text-sm font-bold tracking-widest text-slate-900">
                0{idx + 1}
              </span>
              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Industry Focus */}
      <section className="bg-slate-900 py-24 text-white md:py-32 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-slate-300">
                Industry Expertise
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
                Who we regularly partner with.
              </h2>
              <p className="mt-6 text-lg text-slate-300 max-w-xl">
                From landmark regional infrastructure and luxury real estate towers to fast-growing consumer products and digital platforms.
              </p>

              <div className="mt-8 flex flex-wrap gap-2.5">
                {industries.map((industry) => (
                  <span
                    key={industry}
                    className="rounded-[10px] border border-slate-800 bg-slate-950 px-4 py-2 text-sm font-medium text-slate-300"
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-950 p-8 lg:col-span-5 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-white">
                Ready to take the next step?
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                If your business requires a clearer market position, a modern digital presence, or an agency partner that understands lead generation, let's talk.
              </p>
              <div className="mt-8">
                <Link
                  to="/contact"
                  className="inline-flex w-full items-center justify-center rounded-[10px] bg-white py-3.5 text-center text-sm font-bold text-slate-950 shadow-xs hover:bg-slate-100"
                >
                  <span>Connect with Our Team</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
