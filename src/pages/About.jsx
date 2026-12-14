import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { beliefs, stats, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

const teamPhotos = [
  { src: "/images/studio.jpg", alt: "Mindfull team collaborating around laptops" },
  { src: "/images/meeting.jpg", alt: "Mindfull team reviewing work together" },
  { src: "/images/design.jpg", alt: "Mindfull designer sketching a layout" },
  { src: "/images/campaign.jpg", alt: "Mindfull designer working with colour swatches" },
]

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

      {/* Studio Team Photos */}
      <section className="border-t border-slate-200 bg-[#f7f5ef] py-20 md:py-28" aria-labelledby="team-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-[#ded9ce] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
                Our Team
              </span>
              <h2
                id="team-heading"
                className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#17172d] sm:text-4xl md:text-5xl"
              >
                The people behind Mindfull.
              </h2>
            </div>
            <Link
              to="/careers"
              className="inline-flex w-fit items-center rounded-full border border-[#17172d] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#17172d] transition-colors hover:bg-[#17172d] hover:text-white"
            >
              Join the team
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {teamPhotos.map((photo) => (
              <div
                key={photo.src}
                className="group overflow-hidden rounded-3xl border border-[#ded9ce] bg-white"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="aspect-[3/4] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
