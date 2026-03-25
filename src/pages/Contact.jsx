import { Link } from 'react-router-dom'

function Container({ children }) {
  return <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
}

function InfoCard({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-nexus-border bg-white p-5 shadow-sm">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-accent/10 text-nexus-accent">
          {icon}
        </div>
        <div>
          <div className="text-sm font-semibold text-nexus-text">{title}</div>
          <div className="mt-1 text-sm text-nexus-muted">{description}</div>
        </div>
      </div>
    </div>
  )
}

function Field({ label, type = 'text', placeholder }) {
  return (
    <label className="block">
      <div className="mb-2 text-xs font-semibold text-nexus-muted">{label}</div>
      <input
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-nexus-border bg-white px-4 py-3 text-sm text-nexus-text shadow-sm outline-none focus:border-nexus-accent/60"
      />
    </label>
  )
}

export default function Contact() {
  return (
    <div className="bg-nexus-bg">
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
              GET IN TOUCH
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-nexus-text sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-sm text-nexus-muted sm:text-base">
              Have a project in mind? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="mx-auto mt-12 grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <InfoCard
                title="Email"
                description="hello@nexus.dev"
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M4 6h16v12H4z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M4 7l8 6 8-6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
              <InfoCard
                title="Location"
                description="San Francisco, CA"
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 22s7-4.5 7-12a7 7 0 10-14 0c0 7.5 7 12 7 12z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 11a2.2 2.2 0 100-4.4 2.2 2.2 0 000 4.4z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
              <InfoCard
                title="Hours"
                description="Mon-Fri, 9am-6pm PST"
                icon={
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 22a10 10 0 1010-10 10 10 0 00-10 10z"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M12 6v6l4 2"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                }
              />
            </div>

            <form className="rounded-2xl border border-nexus-border bg-white p-6 shadow-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Your name" placeholder="Your name" />
                <Field label="Your email" placeholder="Your email" type="email" />
              </div>
              <label className="mt-4 block">
                <div className="mb-2 text-xs font-semibold text-nexus-muted">
                  Tell us about your project
                </div>
                <textarea
                  placeholder="Tell us about your project"
                  rows="4"
                  className="w-full resize-none rounded-xl border border-nexus-border bg-white px-4 py-3 text-sm text-nexus-text shadow-sm outline-none focus:border-nexus-accent/60"
                />
              </label>
              <button
                type="button"
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-nexus-accent px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-nexus-accent/30 transition hover:brightness-110"
              >
                Send Message
              </button>
              <div className="mt-4 text-xs text-nexus-muted">
                By sending this form, you agree to our{' '}
                <Link to="/signin" className="font-semibold text-nexus-accent hover:underline">
                  Terms
                </Link>
                .
              </div>
            </form>
          </div>
        </Container>
      </section>
    </div>
  )
}

