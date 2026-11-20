import PageHeader from "../components/PageHeader"
import Films from "../components/Films"
import { clients } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function Work() {
  usePageTitle("Selected Work & Client Case Studies · Mindfull Creative Studio")

  return (
    <div className="overflow-hidden">
      <PageHeader
        eyebrow="Portfolio & Clients"
        title="Work that commands attention and drives results."
      >
        Swastik Realty Group, Nexus, and Uday Construction are among the prominent partners Mindfull collaborates with, alongside consumer ventures like The Organic Fork. Here is a curated look at select partnerships across Pune and Maharashtra.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="space-y-16">
          {clients.map((client, index) => (
            <article
              key={client.name}
              className="card-hover-glow overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xs"
            >
              <div className="grid items-center gap-10 lg:grid-cols-12">
                {/* Visual Imagery */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-slate-900 lg:col-span-5 shadow-inner">
                  <img
                    src={client.image}
                    alt={client.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rounded-[10px] bg-slate-950/80 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                    0{index + 1}
                  </span>
                  <span className="absolute top-4 right-4 rounded-[10px] bg-slate-950/80 px-3 py-1 text-xs font-semibold tracking-wide text-white backdrop-blur-md">
                    {client.industry}
                  </span>
                </div>

                {/* Content details */}
                <div className="lg:col-span-7">
                  <div className="mb-6 flex h-16 w-44 items-center justify-center rounded-xl p-3 shadow-xs border border-slate-200 bg-white">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      className="max-h-10 max-w-full object-contain"
                    />
                  </div>

                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    {client.name}
                  </h2>
                  <p className="mt-2 text-xs font-bold uppercase tracking-widest text-slate-500">
                    {client.place} · {client.support}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                    {client.summary}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-6">
                    {client.url ? (
                      <a
                        href={client.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-slate-800 transition-colors"
                      >
                        <span>Visit Website</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center rounded-[10px] bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-700">
                        Brand Identity & Marketing Systems
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-16 text-center text-sm text-slate-400">
          Photographs represent project creative directions and campaigns produced or managed with our partner brands.
        </p>
      </section>

      <Films />
    </div>
  )
}
