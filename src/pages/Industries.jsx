import PageHeader from "../components/PageHeader"
import { industryGroups } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

export default function Industries() {
  usePageTitle("Industries We Work With · Mindfull Creative Studio")

  return (
    <div className="overflow-hidden bg-[#fffdf8]">
      <PageHeader
        eyebrow="Industries"
        title="Built for the industries that move everyday life."
        backgroundImage="/images/industries-hero-bg.jpg"
      >
        From places people call home to the brands and services they rely on, we bring strategy, design, and digital thinking to the work behind each industry.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24" aria-label="Industries and clients">
        <div className="space-y-5">
          {industryGroups.map((industry, index) => (
            <article
              key={industry.id}
              className={`grid gap-8 border border-[#ded9ce] p-6 sm:p-9 lg:grid-cols-[1fr_0.9fr] lg:items-center ${
                index % 2 === 0 ? "bg-white" : "bg-[#f7f5ef]"
              }`}
            >
              <div className="flex items-start gap-5 sm:gap-7">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#ff805f] font-serif text-xl font-semibold italic text-[#17172d] sm:h-16 sm:w-16 sm:text-2xl">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#74738a]">
                    Industry
                  </p>
                  <h2 className="mt-2 text-2xl font-black leading-tight tracking-[-0.04em] text-[#17172d] sm:text-3xl">
                    {industry.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#626174] sm:text-base">
                    {industry.description}
                  </p>
                </div>
              </div>

              <div className="lg:border-l lg:border-[#ded9ce] lg:pl-8">
                <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#74738a]">
                  Clients in this industry
                </p>
                <ul className="flex flex-wrap gap-2.5">
                  {industry.clients.map((client) => (
                    <li key={client.name}>
                      {client.url ? (
                        <a
                          href={client.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group inline-flex items-center gap-2 border border-[#ded9ce] bg-[#fffdf8] px-3.5 py-2.5 text-sm font-semibold text-[#17172d] transition-colors hover:border-[#ff805f] hover:bg-[#ff805f]/10"
                        >
                          {client.name}
                          <span aria-hidden="true" className="text-[#ed6647] transition-transform group-hover:translate-x-0.5">
                            ↗
                          </span>
                        </a>
                      ) : (
                        <span className="inline-flex border border-[#ded9ce] bg-[#fffdf8] px-3.5 py-2.5 text-sm font-semibold text-[#17172d]">
                          {client.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
