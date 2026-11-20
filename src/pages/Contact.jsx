import { useState } from "react"
import { Link, useSearchParams } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { services, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

const initialForm = {
  name: "",
  phone: "",
  email: "",
  service: "Not sure yet",
  message: "",
}

function serviceFromQuery(value) {
  if (!value) return initialForm.service
  const match = services.find((service) => service.id === value || service.title === value)
  return match ? match.title : initialForm.service
}

export default function Contact() {
  usePageTitle("Contact · Mindfull Creative Studio Pune")
  const [params] = useSearchParams()
  const [form, setForm] = useState(() => ({
    ...initialForm,
    service: serviceFromQuery(params.get("service")),
  }))
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError("")
    setSent(false)
  }

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim()) {
      setError("Please provide your name.")
      return
    }
    if (!form.phone.trim() && !form.email.trim()) {
      setError("Please add a phone number or email so we can reach you.")
      return
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.")
      return
    }
    if (form.message.trim().length < 8) {
      setError("Please tell us a little about your project.")
      return
    }

    const subject = encodeURIComponent(`Project enquiry from ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nPhone: ${form.phone.trim() || "—"}\nEmail: ${form.email.trim() || "—"}\nRequirement: ${form.service}\n\nProject Overview:\n${form.message.trim()}`,
    )
    window.location.href = `mailto:${studio.email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(studio.mapQuery)}&z=16&output=embed`

  return (
    <div className="overflow-hidden">
      <PageHeader
        eyebrow="Get In Touch"
        title="Let’s create work your market can't overlook."
      >
        Call, message, or visit our office in Ganesham Commercial D, Pimple Saudagar. We are always open to discuss new brand opportunities, campaigns, and digital partnerships.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Contact Info Hub */}
          <div className="space-y-8 lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
                Direct Channels
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900">
                Get in touch
              </h2>

              <dl className="mt-6 space-y-6">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Phone / Call
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${studio.phoneTel}`}
                      className="font-display text-xl font-bold text-slate-900 hover:text-slate-700 transition-colors"
                    >
                      {studio.phoneDisplay}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Email
                  </dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${studio.email}`}
                      className="font-display text-xl font-bold text-slate-900 hover:text-slate-700 transition-colors"
                    >
                      {studio.email}
                    </a>
                  </dd>
                </div>

                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Office address
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-600">
                    {studio.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3">
                <a
                  href={studio.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-[10px] bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-emerald-500"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                  Chat on WhatsApp
                </a>
                <a
                  href={studio.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-[10px] border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900"
                >
                  Instagram
                </a>
                <a
                  href={studio.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-[10px] border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 hover:border-slate-400 hover:text-slate-900"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Right: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-10 shadow-xs">
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
                Start a Conversation
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Tell us about your brand
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Fill in the details below and we’ll get back to you within 24 hours.
              </p>

              <form onSubmit={submit} className="mt-8 space-y-6" noValidate>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Your Name *
                    </label>
                    <input
                      name="name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={update}
                      autoComplete="name"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                      Phone Number *
                    </label>
                    <input
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={update}
                      autoComplete="tel"
                      inputMode="tel"
                      className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Email Address
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="name@company.com"
                    value={form.email}
                    onChange={update}
                    autoComplete="email"
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Primary Service Requirement
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={update}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  >
                    <option>Not sure yet</option>
                    {services.map((service) => (
                      <option key={service.id}>{service.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Project Overview & Goals *
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Briefly describe what your brand needs, target audience, or current challenges..."
                    value={form.message}
                    onChange={update}
                    className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700" role="alert">
                    {error}
                  </div>
                )}

                {sent && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
                    Opening your email client addressed to {studio.email}... You can also call or WhatsApp us anytime!
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-[10px] bg-slate-900 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 active:bg-slate-950"
                >
                  <span>Send Project Enquiry</span>
                </button>
                <p className="text-center text-xs leading-relaxed text-slate-500">
                  We use these details only to reply to your enquiry.{" "}
                  <Link to="/privacy" className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-950">
                    Privacy policy
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Google Map */}
      <section className="border-t border-slate-200 bg-slate-100">
        <iframe
          title="Google Map showing Mindfull Creative Studio in Pimple Saudagar, Pune"
          src={mapSrc}
          className="h-96 w-full border-0 filter"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  )
}
