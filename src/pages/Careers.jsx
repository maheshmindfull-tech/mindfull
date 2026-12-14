import { useState } from "react"
import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { hrEmail, openApplication, openings, studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

const roleOptions = [openApplication, ...openings.map((role) => role.title)]

const initialForm = {
  name: "",
  phone: "",
  email: "",
  role: openApplication,
  link: "",
  message: "",
}

const reasons = [
  {
    title: "Real client work",
    text: "Branding, campaigns, websites, and content for businesses in Pune and across Western India — not practice briefs.",
  },
  {
    title: "A team you can sit with",
    text: "The company works from the Pimple Saudagar office. You can see the work, the clients, and the people in the same room.",
  },
  {
    title: "Craft and commercial sense",
    text: "Design and writing are expected to look considered and to help a business get a reply, a visit, or a lead.",
  },
]

export default function Careers() {
  usePageTitle("Careers · Mindfull Creative Studio Pune")
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState("")
  const [sent, setSent] = useState(false)
  const [showApplyModal, setShowApplyModal] = useState(false)

  function update(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
    setError("")
    setSent(false)
  }

  function applyFor(title) {
    setForm((current) => ({ ...current, role: title }))
    setError("")
    setSent(false)
    setShowApplyModal(true)
  }

  function submit(event) {
    event.preventDefault()
    if (!form.name.trim()) {
      setError("Please provide your name.")
      return
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.")
      return
    }
    if (!form.phone.trim()) {
      setError("Please add a phone number so we can reach you.")
      return
    }
    if (form.message.trim().length < 12) {
      setError("Tell us a little about your work and why you want to join.")
      return
    }

    const subject = encodeURIComponent(`Career application — ${form.role} — ${form.name.trim()}`)
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nPhone: ${form.phone.trim()}\nEmail: ${form.email.trim()}\nRole: ${form.role}\nPortfolio or profile: ${form.link.trim() || "—"}\n\nAbout the work:\n${form.message.trim()}`,
    )
    window.location.href = `mailto:${hrEmail}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return (
    <div className="overflow-hidden">
      <PageHeader
        eyebrow="Careers"
        title="Come do the work with us."
        backgroundImage="/images/careers-hero-bg.jpg"
      >
        Mindfull Creative Studio hires designers, writers, and marketers for the Pune office. If your work is careful and you like client problems, send it across.
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-sm">
              <img
                src="/images/meeting.jpg"
                alt="People reviewing work together around a table"
                className="h-80 w-full object-cover md:h-[28rem]"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              Working here
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              A small company. Client work every week.
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-1">
              {reasons.map((item) => (
                <div key={item.title}>
                  <h3 className="font-display text-lg font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50 py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
                Open roles
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Roles we hire for.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                These are the active openings at our Pimple Saudagar office. Click Apply Now on any role to open the application form, or send an open application.
              </p>
            </div>
            <button
              type="button"
              onClick={() => applyFor(openApplication)}
              className="inline-flex w-fit shrink-0 items-center justify-center rounded-[10px] border border-slate-900 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
            >
              Open Application
            </button>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {openings.map((role) => (
              <article
                key={role.id}
                onClick={() => applyFor(role.title)}
                className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:border-slate-900 sm:p-7"
              >
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {role.place}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
                    {role.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{role.summary}</p>
                  <ul className="mt-4 space-y-2">
                    {role.looking.map((point) => (
                      <li key={point} className="flex gap-2 text-xs leading-relaxed text-slate-700">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      applyFor(role.title)
                    }}
                    className="inline-flex w-full items-center justify-center rounded-[10px] bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
                  >
                    Apply Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Application Modal Window */}
      {showApplyModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs"
          onClick={() => setShowApplyModal(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="career-modal-title"
        >
          <div
            className="relative w-full max-w-2xl border border-slate-900 bg-white p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close application window"
              onClick={() => setShowApplyModal(false)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-slate-300 bg-white text-sm font-bold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              ✕
            </button>

            <span className="inline-flex items-center gap-2 border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              Apply · {form.role}
            </span>
            <h2 id="career-modal-title" className="mt-2.5 pr-10 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Send your work.
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Opens an email to <strong>{hrEmail}</strong>. Office: {studio.addressLines.slice(0, 2).join(", ")}, Pimple Saudagar, Pune.
            </p>

            <form onSubmit={submit} className="mt-5" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-name">
                    Your name
                  </label>
                  <input
                    id="career-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Your name"
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-phone">
                    Phone
                  </label>
                  <input
                    id="career-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    value={form.phone}
                    onChange={update}
                    placeholder="+91"
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-email">
                  Email
                </label>
                <input
                  id="career-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={update}
                  placeholder="name@email.com"
                  className="mt-1.5 w-full border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none"
                />
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-role">
                    Role
                  </label>
                  <select
                    id="career-role"
                    name="role"
                    value={form.role}
                    onChange={update}
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none"
                  >
                    {roleOptions.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-link">
                    Portfolio or LinkedIn
                  </label>
                  <input
                    id="career-link"
                    name="link"
                    type="url"
                    inputMode="url"
                    value={form.link}
                    onChange={update}
                    placeholder="https://"
                    className="mt-1.5 w-full border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-message">
                  About your work
                </label>
                <textarea
                  id="career-message"
                  name="message"
                  rows={2}
                  value={form.message}
                  onChange={update}
                  placeholder="What you have made, the kind of work you want, and anything we should look at first."
                  className="mt-1.5 w-full resize-none border border-slate-300 bg-slate-50/50 px-3.5 py-2.5 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none"
                />
              </div>

              {error ? (
                <div className="mt-4 border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-700" role="alert">
                  {error}
                </div>
              ) : null}

              {sent ? (
                <div className="mt-4 border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800" role="status">
                  Opening your email to {hrEmail}. Attach your resume or portfolio there if needed.
                </div>
              ) : null}

              <button
                type="submit"
                className="mt-5 inline-flex w-full items-center justify-center bg-slate-900 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                Send application
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-slate-500">
                We use these details only to consider your application.{" "}
                <Link to="/privacy" className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-950">
                  Privacy policy
                </Link>
              </p>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
