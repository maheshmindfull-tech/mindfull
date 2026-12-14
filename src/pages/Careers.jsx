import { useState } from "react"
import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { openApplication, openings, studio } from "../data/site"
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
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" })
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
    window.location.href = `mailto:${studio.email}?subject=${subject}&body=${body}`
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
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              Open roles
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Roles we hire for.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              These are the kinds of people the company looks for. Apply to a role, or send an open application if your work sits between them.
            </p>
          </div>

          <div className="mt-12 grid gap-5">
            {openings.map((role) => (
              <article
                key={role.id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{role.place}</p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">{role.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{role.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {role.looking.map((point) => (
                        <li key={point} className="flex gap-2 text-sm text-slate-700">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => applyFor(role.title)}
                    className="inline-flex shrink-0 items-center justify-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
                  >
                    Apply
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="inline-flex items-center gap-2 rounded-[10px] border border-slate-200 bg-slate-100 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-slate-700">
              Apply
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900">
              Send your work.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              The form opens an email to {studio.email}. Add a portfolio, website, or LinkedIn link so the team can see what you have made.
            </p>
            <p className="mt-6 text-sm leading-relaxed text-slate-600">
              Office: {studio.addressLines.slice(0, 2).join(", ")}, Pimple Saudagar, Pune.
            </p>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={submit}
              className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs sm:p-10"
              noValidate
            >
              <div className="grid gap-6 sm:grid-cols-2">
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
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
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
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
              </div>

              <div className="mt-6">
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
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>

              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-role">
                    Role
                  </label>
                  <select
                    id="career-role"
                    name="role"
                    value={form.role}
                    onChange={update}
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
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
                    className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
              </div>

              <div className="mt-6">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700" htmlFor="career-message">
                  About your work
                </label>
                <textarea
                  id="career-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={update}
                  placeholder="What you have made, the kind of work you want, and anything we should look at first."
                  className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 transition-all focus:border-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                />
              </div>

              {error ? (
                <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700" role="alert">
                  {error}
                </div>
              ) : null}

              {sent ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800" role="status">
                  Opening your email to {studio.email}. Attach your portfolio there if the link field was not enough.
                </div>
              ) : null}

              <button
                type="submit"
                className="mt-8 inline-flex w-full items-center justify-center rounded-[10px] bg-slate-900 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
              >
                Send application
              </button>
              <p className="mt-4 text-center text-xs leading-relaxed text-slate-500">
                We use these details only to consider your application.{" "}
                <Link to="/privacy" className="font-medium text-slate-700 underline underline-offset-2 hover:text-slate-950">
                  Privacy policy
                </Link>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
