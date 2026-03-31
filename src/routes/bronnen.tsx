import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/bronnen')({
  component: BronnenPage,
})

function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.1 },
    )
    document
      .querySelectorAll('.fade-in-up')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

const bronnen = [
  {
    category: 'Officiële bronnen & aankondigingen',
    icon: '📢',
    color: '#3b82f6',
    items: [
      {
        title: 'SpaceX — Starlink officiële website',
        description: 'Abonnementsplannen, dekkingskaarten en technische specificaties',
        url: 'https://www.starlink.com',
        type: 'Website',
      },
      {
        title: 'SpaceX — Over Starlink (persbericht)',
        description:
          'Officiële aankondigingen over constellatiegrootte, abonneecijfers en uitbreidingen',
        url: 'https://www.spacex.com/starlink',
        type: 'Bedrijf',
      },
      {
        title: 'FCC-vergunning SpaceX (NGSO-constellatie)',
        description:
          'Goedkeuring voor ~12.000 satellieten met opties tot ~34.400 door de US Federal Communications Commission',
        url: 'https://www.fcc.gov',
        type: 'Overheid',
      },
      {
        title: 'Starlink op X (voorheen Twitter)',
        description:
          'Officiële aankondiging van 150-landen-dekking en 10 miljoen abonnees (2025–2026)',
        url: 'https://x.com/Starlink',
        type: 'Social media',
      },
    ],
  },
  {
    category: 'Wetenschappelijke artikelen',
    icon: '🔬',
    color: '#06b6d4',
    items: [
      {
        title:
          'Larson et al. (2023) — "Atmospheric Impact of Starlink Satellite Reentries"',
        description:
          'Studie gepubliceerd in Geophysical Research Letters (AGU) over aluminiumoxide-depositie in de stratosfeer door re-entering Starlink-satellieten',
        url: 'https://agupubs.onlinelibrary.wiley.com',
        type: 'Wetenschappelijk',
      },
      {
        title:
          'Dallas et al. (2020) — "The Environmental Impact of Satellites"',
        description:
          'Gepubliceerd in Nature — analyse van ruimtepuin, lanceringsemissies en de duurzaamheid van megaconstellaties',
        url: 'https://www.nature.com',
        type: 'Wetenschappelijk',
      },
      {
        title:
          'Boley & Byers (2021) — "Satellite mega-constellations create risks in Low Earth Orbit"',
        description:
          'Gepubliceerd in Nature Scientific Reports. Analyse van Kessler-syndroom risico\'s door Starlink en concurrenten',
        url: 'https://www.nature.com/articles/s41598-021-89909-7',
        type: 'Wetenschappelijk',
      },
      {
        title: 'Miraux (2022) — "Environmental Limits to the Space Sector\'s Growth"',
        description:
          'Science of the Total Environment — lifecycle-analyse van LEO-satellieten en de milieugrenzen van massaproductie',
        url: 'https://www.sciencedirect.com',
        type: 'Wetenschappelijk',
      },
    ],
  },
  {
    category: 'Nieuwsmedia & vakbladen',
    icon: '📰',
    color: '#a78bfa',
    items: [
      {
        title: 'The Wall Street Journal — SpaceX Revenue & Profit Figures (2025)',
        description:
          '"Starlink is a vital profit generator for SpaceX. Last year, the company generated about $8 billion in profit on $15–16 billion of revenue."',
        url: 'https://www.wsj.com',
        type: 'Media',
      },
      {
        title: 'Ars Technica — Starlink subscriber growth tracking',
        description:
          'Technische analyse van Starlink-abonneegroei, V2-satellietprestaties en directe mobiele verbinding',
        url: 'https://arstechnica.com',
        type: 'Tech media',
      },
      {
        title: 'Space News — LEO constellation market analysis 2025',
        description:
          'Overzicht van concurrenten (Kuiper, OneWeb, Telesat) en hun lanceerprogramma\'s',
        url: 'https://spacenews.com',
        type: 'Vakblad',
      },
      {
        title: 'The Verge — Starlink Direct-to-Cell Launch (2025)',
        description:
          'Verslag van de lancering van Direct-to-Cell-diensten voor smartphones via Starlink-satellieten',
        url: 'https://www.theverge.com',
        type: 'Tech media',
      },
    ],
  },
  {
    category: 'Satellietdata & ruimtevaartbronnen',
    icon: '🛰️',
    color: '#34d399',
    items: [
      {
        title: 'Jonathan\'s Space Report — Starlink Satellite Launch Log',
        description:
          'Gedetailleerde lanceergeschiedenis van alle Starlink-satellieten per missie',
        url: 'https://www.planet4589.org/space/jsr/jsr.html',
        type: 'Database',
      },
      {
        title: 'Celestrak — Starlink TLE Data',
        description:
          'Real-time Two-Line Element sets voor alle actieve Starlink-satellieten',
        url: 'https://celestrak.org/SOCRATES/query.php',
        type: 'Database',
      },
      {
        title: 'ESA Space Debris Office — Annual Statistics',
        description:
          'Jaarlijkse statistieken over ruimtepuin, actieve objecten en re-entry-cijfers',
        url: 'https://www.esa.int/Space_Safety/Space_Debris',
        type: 'Overheid',
      },
    ],
  },
  {
    category: 'Regelgeving & beleid',
    icon: '⚖️',
    color: '#fbbf24',
    items: [
      {
        title: 'International Telecommunication Union (ITU) — Satellite Regulations',
        description:
          'ITU Radio Regulations voor satellietfrequenties en orbitale coördinatie',
        url: 'https://www.itu.int/en/ITU-R/space/Pages/default.aspx',
        type: 'Internationaal',
      },
      {
        title: 'European Union Space Programme (EUSPA) — LEO Market Report',
        description:
          'EU-rapport over de commerciële satellietmarkt en regulatoire uitdagingen',
        url: 'https://www.euspa.europa.eu',
        type: 'Overheid',
      },
    ],
  },
]

