import { Link } from 'react-router-dom'

function Container({ children }) {
  return <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
}

function LockIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 11V7a5 5 0 0110 0v4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <rect x="6" y="11" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 15v2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default function SignIn() {
  return (
    <div className="bg-nexus-bg">
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-sm">
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-nexus-accent hover:underline">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Go Back
            </Link>

            <div className="mt-6 rounded-2xl border border-nexus-border bg-white p-7 shadow-sm">
              <div className="flex items-center justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-nexus-accent/10 text-nexus-accent">
                  <LockIcon />
                </div>
              </div>

              <h1 className="mt-4 text-center text-2xl font-bold tracking-tight text-nexus-text">
                Sign in to Nexus
              </h1>
              <p className="mt-2 text-center text-sm text-nexus-muted">
                Welcome back. Enter your details below.
              </p>

              <div className="mt-5 rounded-xl border border-nexus-border bg-nexus-bg/40 p-3">
                <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-nexus-muted">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2 py-1 text-nexus-accent font-semibold">
                    <span className="mt-0.5 h-2 w-2 rounded-full bg-nexus-accent" />
                    Demo
                  </span>
                  <span>—</span>
                  <span>demo@nexus.dev</span>
                  <span className="text-nexus-muted/80">/</span>
                  <span className="rounded-full bg-white px-2 py-1 font-semibold text-nexus-accent">password</span>
                </div>
              </div>

              <div className="mt-5 space-y-4">
                <label className="block">
                  <div className="mb-2 text-xs font-semibold text-nexus-muted">Email</div>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-nexus-border bg-white px-4 py-3 text-sm text-nexus-text shadow-sm outline-none focus:border-nexus-accent/60"
                  />
                </label>

                <label className="block">
                  <div className="mb-2 text-xs font-semibold text-nexus-muted">Password</div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full rounded-xl border border-nexus-border bg-white px-4 py-3 text-sm text-nexus-text shadow-sm outline-none focus:border-nexus-accent/60"
                  />
                </label>

                <div className="flex items-center justify-end">
                  <Link to="/signin" className="text-xs font-semibold text-nexus-accent hover:underline">
                    Forgot password?
                  </Link>
                </div>
              </div>

              <button
                type="button"
                className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-nexus-accent px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-nexus-accent/30 transition hover:brightness-110"
              >
                Sign In
              </button>

              <div className="mt-4 text-center text-xs text-nexus-muted">
                Don&apos;t have an account?{' '}
                <Link to="/contact" className="font-semibold text-nexus-accent hover:underline">
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

