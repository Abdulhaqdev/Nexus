import { Link } from 'react-router-dom'

function Container({ children }) {
  return <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
}

function IconCard({ icon, title, description, className = '' }) {
  return (
    <div
      className={
        'rounded-2xl border border-nexus-border bg-white shadow-sm ' +
        'p-5 transition hover:shadow-md ' +
        className
      }
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-nexus-accent/10 text-nexus-accent">
        {icon}
      </div>
      <h3 className="text-sm font-semibold text-nexus-text">{title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-nexus-muted">{description}</p>
    </div>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20 6L9 17l-5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function LightningIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M13 2L3 14h8l-1 10 10-12h-8l1-10z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function SparklesIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l1.2 4.2L17.4 8 13.2 9.2 12 13.4 10.8 9.2 6.6 8l4.2-1.8L12 2z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M19 14l.8 2.7 2.7.8-2.7.8L19 22l-.8-2.7-2.7-.8 2.7-.8L19 14z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ShieldIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M9 12l2 2 4-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function BlocksIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 7l9-4 9 4-9 4-9-4z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M3 17l9 4 9-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M3 12l9 4 9-4"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path
        d="M2 12h20"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 2c3 3.8 3 16.2 0 20-3-3.8-3-16.2 0-20z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function ChartIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 19V5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M4 19h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8 15l2-4 3 2 4-7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Home() {
  const features = [
    {
      icon: <LightningIcon />,
      title: 'Blazing Fast',
      description: 'Optimized performance with modern tooling and best practices baked in.',
    },
    {
      icon: <SparklesIcon />,
      title: 'Beautiful UI',
      description: 'Pixel-perfect interfaces that feel native on every screen and device.',
    },
    {
      icon: <ShieldIcon />,
      title: 'Secure by Default',
      description: 'Security-first architecture with zero-trust principles throughout.',
    },
    {
      icon: <BlocksIcon />,
      title: 'Modular',
      description: 'Clean, composable components that scale gracefully with your product.',
    },
    {
      icon: <GlobeIcon />,
      title: 'Global Ready',
      description: 'i18n support and edge CDN delivery for audiences worldwide.',
    },
    {
      icon: <ChartIcon />,
      title: 'Analytics',
      description: 'Deep insights into user behavior and real-time performance metrics.',
    },
  ]

  return (
    <div className="bg-nexus-bg">
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-nexus-border bg-white px-4 py-1 text-xs font-semibold text-nexus-accent">
              <span className="inline-flex h-2 w-2 rounded-full bg-nexus-accent" />
              Now in public beta
            </div>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-nexus-text sm:text-6xl">
              Build products{' '}
              <span className="bg-linear-to-r from-nexus-accent to-sky-500 bg-clip-text text-transparent">
                people love
              </span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-nexus-muted sm:text-base">
              A modern platform for teams who want to ship faster without sacrificing
              quality or developer experience.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-xl bg-nexus-accent px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-nexus-accent/30 transition hover:brightness-110"
              >
                Explore Services
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center rounded-xl border border-nexus-border bg-white px-6 py-2.5 text-sm font-semibold text-nexus-text transition hover:bg-nexus-surface"
              >
                View Work
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              <div>
                <div className="text-2xl font-bold text-nexus-text">200+</div>
                <div className="mt-1 text-xs text-nexus-muted">Projects</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-nexus-text">98%</div>
                <div className="mt-1 text-xs text-nexus-muted">Satisfaction</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-nexus-text">50+</div>
                <div className="mt-1 text-xs text-nexus-muted">Clients</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-nexus-text">5.0</div>
                <div className="mt-1 text-xs text-nexus-muted">Rating</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
              FEATURES
            </div>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-nexus-text sm:text-3xl">
              Everything you need
            </h2>
            <p className="mt-2 text-sm text-nexus-muted">
              All the tools to build, launch, and grow your product.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <IconCard
                key={f.title}
                icon={f.icon}
                title={f.title}
                description={f.description}
              />
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}

