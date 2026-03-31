import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'

export const Route = createFileRoute('/duurzaamheid')({
  component: DuurzaamheidPage,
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
      .querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right')
      .forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function MaterialsChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const w = window as any
    if (!w.Chart || !canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    const chart = new w.Chart(ctx, {
      type: 'bar',
      data: {
        labels: [
          'Aluminium (ton/jaar)',
          'Composieten (ton/jaar)',
          'Elektronica (ton/jaar)',
          'Brandstof (ton/lancering)',
          'Al₂O₃ atmosfeer (ton/jaar)',
          'Roetdeeltjes (ton/jaar)',
        ],
        datasets: [
          {
            label: 'Geschatte hoeveelheid (ton)',
            data: [1800, 420, 190, 550, 1000, 50],
            backgroundColor: [
              'rgba(59,130,246,0.7)',
              'rgba(59,130,246,0.6)',
              'rgba(59,130,246,0.5)',
              'rgba(239,68,68,0.7)',
              'rgba(239,68,68,0.6)',
              'rgba(239,68,68,0.5)',
            ],
            borderColor: [
              'rgba(59,130,246,1)',
              'rgba(59,130,246,0.9)',
              'rgba(59,130,246,0.8)',
              'rgba(239,68,68,1)',
              'rgba(239,68,68,0.9)',
              'rgba(239,68,68,0.8)',
            ],
            borderWidth: 1,
            borderRadius: 6,
          },
        ],
      },
      options: {
        responsive: true,
        indexAxis: 'y' as const,
        plugins: {
          legend: { labels: { color: '#94a3b8' } },
          tooltip: {
            callbacks: {
              label: (ctx: any) => ` ${ctx.parsed.x} ton (geschat)`,
            },
          },
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(59,130,246,0.1)' },
          },
          y: {
            ticks: { color: '#94a3b8', font: { size: 11 } },
            grid: { color: 'rgba(59,130,246,0.1)' },
          },
        },
      },
    })

    return () => chart.destroy()
  }, [])

  return (
    <div className="glass-card fade-in-up" style={{ padding: '2rem', marginTop: '2rem' }}>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#60a5fa', marginBottom: '0.5rem' }}>
        📊 Grondstoffen & Schadelijke stoffen (geschatte cijfers per jaar, 2025)
      </h3>
      <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
        Blauw = grondstoffen / materiaalgebruik · Rood = uitstoot en atmosferische impact
      </p>
      <canvas ref={canvasRef} height={320} />
    </div>
  )
}

function AtmosphericDebrisChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const w = window as any
    if (!w.Chart || !canvasRef.current) return
    const ctx = canvasRef.current.getContext('2d')
    if (!ctx) return

    const chart = new w.Chart(ctx, {
      type: 'line',
      data: {
        labels: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
        datasets: [
          {
            label: 'Verbrande satellietmassa (ton)',
            data: [2, 8, 25, 80, 200, 450, 900],
            borderColor: '#ef4444',
            backgroundColor: 'rgba(239,68,68,0.1)',
            pointBackgroundColor: '#ef4444',
            borderWidth: 3,
            fill: true,
            tension: 0.4,
          },
          {
            label: 'Al₂O₃ depositie (ton, geschat)',
            data: [1, 4, 12, 40, 100, 225, 450],
            borderColor: '#f97316',
            backgroundColor: 'rgba(249,115,22,0.08)',
            pointBackgroundColor: '#f97316',
            borderWidth: 2,
            fill: true,
            tension: 0.4,
            borderDash: [5, 3],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { labels: { color: '#94a3b8', font: { size: 12 } } },
        },
        scales: {
          x: {
            ticks: { color: '#94a3b8' },
            grid: { color: 'rgba(59,130,246,0.1)' },
          },
          y: {
            ticks: { color: '#94a3b8', callback: (v: any) => `${v}t` },
            grid: { color: 'rgba(59,130,246,0.1)' },
          },
        },
      },
    })

    return () => chart.destroy()
  }, [])

  return (
    <div className="glass-card fade-in-up" style={{ padding: '2rem', marginTop: '2rem' }}>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#f87171', marginBottom: '0.5rem' }}>
        📈 Atmosferisch puin door re-entry (cumulatief, geschat)
      </h3>
      <p style={{ color: '#64748b', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
        Gebaseerd op gepubliceerde studies (Nature, AGU). Exacte waarden zijn modelmatig.
      </p>
      <canvas ref={canvasRef} height={280} />
    </div>
  )
}

function SatelliteComponents() {
  const parts = [
    { name: 'Aluminium frame', pct: 45, color: '#60a5fa', desc: 'Hoofd structuur, verbrandt volledig bij re-entry' },
    { name: 'Zonnepanelen', pct: 20, color: '#fbbf24', desc: 'GaAs cellen, silicium, koper' },
    { name: 'Elektronisch systeem', pct: 15, color: '#34d399', desc: 'Processoren, geheugen, zeldzame aardmetalen' },
    { name: 'Antenne arrays', pct: 12, color: '#a78bfa', desc: 'Krypton-ionen-aandrijving, phased array antennes' },
    { name: 'Ionenaandrijving', pct: 5, color: '#f97316', desc: 'Krypton-brandstoftank + motor' },
    { name: 'Overig', pct: 3, color: '#94a3b8', desc: 'Thermische isolatie, bedrading, etc.' },
  ]

  return (
    <div className="glass-card fade-in-up" style={{ padding: '2rem', marginTop: '2rem' }}>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#60a5fa', marginBottom: '1.5rem' }}>
        🛰️ Samenstelling van een Starlink-satelliet (v2)
      </h3>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        {/* Visual satellite */}
        <div
          style={{
            width: '180px',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: '180px',
              height: '80px',
              background: 'linear-gradient(135deg, #1e3a5f, #0f2040)',
              border: '2px solid rgba(59,130,246,0.4)',
              borderRadius: '12px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <span style={{ fontSize: '2rem' }}>🛰️</span>
            {/* Solar panels */}
            <div
              style={{
                position: 'absolute',
                left: '-50px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '45px',
                height: '30px',
                background: 'rgba(251,191,36,0.3)',
                border: '1px solid rgba(251,191,36,0.5)',
                borderRadius: '4px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '2px',
                padding: '3px',
              }}
            >
              {Array(9).fill(0).map((_, i) => (
                <div key={i} style={{ background: 'rgba(251,191,36,0.6)', borderRadius: '1px' }} />
              ))}
            </div>
            <div
              style={{
                position: 'absolute',
                right: '-50px',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '45px',
                height: '30px',
                background: 'rgba(251,191,36,0.3)',
                border: '1px solid rgba(251,191,36,0.5)',
                borderRadius: '4px',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: '2px',
                padding: '3px',
              }}
            >
              {Array(9).fill(0).map((_, i) => (
                <div key={i} style={{ background: 'rgba(251,191,36,0.6)', borderRadius: '1px' }} />
              ))}
            </div>
          </div>
          <p style={{ color: '#64748b', fontSize: '0.75rem', textAlign: 'center', marginTop: '0.75rem' }}>
            Schematische weergave Starlink V2
          </p>
        </div>

        {/* Component bars */}
        <div style={{ flex: 1, minWidth: '240px' }}>
          {parts.map((part) => (
            <div key={part.name} style={{ marginBottom: '0.75rem' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  marginBottom: '0.25rem',
                }}
              >
                <span style={{ fontSize: '0.85rem', color: '#f0f6ff', fontWeight: 600 }}>
                  {part.name}
                </span>
                <span style={{ fontSize: '0.85rem', color: part.color, fontWeight: 700 }}>
                  {part.pct}%
                </span>
              </div>
              <div
                style={{
                  height: '8px',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${part.pct}%`,
                    background: part.color,
                    borderRadius: '4px',
                    transition: 'width 1s ease',
                  }}
                />
              </div>
              <p style={{ fontSize: '0.75rem', color: '#64748b', margin: '0.2rem 0 0' }}>
                {part.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function DuurzaamheidPage() {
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
            Pagina 04
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              marginTop: '0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <span className="gradient-text">Duurzaamheid</span>
          </h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            Milieu-impact van de Starlink-megaconstellatie: materialen, lancering en re-entry
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Materiaalgebruik */}
        <div className="fade-in-up" style={{ marginBottom: '4rem' }}>
          <h2
            style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem', color: '#60a5fa' }}
          >
            🔩 Materiaalgebruik
          </h2>
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <p style={{ color: '#cbd5e1', lineHeight: 1.85, fontSize: '1.05rem' }}>
              De satellieten van Starlink, ontwikkeld door SpaceX, zijn ontworpen
              volgens principes van massaproductie en schaalbaarheid. Net zoals andere
              satellieten bestaan Starlink-satellieten uit lichte en sterke materialen,
              voornamelijk aluminium en composieten. De productie van aluminium,
              batterijen en elektronische componenten is bijzonder energie-intensief en
              vereist de ontginning van schaarse grondstoffen zoals bauxiet en lithium.
            </p>
          </div>

          <SatelliteComponents />
          <MaterialsChart />
        </div>

        <div className="section-divider" />

        {/* Re-entry */}
        <div className="fade-in-up" style={{ marginTop: '3rem', marginBottom: '4rem' }}>
          <h2
            style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '1.5rem', color: '#f87171' }}
          >
            🔥 Re-entry en atmosferische impact
          </h2>
          <div className="glass-card" style={{ padding: '2.5rem' }}>
            <p style={{ color: '#cbd5e1', lineHeight: 1.85, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              Een centraal onderdeel van het systeem van Starlink is dat satellieten
              zich in een relatief lage baan rond de aarde bevinden en na hun
              operationele levensduur gecontroleerd terugkeren in de atmosfeer. Bij het
              opbranden van satellieten tijdens de re-entry komen metaaldeeltjes vrij,
              voornamelijk in de vorm van aluminiumoxide (Al₂O₃).
            </p>
            <p style={{ color: '#cbd5e1', lineHeight: 1.85, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              De potentiële impact hiervan situeert zich onder meer in de aantasting van
              de ozonlaag en verstoringen in de stralingsbalans van de atmosfeer.
            </p>
            <p style={{ color: '#cbd5e1', lineHeight: 1.85, fontSize: '1.05rem' }}>
              In tegenstelling tot traditionele satellieten, die vaak een levensduur
              hebben van 10 tot 15 jaar, blijven Starlink-satellieten gemiddeld slechts
              ongeveer 5 jaar operationeel. Dit verhoogt het ritme van lancering én
              verbranding aanzienlijk.
            </p>
          </div>

          {/* Key fact boxes */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
              marginTop: '1.5rem',
            }}
          >
            {[
              {
                label: 'Levensduur Starlink',
                value: '~5 jaar',
                sub: 'vs 10–15 jaar traditioneel',
                color: '#f87171',
                bg: 'rgba(239,68,68,0.1)',
              },
              {
                label: 'Al₂O₃ per re-entry',
                value: '~30 kg',
                sub: 'per satelliet (V1.5)',
                color: '#fb923c',
                bg: 'rgba(249,115,22,0.1)',
              },
              {
                label: 'Stratosfeer impact',
                value: 'Ozondepletie',
                sub: 'Wetenschappelijk onderzocht',
                color: '#fbbf24',
                bg: 'rgba(251,191,36,0.1)',
              },
              {
                label: 'Jaarlijkse re-entries',
                value: '~500–2000',
                sub: 'geschat voor 2025',
                color: '#f87171',
                bg: 'rgba(239,68,68,0.1)',
              },
            ].map((fact) => (
              <div
                key={fact.label}
                style={{
                  background: fact.bg,
                  border: `1px solid ${fact.color}33`,
                  borderRadius: '12px',
                  padding: '1.25rem',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    fontSize: '1.4rem',
                    fontWeight: 800,
                    color: fact.color,
                    marginBottom: '0.25rem',
                  }}
                >
                  {fact.value}
                </div>
                <div style={{ fontWeight: 600, color: '#f0f6ff', fontSize: '0.85rem' }}>
                  {fact.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '0.2rem' }}>
                  {fact.sub}
                </div>
              </div>
            ))}
          </div>

          <AtmosphericDebrisChart />
        </div>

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
            to="/ondernemerschap"
            style={{
              color: '#60a5fa',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            ← Ondernemerschap
          </Link>
          <Link
            to="/balans"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              color: '#fff',
              padding: '0.75rem 1.75rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Volgende: Balans opmaken →
          </Link>
        </div>
      </div>
    </div>
  )
}