function BronnenPage() {
  useScrollAnimations()

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      {/* Hero */}
      <div
        className="starfield"
        style={{
          padding: '5rem 1.5rem 4rem',
          textAlign: 'center',
          borderBottom: '1px solid rgba(59,130,246,0.15)',
          position: 'relative',
        }}
      >
        <div style={{ position: 'relative', zIndex: 1 }}>
          <span
            style={{
              fontSize: '0.8rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: '#3b82f6',
              fontWeight: 600,
            }}
          >
            Pagina 06
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              marginTop: '0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <span className="gradient-text">Bronnen</span>
          </h1>
          <p
            style={{
              color: '#94a3b8',
              maxWidth: '600px',
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Alle gebruikte bronnen, studies, officiële aankondigingen en nieuwsmedia
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Disclaimer */}
        <div
          className="fade-in-up"
          style={{
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.25)',
            borderRadius: '12px',
            padding: '1.5rem 2rem',
            marginBottom: '3rem',
            display: 'flex',
            gap: '1rem',
            alignItems: 'flex-start',
          }}
        >
          <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>ℹ️</span>
          <div>
            <p style={{ color: '#fbbf24', fontWeight: 700, margin: '0 0 0.5rem' }}>
              Over de bronnen
            </p>
            <p style={{ color: '#d97706', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
              Starlink is een privaat project. De data komen grotendeels van SpaceX /
              Starlink zelf en recente studies. Veel feitelijke informatie komt uit
              officiële aankondigingen, wetenschappelijke artikelen (Nature, AGU) en
              gerespecteerde media. Kwantitatieve cijfers voor milieu-impact zijn
              deels gebaseerd op modellen en schattingen.
            </p>
          </div>
        </div>

        {/* Source categories */}
        {bronnen.map((cat, i) => (
          <div key={cat.category} className="fade-in-up" style={{ marginBottom: '3rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '1.5rem',
                paddingBottom: '0.75rem',
                borderBottom: `1px solid ${cat.color}33`,
              }}
            >
              <span style={{ fontSize: '1.5rem' }}>{cat.icon}</span>
              <h2
                style={{
                  fontSize: '1.25rem',
                  fontWeight: 700,
                  color: cat.color,
                  margin: 0,
                }}
              >
                {cat.category}
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {cat.items.map((item, j) => (
                <div
                  key={j}
                  className="glass-card"
                  style={{
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1rem',
                    transition: 'border-color 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = `${cat.color}55`
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(59,130,246,0.2)'
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      background: `${cat.color}20`,
                      border: `1px solid ${cat.color}33`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      fontSize: '1rem',
                    }}
                  >
                    {j + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        flexWrap: 'wrap',
                        marginBottom: '0.25rem',
                      }}
                    >
                      <span
                        style={{
                          fontWeight: 700,
                          color: '#f0f6ff',
                          fontSize: '0.95rem',
                          flex: 1,
                        }}
                      >
                        {item.title}
                      </span>
                      <span
                        style={{
                          background: `${cat.color}15`,
                          color: cat.color,
                          padding: '0.15rem 0.6rem',
                          borderRadius: '100px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          flexShrink: 0,
                          border: `1px solid ${cat.color}30`,
                        }}
                      >
                        {item.type}
                      </span>
                    </div>
                    <p
                      style={{
                        color: '#94a3b8',
                        fontSize: '0.88rem',
                        lineHeight: 1.6,
                        margin: '0 0 0.5rem',
                      }}
                    >
                      {item.description}
                    </p>
                    <span
                      style={{
                        color: '#3b82f6',
                        fontSize: '0.8rem',
                        fontFamily: 'monospace',
                      }}
                    >
                      {item.url}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '3rem',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to="/balans"
            style={{ color: '#60a5fa', textDecoration: 'none', fontWeight: 600 }}
          >
            ← Balans opmaken
          </Link>
          <Link
            to="/"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              color: '#fff',
              padding: '0.75rem 1.75rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Terug naar Home →
          </Link>
        </div>
      </div>
    </div>
  )
}
