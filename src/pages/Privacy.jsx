import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import { studio } from "../data/site"
import usePageTitle from "../hooks/usePageTitle"

const sections = [
  {
    title: "Who this note is for",
    body: [
      "This note explains how Mindfull Creative Studio LLP handles information when you use this website, write to us, call, or apply for a role. The company is based at the Pimple Saudagar office in Pune.",
    ],
  },
  {
    title: "What we receive",
    body: [
      "If you use the contact form or the careers form, the page opens an email in your own mail app addressed to us. We then receive whatever you chose to send: your name, phone number, email address, the message, and, for a job application, the role and any portfolio or profile link.",
      "You can also reach us by phone, WhatsApp, or a direct email. In those cases we receive the details you share in that conversation.",
      "This website does not ask you to create an account, and it does not keep a copy of the form on a server of its own.",
    ],
  },
  {
    title: "How we use it",
    body: [
      "We use those details to reply to a project enquiry, consider an application, and keep in touch about work you have asked us to do. If you become a client or a candidate, we keep what we need for that work and for ordinary business records.",
      "We do not sell your information, and we do not use it for unrelated marketing lists.",
    ],
  },
  {
    title: "Other services on the page",
    body: [
      "Some links leave this site. WhatsApp, Instagram, and LinkedIn are run by those companies, and their own policies apply once you open them.",
      "The contact page shows a Google map of the office. Google may receive technical information, such as your IP address, when that map loads.",
      "This website does not set its own tracking cookies. A browser, or a service such as the map, may still store information under its own rules.",
    ],
  },
  {
    title: "How long we keep it",
    body: [
      "Enquiry and application emails are kept for as long as we need them to respond and to keep a fair record of the conversation. Client work is kept for the life of the project and for the period our records require after that.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You can ask what information we hold from you, ask us to correct it, or ask us to delete it where we are not required to keep it. Write to the email below and we will respond.",
    ],
  },
]

export default function Privacy() {
  usePageTitle("Privacy policy · Mindfull Creative Studio Pune")

  return (
    <div className="overflow-hidden">
      <PageHeader eyebrow="Privacy policy" title="How we handle what you send us.">
        A short note on the information Mindfull Creative Studio receives through this website, and what we do with it. Updated 5 November 2026.
      </PageHeader>

      <section className="mx-auto max-w-3xl px-5 py-16 sm:px-8 md:py-24">
        <div className="space-y-12">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">{section.title}</h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-600">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xs">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">Contact</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Questions about this note can go to the same address we use for enquiries.
            </p>
            <dl className="mt-6 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</dt>
                <dd className="mt-1">
                  <a href={`mailto:${studio.email}`} className="font-semibold text-slate-900 hover:text-slate-700">
                    {studio.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Phone</dt>
                <dd className="mt-1">
                  <a href={`tel:${studio.phoneTel}`} className="font-semibold text-slate-900 hover:text-slate-700">
                    {studio.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">Office</dt>
                <dd className="mt-1 leading-relaxed text-slate-600">
                  {studio.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center rounded-[10px] bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-slate-800"
            >
              Contact us
            </Link>
          </section>
        </div>
      </section>
    </div>
  )
}
