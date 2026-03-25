import { Link } from 'react-router-dom'

function Container({ children }) {
  return <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
}

function ServiceIcon({ children, bg, fg }) {
  return (
    <div
      className="flex h-10 w-10 items-center justify-center rounded-xl"
      style={{ backgroundColor: bg, color: fg }}
    >
      {children}
    </div>
  )
}

function ServiceCard({ iconBg, iconFg, icon, title, description }) {
  return (
    <div className="rounded-2xl border border-nexus-border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div className="mb-4">
        <ServiceIcon bg={iconBg} fg={iconFg}>
          {icon}
        </ServiceIcon>
      </div>
      <h3 className="text-sm font-semibold text-nexus-text">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{description}</p>
    </div>
  )
}

function PricingCard({ variant = 'default', title, price, note, bullets, cta }) {
  const isPro = variant === 'pro'
  const isScale = variant === 'scale'

  return (
    <div
      className={
        'rounded-2xl border bg-white p-7 shadow-sm transition hover:shadow-md ' +
        (isPro
          ? 'border-nexus-accent/60'
          : 'border-nexus-border ') +
        (isPro ? 'relative' : '')
      }
    >
      {isPro && (
        <div className="absolute left-7 top-6">
          <div className="rounded-full border border-nexus-accent/40 bg-nexus-accent/10 px-3 py-1 text-xs font-semibold text-nexus-accent">
            Most Popular
          </div>
        </div>
      )}

      <div className={isScale ? 'pt-2' : ''}>
        <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
          {title}
        </div>
        <div className="mt-4 flex items-end gap-2">
          <div className="text-3xl font-bold text-nexus-text">{price}</div>
          {!isScale && <div className="pb-1 text-sm text-nexus-muted">{note}</div>}
        </div>
      </div>

      {!isScale ? (
        <ul className="mt-4 space-y-2">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2 text-sm text-nexus-muted">
              <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-nexus-accent/10 text-nexus-accent">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="leading-relaxed">{b}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-5 space-y-2 text-sm text-nexus-muted">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-nexus-accent/10 text-nexus-accent">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M20 6L9 17l-5-5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-7">
        <Link
          to="/contact"
          className={
            isPro
              ? 'inline-flex w-full items-center justify-center rounded-xl bg-nexus-accent px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-nexus-accent/30 transition hover:brightness-110'
              : isScale
                ? 'inline-flex w-full items-center justify-center rounded-xl border border-nexus-border bg-white px-4 py-3 text-sm font-semibold text-nexus-text transition hover:bg-nexus-surface'
                : 'inline-flex w-full items-center justify-center rounded-xl bg-nexus-accent px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-nexus-accent/30 transition hover:brightness-110 disabled:opacity-90'
          }
        >
          {cta}
        </Link>
      </div>
    </div>
  )
}

export default function Services() {
  const services = [
    {
      title: 'Web Development',
      description: 'Full-stack web apps built with React, Node.js, and cloud-native infrastructure.',
      iconBg: '#DBEAFE',
      iconFg: '#2563EB',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 6h16v12H4z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8 10h8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: 'Mobile Apps',
      description: 'Cross-platform iOS & Android apps using React Native with native performance.',
      iconBg: '#E0F2FE',
      iconFg: '#0284C7',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M11 18h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      title: 'UI/UX Design',
      description: 'Research-driven design systems and pixel-perfect Figma prototypes.',
      iconBg: '#FCE7F3',
      iconFg: '#DB2777',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 4h16v16H4z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8 8h8M8 12h6M8 16h4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      ),
    },
    {
      title: 'Cloud & DevOps',
      description: 'AWS architecture, CI/CD pipelines, and infrastructure as code at scale.',
      iconBg: '#D1FAE5',
      iconFg: '#16A34A',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M17.5 19H7a4 4 0 010-8 5 5 0 019.7-1.3A3.5 3.5 0 0017.5 19z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: 'AI Integration',
      description: 'LLM-powered features, RAG pipelines, and intelligent automation workflows.',
      iconBg: '#FEF3C7',
      iconFg: '#D97706',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 2l3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      title: 'Growth Consulting',
      description: 'Data-driven strategies to acquire, retain, and monetize your user base.',
      iconBg: '#E0E7FF',
      iconFg: '#4F46E5',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M3 17l6-6 4 4 8-10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M14 5h7v7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
  ]

  const pricing = [
    {
      variant: 'starter',
      title: 'Starter',
      price: '$999',
      note: '/project',
      bullets: ['1 Project', '2 Revisions', 'Basic Support', '2-week delivery'],
      cta: 'Get Started',
    },
    {
      variant: 'pro',
      title: 'Pro',
      price: '$2,499',
      note: '/project',
      bullets: ['3 Projects', 'Unlimited Revisions', 'Priority Support', 'CIC/CD Setup'],
      cta: 'Get Started',
    },
    {
      variant: 'scale',
      title: 'Scale',
      price: 'Custom',
      note: '',
      bullets: ['Unlimited Projects', 'Dedicated Team', '24/7 Support', 'SLA Guarantees'],
      cta: 'Get Started',
    },
  ]

  return (
    <div className="bg-nexus-bg">
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
              WHAT WE DO
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-nexus-text sm:text-5xl">
              Services
            </h1>
            <p className="mt-4 text-sm text-nexus-muted sm:text-base">
              End-to-end digital product services under one roof.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard
                key={s.title}
                iconBg={s.iconBg}
                iconFg={s.iconFg}
                icon={s.icon}
                title={s.title}
                description={s.description}
              />
            ))}
          </div>

          <div className="mt-16">
            <div className="mx-auto max-w-3xl text-center">
              <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
                PRICING
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-nexus-text sm:text-4xl">
                Simple, transparent pricing
              </h2>
              <p className="mt-3 text-sm text-nexus-muted">
                No hidden fees. Pick the plan that fits your needs.
              </p>
            </div>

            <div className="mx-auto mt-10 grid gap-6 lg:grid-cols-3">
              {pricing.map((p) => (
                <PricingCard
                  key={p.title}
                  variant={p.variant}
                  title={p.title}
                  price={p.price}
                  note={p.note}
                  bullets={p.bullets}
                  cta={p.cta}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

