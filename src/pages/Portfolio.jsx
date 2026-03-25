import { Link } from 'react-router-dom'

function Container({ children }) {
  return <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
}

function ProjectTag({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-nexus-border/70 bg-white px-3 py-1 text-xs text-nexus-muted">
      {children}
    </span>
  )
}

function FilterChip({ active, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        'rounded-full px-4 py-2 text-xs font-semibold transition ' +
        (active
          ? 'bg-nexus-accent text-white'
          : 'border border-nexus-border bg-white text-nexus-muted hover:bg-nexus-surface')
      }
    >
      {label}
    </button>
  )
}

function ProjectCard({ title, description, thumbBg, icon, tags }) {
  return (
    <div className="rounded-2xl border border-nexus-border bg-white p-6 shadow-sm transition hover:shadow-md">
      <div
        className="flex h-40 items-center justify-center rounded-2xl"
        style={{ backgroundColor: thumbBg }}
      >
        <div className="text-nexus-text">{icon}</div>
      </div>
      <h3 className="mt-4 text-sm font-semibold text-nexus-text">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-nexus-muted">{description}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {tags.map((t) => (
          <ProjectTag key={t}>{t}</ProjectTag>
        ))}
      </div>
    </div>
  )
}

function ProjectIcon({ color }) {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 19.5V4.5A1.5 1.5 0 015.5 3h13A1.5 1.5 0 0120 4.5v15A1.5 1.5 0 0118.5 21h-13A1.5 1.5 0 014 19.5z"
        stroke={color}
        strokeWidth="2"
      />
      <path d="M8 9h8" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 13h5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function Portfolio() {
  const filters = ['All', 'Web', 'Mobile', 'AI']
  const projects = [
    {
      title: 'FinTrack',
      description: 'Personal finance dashboard with real-time analytics and budget tracking.',
      thumbBg: '#DBEAFE',
      iconColor: '#2563EB',
      tags: ['React', 'Node.js', 'AWS'],
      icon: <ProjectIcon color="#2563EB" />,
    },
    {
      title: 'MediBook',
      description: 'Patient appointment booking app with video consultation support.',
      thumbBg: '#D1FAE5',
      iconColor: '#16A34A',
      tags: ['React Native', 'Firebase'],
      icon: <ProjectIcon color="#16A34A" />,
    },
    {
      title: 'ShopWave',
      description: 'E-commerce platform handling 10k+ daily transactions with 99.9% uptime.',
      thumbBg: '#FECACA',
      iconColor: '#DC2626',
      tags: ['Next.js', 'Stripe', 'Redis'],
      icon: <ProjectIcon color="#DC2626" />,
    },
    {
      title: 'LearnAI',
      description: 'Adaptive learning platform powered by GPT-4 for personalized education.',
      thumbBg: '#FEF3C7',
      iconColor: '#D97706',
      tags: ['Python', 'OpenAI', 'React'],
      icon: <ProjectIcon color="#D97706" />,
    },
    {
      title: 'CityPulse',
      description: 'Hyperlocal news and events app with 50K+ active monthly users.',
      thumbBg: '#DDD6FE',
      iconColor: '#6366F1',
      tags: ['React Native', 'GraphQL'],
      icon: <ProjectIcon color="#6366F1" />,
    },
    {
      title: 'CloudOps',
      description: 'AI-driven cloud cost optimization tool reducing AWS bills by up to 40%.',
      thumbBg: '#BAE6FD',
      iconColor: '#0284C7',
      tags: ['AWS', 'Python', 'ML'],
      icon: <ProjectIcon color="#0284C7" />,
    },
  ]

  // Simple UI-only filter (no backend data changes in this template)
  return (
    <div className="bg-nexus-bg">
      <section className="py-14 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <div className="text-xs font-semibold tracking-[0.18em] text-nexus-accent">
              OUR WORK
            </div>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-nexus-text sm:text-5xl">
              Portfolio
            </h1>
            <p className="mt-4 text-sm text-nexus-muted">
              A selection of projects we&apos;re proud of.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {filters.map((f) => (
                <FilterChip
                  key={f}
                  label={f}
                  active={f === 'All'}
                  onClick={() => {}}
                />
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <ProjectCard
                key={p.title}
                title={p.title}
                description={p.description}
                thumbBg={p.thumbBg}
                icon={p.icon}
                tags={p.tags}
              />
            ))}
          </div>

          <div className="mt-14 text-center text-sm text-nexus-muted">
            Want something similar?{' '}
            <Link to="/contact" className="font-semibold text-nexus-accent hover:underline">
              Get in touch
            </Link>
            .
          </div>
        </Container>
      </section>
    </div>
  )
}

