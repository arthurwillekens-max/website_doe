import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { Link, useRouterState } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Starlink Research' },
    ],
  }),
  shellComponent: RootDocument,
  component: RootLayout,
})

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/wat-is-starlink', label: 'Wat is Starlink?' },
  { to: '/ondernemerschap', label: 'Ondernemerschap' },
  { to: '/duurzaamheid', label: 'Duurzaamheid' },
  { to: '/balans', label: 'Balans' },
  { to: '/bronnen', label: 'Bronnen' },
]

function Nav() {
  const router = useRouterState()
  const pathname = router.location.pathname

  return (
    <nav
      style={{
        background: 'rgba(5,11,24,0.92)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(59,130,246,0.2)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          height: '60px',
        }}
      >
        {/* Logo */}
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
            }}
          >
            ◎
          </div>
          <span
            style={{
              fontWeight: 700,
              fontSize: '0.95rem',
              color: '#f0f6ff',
              letterSpacing: '0.02em',
            }}
          >
            Starlink Research
          </span>
        </Link>

        <div style={{ flex: 1 }} />

        {/* Nav links */}
        <div
          style={{
            display: 'flex',
            gap: '0.25rem',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {navLinks.map((link) => {
            const isActive =
              link.to === '/'
                ? pathname === '/'
                : pathname.startsWith(link.to)
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`nav-link${isActive ? ' active' : ''}`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}

function RootLayout() {
  return (
    <>
      <Nav />
      <Outlet />
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <HeadContent />
        <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js" />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}
