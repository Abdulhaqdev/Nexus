import { Link } from 'react-router-dom'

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

function SocialButton({ label, children }) {
  return (
    <a
      href="#"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-nexus-border bg-white text-nexus-muted transition hover:bg-nexus-surface"
      onClick={(e) => e.preventDefault()}
    >
      {children}
    </a>
  )
}

export default function Footer() {
  return (
    <footer className="border-t border-nexus-border bg-nexus-bg py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr] lg:items-start">
          <div>
            <Logo />
            <p className="mt-3 text-sm text-nexus-muted">
              Building products people have loved it for 2 days.
            </p>
            <div className="mt-4 flex items-center gap-3">
              <SocialButton label="Twitter">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M22 4s-.7 2.1-2 3.4c-1.7-1.7-3.7-1.5-3.7-1.5L16 8c-1.2.1-2.6-.4-4-1.8C9.8 6.4 9 8 9 8s-2.2-1.1-3-3c0 0-3 8 6 14 6 4 12-1 12-1s-1-1.3-2-2c.9-.3 2-.8 2-2c0 0-1 .2-2 0z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </SocialButton>
              <SocialButton label="GitHub">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M9 19c-4 1.5-4-2-5-2m10 4v-3.5c0-1 .1-1.6-.5-2.3 2-.2 4-.9 4-4.2 0-.9-.3-1.6-.8-2.2.1-.2.4-1-.1-2.2 0 0-.7-.2-2.2.8-.7-.2-1.4-.3-2.1-.3s-1.4.1-2.1.3c-1.5-1-2.2-.8-2.2-.8-.5 1.2-.2 2-.1 2.2-.5.6-.8 1.3-.8 2.2 0 3.3 2 4 4 4.2-.3.4-.5.9-.5 1.7V21"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </SocialButton>
              <SocialButton label="LinkedIn">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path
                    d="M4 4h4v16H4V4z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 10h4v2c.6-1.3 1.9-2 3.5-2 2.5 0 3.5 1.7 3.5 4.2V20h-4v-5.2c0-1.1-.2-1.9-1.2-1.9-1.1 0-1.3.9-1.3 1.9V20h-4V10z"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                </svg>
              </SocialButton>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            <div>
              <div className="text-xs font-semibold text-nexus-text">PRODUCT</div>
              <ul className="mt-3 space-y-2 text-sm text-nexus-muted">
                <li>
                  <Link className="hover:text-nexus-accent" to="/services">
                    Services
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-nexus-accent" to="/portfolio">
                    Portfolio
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-nexus-text">COMPANY</div>
              <ul className="mt-3 space-y-2 text-sm text-nexus-muted">
                <li>
                  <Link className="hover:text-nexus-accent" to="/about">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-nexus-accent" to="/contact">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link className="hover:text-nexus-accent" to="/signin">
                    Sign In
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold text-nexus-text">LEGAL</div>
              <ul className="mt-3 space-y-2 text-sm text-nexus-muted">
                <li>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-nexus-accent"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-nexus-accent"
                  >
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="hover:text-nexus-accent"
                  >
                    Cookie Policy
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-nexus-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-nexus-muted">© {new Date().getFullYear()} Nexus. All rights reserved.</div>
          <div className="text-sm text-nexus-muted">Made with care in PDP University, Tashkent</div>
        </div>
      </div>
    </footer>
  )
}
