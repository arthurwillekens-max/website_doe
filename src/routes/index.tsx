import { Link, createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

const pages = [
  {
    to: '/wat-is-starlink',
    number: '01',
    title: 'Wat is Starlink?',
    description:
      'Het satellietnetwerk van SpaceX: technologie, geschiedenis en hoe het werkt.',
    icon: '🛰️',
    color: 'from-blue-600 to-cyan-500',
  },
  {
    to: '/ondernemerschap',
    number: '02',
    title: 'Ondernemerschap',
    description:
      'Commerciële positionering, groeistrategie, risico\'s en monopoliepositie.',
    icon: '📈',
    color: 'from-indigo-600 to-blue-500',
  },
  {
    to: '/duurzaamheid',
    number: '03',
    title: 'Duurzaamheid',
    description:
      'Materiaalgebruik, atmosferische impact en milieugevolgen van de megaconstellatie.',
    icon: '🌍',
    color: 'from-cyan-600 to-teal-500',
  },
  {
    to: '/balans',
    number: '04',
    title: 'We maken de balans op',
    description:
      'Conclusies, kritische reflecties en aanbevelingen voor de toekomst.',
    icon: '⚖️',
    color: 'from-purple-600 to-indigo-500',
  },
  {
    to: '/bronnen',
    number: '05',
    title: 'Bronnen',
    description:
      'Alle gebruikte bronnen, studies en officiële aankondigingen.',
    icon: '📚',
    color: 'from-slate-600 to-blue-600',
  },
]

function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 },
    )
    document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right').forEach((el) =>
      observer.observe(el),
    )
    return () => observer.disconnect()
  }, [])
}

function OrbitAnimation() {
  return (
    <div
      style={{
        position: 'relative',
        width: '160px',
        height: '160px',
        margin: '0 auto 2rem',
      }}
    >
      {/* Planet */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #60a5fa, #1e40af)',
          boxShadow: '0 0 30px rgba(59,130,246,0.6)',
        }}
      />
      {/* Orbit ring */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '130px',
          height: '130px',
          borderRadius: '50%',
          border: '1px solid rgba(59,130,246,0.3)',
        }}
      />
      {/* Satellites */}
      {[0, 120, 240].map((deg, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '10px',
            height: '10px',
            marginTop: '-5px',
            marginLeft: '-5px',
            animation: `orbit ${3 + i * 0.7}s linear infinite`,
            animationDelay: `${-i * 1.2}s`,
          }}
        >
          <div
            style={{
              width: '8px',
              height: '4px',
              background: '#06b6d4',
              borderRadius: '2px',
              boxShadow: '0 0 8px rgba(6,182,212,0.8)',
              transform: `rotate(${deg}deg)`,
            }}
          />
        </div>
      ))}
    </div>
  )
}

