import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

export const Route = createFileRoute('/wat-is-starlink')({
  component: WatIsStarlinkPage,
})

const timelineEvents = [
  {
    year: '2002',
    title: 'Oprichting SpaceX',
    text: 'Ruimtevaartbedrijf van Elon Musk, oorspronkelijk voor herbruikbare raketten en Marsplannen. Starlink werd aangekondigd in januari 2015 tijdens de opening van een nieuw kantoor in Redmond.',
    icon: '🚀',
  },
  {
    year: '2015',
    title: 'Aankondiging Starlink',
    text: 'Elon Musk kondigt in januari 2015 het Starlink-project officieel aan in Redmond, Washington. Het doel: wereldwijd snel internet via een constellatie van kleine satellieten in lage baan.',
    icon: '📡',
  },
  {
    year: '2019',
    title: 'Lanceringen starten',
    text: 'De eerste 60 test-satellieten v1.0 gingen in mei 2019 de ruimte in. Inmiddels (mrt. 2026) zijn er ruim 10.000 in baan. SpaceX mag in totaal bijna 12.000 Starlinks lanceren (met opties tot ~34.400).',
    icon: '🛸',
  },
  {
    year: '2020',
    title: 'Publieke beta-test',
    text: 'Better Than Nothing Beta: Starlink opent zijn diensten voor een beperkte groep testgebruikers. Snelheden van 50–150 Mbps worden gerapporteerd, een revolutie voor afgelegen gebieden.',
    icon: '🧪',
  },
  {
    year: '2021',
    title: 'Commerciële uitrol',
    text: 'Starlink lanceert commerciële diensten in meerdere landen en bereikt 10.000 actieve abonnees. Maritieme en luchtvaartdiensten worden aangekondigd.',
    icon: '🌐',
  },
  {
    year: '2022',
    title: '1 miljoen abonnees',
    text: 'Starlink bereikt eind 2022 de mijlpaal van 1 miljoen actieve abonnees. Het netwerk speelt ook een cruciale rol in Oekraïne na de Russische invasie.',
    icon: '📊',
  },
  {
    year: '2024',
    title: '4 miljoen abonnees',
    text: 'In september 2024 telt Starlink 4 miljoen actieve gebruikers wereldwijd. Direct-to-Cell technologie wordt getest, waarmee smartphones rechtstreeks verbinding maken met satellieten.',
    icon: '📱',
  },
  {
    year: '2025',
    title: '9 miljoen abonnees',
    text: 'Eind 2025 zijn er meer dan 10.000 Starlink-satellieten actief en bedient het netwerk circa 9 miljoen klanten in meer dan 150 landen. SpaceX lanceert V3-satellieten met grotere capaciteit.',
    icon: '🌟',
  },
  {
    year: '2026',
    title: '10 miljoen abonnees',
    text: 'In februari 2026 bereikt Starlink de mijlpaal van 10 miljoen actieve abonnees. Het netwerk blijft uitbreiden met nieuwe satellieten en markten.',
    icon: '🏆',
  },
]

function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 },
    )
    document
      .querySelectorAll(
        '.fade-in-up, .fade-in-left, .fade-in-right, .timeline-item',
      )
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function SubscriberChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const w = window as any
    if (!w.Chart || !canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    const chart = new w.Chart(ctx, {
      type: 'line',
      data: {
        labels: ['Eind 2022', 'Sep 2024', 'Eind 2025', 'Feb 2026'],
        datasets: [
          {
            label: 'Actieve abonnees (miljoen)',
            data: [1, 4, 9, 10],
            borderColor: '#3b82f6',
            backgroundColor: 'rgba(59,130,246,0.15)',
            pointBackgroundColor: '#06b6d4',
            pointBorderColor: '#06b6d4',
            pointRadius: 8,
            pointHoverRadius: 10,
            borderWidth: 3,
            fill: true,
            tension: 0.4,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            labels: { color: '#94a3b8', font: { size: 13 } },
          },
          tooltip: {
            callbacks: {
              label: (ctx: any) => ` ${ctx.parsed.y} miljoen abonnees`,
            },
          },
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(59,130,246,0.1)' },
          },
          y: {
            ticks: {
              color: '#94a3b8',
              callback: (v: any) => `${v}M`,
            },
            grid: { color: 'rgba(59,130,246,0.1)' },
            min: 0,
            max: 12,
          },
        },
      },
    })

    return () => chart.destroy()
  }, [])

  return (
    <div
      className="glass-card fade-in-up"
      style={{ padding: '2rem', marginTop: '3rem' }}
    >
      <h3
        style={{
          fontSize: '1.3rem',
          fontWeight: 700,
          marginBottom: '1.5rem',
          color: '#60a5fa',
        }}
      >
        📊 Exponentiële abonneegroei
      </h3>
      <canvas ref={canvasRef} height={300} />
    </div>
  )
}

