import { Link } from 'react-router-dom'

function Container({ children }) {
  return <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
}

function DotTimelineItem({ year, title, description }) {
  return (
    <div className="flex gap-3">
      <div className="mt-1 h-2 w-2 rounded-full bg-nexus-accent" />
      <div>
        <div className="text-sm font-semibold text-nexus-text">{year}</div>
        <div className="mt-0.5 text-sm font-medium text-nexus-text">{title}</div>
        <div className="mt-1 text-sm text-nexus-muted">{description}</div>
      </div>
    </div>
  )
}

function TeamCard({ icon, name, role, className = '' }) {
  return (
    <div
      className={
        'rounded-2xl border border-nexus-border bg-white p-5 shadow-sm ' +
        'transition hover:shadow-md ' +
        className
      }
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-nexus-accent/10 text-nexus-accent">
          {icon}
        </div>
        <div>
          <div className="text-sm font-semibold text-nexus-text">{name}</div>
          <div className="mt-0.5 text-xs text-nexus-muted">{role}</div>
        </div>
      </div>
    </div>
  )
}

function PersonIcon({ variant = 'blue' }) {
  const bg =
    variant === 'pink'
      ? 'bg-pink-500/10 text-pink-600'
      : variant === 'purple'
        ? 'bg-violet-500/10 text-violet-600'
      : variant === 'green'
        ? 'bg-emerald-500/10 text-emerald-600'
        : 'bg-nexus-accent/10 text-nexus-accent'
  return (
    <div className={bg}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M20 21a8 8 0 10-16 0"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M12 11a4 4 0 100-8 4 4 0 000 8z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}

export default function About() {
  const timeline = [
    {
      year: '2019',
      title: 'Founded',
      description: 'Started as a two-person studio with a vision to simplify digital product development.',
    },
    {
      year: '2020',
      title: 'First 10 Clients',
      description:
        'Grew rapidly through referrals, delivering high-quality MVPs for early-stage startups.',
    },
    {
      year: '2022',
      title: 'Series A',
      description:
        'Raised $4M to expand the team and build our proprietary design system.',
    },
    {
      year: '2024',
      title: 'Global Reach',
      description:
        'Now serving 50+ clients across 18 countries with a fully remote team.',
    },
  ]

  return (
    <div className="bg-nexus-bg">
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
              OUR STORY
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-nexus-text sm:text-5xl">
              Built by makers, for makers
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-nexus-muted sm:text-base">
              We believe great software comes from teams who care deeply about craft.
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-xl space-y-6">
            {timeline.map((t) => (
              <DotTimelineItem
                key={t.year}
                year={t.year}
                title={t.title}
                description={t.description}
              />
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
              TEAM
            </div>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-nexus-text sm:text-4xl">
              The people behind Nexus
            </h2>
          </div>

          <div className="mx-auto mt-10 grid gap-6 sm:grid-cols-2">
            <TeamCard
              icon={<PersonIcon variant="blue" />}
              name="Sara Chen"
              role="CEO & Founder"
            />
            <TeamCard
              icon={<PersonIcon variant="purple" />}
              name="James Okafor"
              role="Lead Engineer"
            />
            <TeamCard
              icon={<PersonIcon variant="pink" />}
              name="Mia Torres"
              role="Head of Design"
            />
            <TeamCard
              icon={<PersonIcon variant="green" />}
              name="Luca Bianchi"
              role="Product Manager"
            />
          </div>

          <div className="mt-10 text-center text-sm text-nexus-muted">
            Have a project in mind?{' '}
            <Link className="font-semibold text-nexus-accent hover:underline" to="/contact">
              Get in touch
            </Link>
            .
          </div>
        </Container>
      </section>
    </div>
  )
}