function HomePage() {
  useScrollAnimation()
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.style.opacity = '1'
      heroRef.current.style.transform = 'translateY(0)'
    }
  }, [])

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Hero */}
      <section
        className="starfield"
        style={{
          minHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '4rem 1.5rem',
          textAlign: 'center',
          position: 'relative',
        }}
      >
        <div
          ref={heroRef}
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'opacity 0.8s ease, transform 0.8s ease',
            position: 'relative',
            zIndex: 1,
            maxWidth: '800px',
          }}
        >
          <OrbitAnimation />

          <div
            style={{
              display: 'inline-block',
              background: 'rgba(59,130,246,0.15)',
              border: '1px solid rgba(59,130,246,0.3)',
              borderRadius: '100px',
              padding: '0.4rem 1.2rem',
              fontSize: '0.85rem',
              color: '#60a5fa',
              marginBottom: '1.5rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            Onderzoeksproject 2026
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: '1.5rem',
              letterSpacing: '-0.02em',
            }}
          >
            <span className="gradient-text">Starlink</span>
            <br />
            <span style={{ color: '#f0f6ff' }}>De Satellietrevolutie</span>
          </h1>

          <p
            style={{
              fontSize: '1.2rem',
              color: '#94a3b8',
              maxWidth: '600px',
              margin: '0 auto 1rem',
              lineHeight: 1.7,
            }}
          >
            Een diepgaand onderzoek naar SpaceX's satellietinternetnetwerk:{' '}
            van technologie en ondernemerschap tot duurzaamheid en toekomstperspectief.
          </p>

          <p
            style={{
              fontSize: '1rem',
              color: '#64748b',
              maxWidth: '560px',
              margin: '0 auto 3rem',
              lineHeight: 1.6,
            }}
          >
            Dit onderzoek analyseert hoe Starlink de wereldwijde connectiviteit
            transformeert en welke economische, technologische en ecologische
            impact dit met zich meebrengt.
          </p>

          <Link
            to="/wat-is-starlink"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              color: '#fff',
              padding: '0.9rem 2rem',
              borderRadius: '12px',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '1rem',
              boxShadow: '0 0 30px rgba(59,130,246,0.4)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={(e) => {
              ;(e.target as HTMLElement).style.transform = 'translateY(-2px)'
              ;(e.target as HTMLElement).style.boxShadow =
                '0 0 40px rgba(59,130,246,0.6)'
            }}
            onMouseLeave={(e) => {
              ;(e.target as HTMLElement).style.transform = 'translateY(0)'
              ;(e.target as HTMLElement).style.boxShadow =
                '0 0 30px rgba(59,130,246,0.4)'
            }}
          >
            Begin het onderzoek →
          </Link>
        </div>
      </section>

      {/* Doel van het onderzoek */}
      <section
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '4rem 1.5rem',
        }}
      >
        <div className="glass-card fade-in-up" style={{ padding: '3rem' }}>
          <h2
            style={{
              fontSize: '1.8rem',
              fontWeight: 700,
              marginBottom: '1.5rem',
              color: '#60a5fa',
            }}
          >
            🎯 Doel van het onderzoek
          </h2>
          <p
            style={{
              fontSize: '1.1rem',
              lineHeight: 1.8,
              color: '#cbd5e1',
              marginBottom: '1.5rem',
            }}
          >
            Dit onderzoek stelt zich ten doel een gebalanceerd en gefundeerd beeld
            te schetsen van Starlink als technologisch, economisch en ecologisch
            fenomeen. We vertrekken vanuit de vraag: in hoeverre slaagt Starlink
            erin om zijn belofte van wereldwijde connectiviteit waar te maken,
            en welke prijs betalen we daarvoor als samenleving?
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.8, color: '#cbd5e1' }}>
            Het onderzoek combineert technische analyse, bedrijfsstrategisch
            onderzoek en een kritische duurzaamheidsevaluatie om tot een
            genuanceerd eindoordeel te komen.
          </p>
        </div>
      </section>

      {/* Page overview */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem 1.5rem 6rem',
        }}
      >
        <h2
          className="fade-in-up"
          style={{
            fontSize: '2rem',
            fontWeight: 700,
            textAlign: 'center',
            marginBottom: '3rem',
          }}
        >
          Overzicht van het onderzoek
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {pages.map((page, i) => (
            <Link
              key={page.to}
              to={page.to}
              style={{ textDecoration: 'none' }}
              className="fade-in-up"
            >
              <div
                className="glass-card"
                style={{
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s, border-color 0.2s',
                  height: '100%',
                  animationDelay: `${i * 0.1}s`,
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(-4px)'
                  el.style.boxShadow = '0 12px 40px rgba(59,130,246,0.3)'
                  el.style.borderColor = 'rgba(59,130,246,0.5)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement
                  el.style.transform = 'translateY(0)'
                  el.style.boxShadow = ''
                  el.style.borderColor = 'rgba(59,130,246,0.2)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    marginBottom: '1rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#3b82f6',
                      letterSpacing: '0.1em',
                      background: 'rgba(59,130,246,0.15)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px',
                      flexShrink: 0,
                      marginTop: '2px',
                    }}
                  >
                    {page.number}
                  </span>
                  <span style={{ fontSize: '2rem' }}>{page.icon}</span>
                </div>
                <h3
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    marginBottom: '0.75rem',
                    color: '#f0f6ff',
                  }}
                >
                  {page.title}
                </h3>
                <p style={{ color: '#94a3b8', lineHeight: 1.6, fontSize: '0.95rem' }}>
                  {page.description}
                </p>
                <div
                  style={{
                    marginTop: '1.5rem',
                    color: '#3b82f6',
                    fontWeight: 600,
                    fontSize: '0.9rem',
                  }}
                >
                  Lees meer →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