function TechDiagram() {
  return (
    <div className="fade-in-up" style={{ marginTop: '3rem' }}>
      <h3
        style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          marginBottom: '2rem',
          color: '#60a5fa',
        }}
      >
        🔧 Technische kenmerken
      </h3>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {/* LEO */}
        <div
          className="glass-card"
          style={{ padding: '1.75rem' }}
        >
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            🛰️
          </div>
          <h4
            style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#f0f6ff' }}
          >
            LEO-satellieten
          </h4>
          <p style={{ color: '#94a3b8', lineHeight: 1.6, fontSize: '0.95rem' }}>
            Draaien op <strong style={{ color: '#60a5fa' }}>~340–550 km hoogte</strong>,
            wat resulteert in een latency van slechts{' '}
            <strong style={{ color: '#60a5fa' }}>~20–40 ms</strong> — vergelijkbaar met
            vaste breedband.
          </p>
        </div>

        {/* GEO vergelijking */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            🌍
          </div>
          <h4
            style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#f0f6ff' }}
          >
            LEO vs GEO Vergelijking
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div
              style={{
                background: 'rgba(59,130,246,0.15)',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
              }}
            >
              <strong style={{ color: '#60a5fa' }}>Starlink LEO:</strong>{' '}
              <span style={{ color: '#cbd5e1' }}>340–550 km · 20–40 ms latency</span>
            </div>
            <div
              style={{
                background: 'rgba(100,116,139,0.15)',
                padding: '0.75rem',
                borderRadius: '8px',
                fontSize: '0.9rem',
              }}
            >
              <strong style={{ color: '#94a3b8' }}>Traditioneel GEO:</strong>{' '}
              <span style={{ color: '#64748b' }}>~36.000 km · 600+ ms latency</span>
            </div>
          </div>
        </div>

        {/* Dishy */}
        <div className="glass-card" style={{ padding: '1.75rem' }}>
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
            📡
          </div>
          <h4
            style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#f0f6ff' }}
          >
            Dishy McFlatface
          </h4>
          <p style={{ color: '#94a3b8', lineHeight: 1.6, fontSize: '0.95rem' }}>
            De gebruikersschotel (bijgenaamd "Dishy") is een phased-array antenne
            die automatisch richt op Starlink-satellieten. Zelfinstellend, weerbestendig
            en ontworpen voor eenvoudige installatie.
          </p>
        </div>
      </div>

      {/* Diagram LEO vs GEO visual */}
      <div
        className="glass-card"
        style={{ padding: '2rem', marginTop: '1.5rem', textAlign: 'center' }}
      >
        <h4 style={{ color: '#60a5fa', fontWeight: 700, marginBottom: '2rem' }}>
          Visuele vergelijking: LEO vs GEO satellietbanen
        </h4>
        <div
          style={{
            position: 'relative',
            height: '200px',
            maxWidth: '500px',
            margin: '0 auto',
          }}
        >
          {/* Earth */}
          <div
            style={{
              position: 'absolute',
              bottom: '10px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 35% 35%, #1d4ed8, #0f172a)',
              boxShadow: '0 0 20px rgba(29,78,216,0.5)',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
            }}
          >
            🌍
          </div>

          {/* LEO orbit */}
          <div
            style={{
              position: 'absolute',
              bottom: '25px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '160px',
              height: '160px',
              borderRadius: '50%',
              border: '2px solid rgba(59,130,246,0.5)',
              zIndex: 2,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-14px',
                right: '10px',
                background: '#3b82f6',
                color: '#fff',
                fontSize: '0.65rem',
                padding: '2px 6px',
                borderRadius: '4px',
                whiteSpace: 'nowrap',
              }}
            >
              LEO ~550 km
            </div>
          </div>

          {/* GEO orbit hint */}
          <div
            style={{
              position: 'absolute',
              top: '0',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '400px',
              height: '400px',
              borderRadius: '50%',
              border: '1px dashed rgba(100,116,139,0.3)',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: '5px',
              right: '0',
              color: '#64748b',
              fontSize: '0.65rem',
              whiteSpace: 'nowrap',
            }}
          >
            GEO ~36.000 km (niet op schaal)
          </div>
        </div>
      </div>
    </div>
  )
}

