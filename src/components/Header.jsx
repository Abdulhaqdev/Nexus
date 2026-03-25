import { NavLink } from 'react-router-dom'

const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact', to: '/contact' },
]

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-nexus-accent text-white shadow-sm shadow-nexus-accent/20">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 2l9 5v10l-9 5-9-5V7l9-5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 12l2.2 2.2L15.8 9.1"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="leading-none">
        <div className="text-sm font-bold text-nexus-text">Nexus</div>
      </div>
    </div>
  )
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-nexus-border bg-nexus-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="no-underline">
          <Logo />
        </NavLink>

        <nav className="hidden items-center gap-6 text-sm font-medium text-nexus-muted md:flex">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                'transition-colors hover:text-nexus-text ' +
                (isActive ? 'text-nexus-accent border-b-2 border-nexus-accent pb-1' : '')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <NavLink
            to="/signin"
            className="inline-flex items-center justify-center rounded-xl bg-nexus-accent px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-nexus-accent/20 transition hover:brightness-110"
          >
            Sign In
          </NavLink>
        </div>
      </div>
    </header>
  )
}