function WatIsStarlinkPage() {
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
            Pagina 02
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              marginTop: '0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            Wat is <span className="gradient-text">Starlink?</span>
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Main intro text */}
        <div className="glass-card fade-in-up" style={{ padding: '2.5rem', marginBottom: '3rem' }}>
          <p style={{ fontSize: '1.1rem', lineHeight: 1.85, color: '#cbd5e1' }}>
            Starlink is het satellietinternetnetwerk van SpaceX, het ruimtebedrijf van
            Elon Musk. Het netwerk bestaat uit een grote constellatie van kleine
            satellieten in een lage baan om de aarde (low Earth orbit, of LEO). SpaceX
            begon in 2019 met de lanceringen, en eind 2025 waren er al meer dan 10.000
            Starlink-satellieten actief. Starlink meldde toen zelf op X dat het
            internetdekking bood in ongeveer 150 landen wereldwijd. Starlink wil
            betaalbaar internet beschikbaar te maken over de hele wereld, vooral op
            plaatsen waar traditionele netwerken ontbreken of slecht functioneren. In de
            loop der jaren is Starlink uitgegroeid tot een cruciale infrastructuur voor
            zowel commerciële toepassingen als noodcommunicatie en militaire inzet.
            Tegelijk roept deze megaconstellatie ook vragen op over de impact op het
            milieu, de ruimtevaart en astronomische waarnemingen.
          </p>
        </div>

        {/* Note box */}
        <div
          className="fade-in-up"
          style={{
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.25)',
            borderRadius: '12px',
            padding: '1.5rem 2rem',
            marginBottom: '4rem',
            display: 'flex',
            gap: '1rem',
            alignItems: 'flex-start',
          }}
        >
          <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>ℹ️</span>
          <p style={{ color: '#fbbf24', fontSize: '0.95rem', lineHeight: 1.7, margin: 0 }}>
            <strong>Databronnen:</strong> Starlink is een privaat project. De data komen
            grotendeels van SpaceX / Starlink zelf en recente studies. Veel feitelijke
            informatie komt uit officiële aankondigingen, wetenschappelijke artikelen
            (Nature, AGU) en gerespecteerde media.
          </p>
        </div>

        {/* Subscriber chart */}
        <SubscriberChart />

        <div className="section-divider" style={{ margin: '4rem 0' }} />

        {/* Timeline title */}
        <h2
          className="fade-in-up"
          style={{
            fontSize: '1.8rem',
            fontWeight: 700,
            marginBottom: '3rem',
            textAlign: 'center',
          }}
        >
          Tijdlijn van Starlink
        </h2>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {/* Center line */}
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(to bottom, transparent, rgba(59,130,246,0.4) 10%, rgba(59,130,246,0.4) 90%, transparent)',
              transform: 'translateX(-50%)',
            }}
          />

          {timelineEvents.map((event, i) => {
            const isLeft = i % 2 === 0
            return (
              <div
                key={i}
                className={`timeline-item ${isLeft ? 'fade-in-left' : 'fade-in-right'}`}
                style={{
                  display: 'flex',
                  justifyContent: isLeft ? 'flex-start' : 'flex-end',
                  marginBottom: '2.5rem',
                  position: 'relative',
                }}
              >
                {/* Center dot */}
                <div
                  style={{
                    position: 'absolute',
                    left: '50%',
                    top: '1.5rem',
                    transform: 'translateX(-50%)',
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    background: '#3b82f6',
                    border: '3px solid var(--bg-primary)',
                    boxShadow: '0 0 12px rgba(59,130,246,0.6)',
                    zIndex: 2,
                  }}
                />

                <div
                  className="glass-card"
                  style={{
                    width: '44%',
                    padding: '1.5rem',
                    marginLeft: isLeft ? 0 : undefined,
                    marginRight: isLeft ? undefined : 0,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      marginBottom: '0.75rem',
                    }}
                  >
                    <span style={{ fontSize: '1.5rem' }}>{event.icon}</span>
                    <span
                      style={{
                        background: 'rgba(59,130,246,0.2)',
                        color: '#60a5fa',
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        fontWeight: 700,
                        fontSize: '0.9rem',
                      }}
                    >
                      {event.year}
                    </span>
                  </div>
                  <h4
                    style={{
                      fontWeight: 700,
                      fontSize: '1.05rem',
                      marginBottom: '0.5rem',
                      color: '#f0f6ff',
                    }}
                  >
                    {event.title}
                  </h4>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.65, margin: 0 }}>
                    {event.text}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        <div className="section-divider" style={{ margin: '4rem 0' }} />

        {/* Technical features */}
        <TechDiagram />

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginTop: '5rem',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to="/"
            style={{
              color: '#60a5fa',
              textDecoration: 'none',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            ← Home
          </Link>
          <Link
            to="/ondernemerschap"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              color: '#fff',
              padding: '0.75rem 1.75rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Volgende: Ondernemerschap →
          </Link>
        </div>
      </div>
    </div>
  )
}
