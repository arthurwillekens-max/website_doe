import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/balans')({
  component: BalansPage,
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

function BalansPage() {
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
            Pagina 05
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              marginTop: '0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            We maken de{' '}
            <span className="gradient-text">balans op</span>
          </h1>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Intro analysis */}
        <div className="glass-card fade-in-up" style={{ padding: '2.5rem', marginBottom: '3rem' }}>
          <p style={{ color: '#cbd5e1', lineHeight: 1.85, fontSize: '1.1rem' }}>
            De analyse van Starlink toont duidelijk aan dat het bedrijf vandaag
            bijzonder sterk presteert op vlak van ondernemerschap.
          </p>
        </div>

        {/* Transition themes */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '4rem' }}>
          {[
            {
              icon: '📐',
              title: 'Van schaalvergroting naar slimme schaal',
              text: 'Starlink heeft aangetoond dat massaproductie van satellieten technisch en economisch haalbaar is. De uitdaging voor de toekomst ligt in het opschalen op een manier die duurzamer en verantwoorder is — niet enkel groter, maar ook slimmer.',
              color: '#3b82f6',
            },
            {
              icon: '♻️',
              title: 'Een verschuiving naar een circulair ruimte-economisch model',
              text: 'Het huidige lineaire model — lanceren, gebruiken, verbranden — moet evolueren naar een circulair model waarbij materialen worden hergebruikt en de atmosferische impact geminimaliseerd wordt.',
              color: '#06b6d4',
            },
            {
              icon: '⚡',
              title: 'Duurzaamheid als motor voor efficiëntie',
              text: 'Duurzaamheidsmaatregelen kunnen ook economisch voordelig zijn: langere satellietlevensduur, efficiënter materiaalgebruik en verminderde lanceerkosten gaan hand in hand met een betere ecologische voetafdruk.',
              color: '#34d399',
            },
            {
              icon: '🏆',
              title: 'Duurzaamheid als strategisch voordeel in een competitieve markt',
              text: 'In een sector waar concurrenten (Kuiper, OneWeb) hun duurzaamheidsprofielen versterken, kan Starlink zijn leiderspositie ook op dit vlak uitspelen — als het de juiste keuzes maakt.',
              color: '#a78bfa',
            },
          ].map((item, i) => (
            <div
              key={i}
              className={`fade-in-${i % 2 === 0 ? 'left' : 'right'}`}
              style={{
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'flex-start',
                background: 'rgba(15,32,64,0.6)',
                border: `1px solid ${item.color}33`,
                borderLeft: `4px solid ${item.color}`,
                borderRadius: '12px',
                padding: '1.75rem',
              }}
            >
              <span style={{ fontSize: '2rem', flexShrink: 0 }}>{item.icon}</span>
              <div>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: item.color,
                    marginBottom: '0.75rem',
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ color: '#cbd5e1', lineHeight: 1.75, margin: 0, fontSize: '1rem' }}>
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="section-divider" />

        {/* The key highlighted insight */}
        <div
          className="fade-in-up"
          style={{ marginTop: '3rem', marginBottom: '4rem' }}
        >
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              textAlign: 'center',
              marginBottom: '2rem',
              color: '#f0f6ff',
            }}
          >
            ⭐ Sleutelbevinding
          </h2>

          <div
            style={{
              background: 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(6,182,212,0.08), rgba(139,92,246,0.08))',
              border: '2px solid rgba(59,130,246,0.4)',
              borderRadius: '16px',
              padding: '2.5rem',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Decorative corner accents */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '60px',
                height: '60px',
                borderTop: '3px solid rgba(59,130,246,0.5)',
                borderLeft: '3px solid rgba(59,130,246,0.5)',
                borderTopLeftRadius: '14px',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '60px',
                height: '60px',
                borderBottom: '3px solid rgba(6,182,212,0.5)',
                borderRight: '3px solid rgba(6,182,212,0.5)',
                borderBottomRightRadius: '14px',
              }}
            />

            <p
              style={{
                color: '#e2e8f0',
                lineHeight: 1.85,
                fontSize: '1.05rem',
                fontWeight: 500,
                letterSpacing: '0.02em',
                position: 'relative',
                zIndex: 1,
              }}
            >
              EEN VAN DE BELANGRIJKSTE INZICHTEN DIE DIT ONDERZOEK ONS HEEFT GEGEVEN IS HET
              VOLGENDE. STARLINK IS EEN ZODANIGE 'GROOTMACHT' OP VLAK VAN SATELLIETEN DAT
              HET BEDRIJF NOOIT MEER HAAR LEIDERSPOSITIE ZAL WILLEN OPGEVEN. DIT IS
              NATUURLIJK TE BEGRIJPEN, MAAR KAN OOK DE REDEN ZIJN VOOR ENIGE BEZORGDHEID
              NAAR DE TOEKOMST TOE ALS WE KIJKEN NAAR DUURZAAMHEID. ZOALS EERDER BESPROKEN
              SLAAGT STARLINK ERIN OP EEN HEEL KORTE PERIODE ENORM VEEL SATELLIETEN DE
              RUIMTE IN TE STUREN. VOORLOPIG IS DIT IN ZEKERE ZIN TE VERANTWOORDEN OMWILLE
              VAN DE NOOD EN VRAAG NAAR MEER VERBONDENHEID VIA SATELLIETEN. HET IS ECHTER
              VAN BELANG TE BESEFFEN DAT ER IN DE – AL DAN NIET NABIJE – TOEKOMST EEN PUNT
              ZAL KOMEN WAAROP ER OBJECTIEF (MEER DAN) GENOEG SATELLIETEN ROND DE AARDE
              CIRKELEN OM ONS TE VOORZIENEN VAN DIE NODIGE CONNECTIES. IEDEREEN BEGRIJPT
              DAT STARLINK OP DAT PUNT NIET ZAL STOPPEN MET PRODUCEREN EN LANCEREN VAN
              SATELLIETEN. DIT ZOU ZOWEL HUN LEIDERSPOSITIE IN DE SATELLIET-SPACERACE ALS
              HUN WINST NEGATIEF BEINVLOEDEN. M.A.W.: ALS DIT PUNT WORDT BEREIKT, ZAL
              STARLINKS ABSOLUTE PRIORITEIT ONHERROEPELIJK VERSCHUIVEN NAAR WINST (ER VAN
              UITGAANDE DAT DIT NIET REEDS ZO IS).{' '}
              <span style={{ color: '#94a3b8' }}>
                Het is heel belangrijk deze balans op te merken en in te zien welke
                aspecten voor een onderneming – omwille van omstandigheden – de
                duurzaamheid in het gedrang brengen.
              </span>
            </p>
          </div>
        </div>

        {/* Summary table */}
        <div className="fade-in-up" style={{ marginBottom: '4rem' }}>
          <h2
            style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '2rem', color: '#f0f6ff' }}
          >
            📋 Samenvattende evaluatie
          </h2>
          <div
            className="glass-card"
            style={{ overflow: 'hidden', padding: 0 }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr
                  style={{
                    background: 'rgba(59,130,246,0.15)',
                    borderBottom: '1px solid rgba(59,130,246,0.2)',
                  }}
                >
                  <th
                    style={{
                      padding: '1rem 1.5rem',
                      textAlign: 'left',
                      color: '#60a5fa',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    Dimensie
                  </th>
                  <th
                    style={{
                      padding: '1rem 1.5rem',
                      textAlign: 'left',
                      color: '#60a5fa',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    Beoordeling
                  </th>
                  <th
                    style={{
                      padding: '1rem 1.5rem',
                      textAlign: 'left',
                      color: '#60a5fa',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    Score
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  {
                    dim: 'Technologische innovatie',
                    eval: 'Revolutionair — LEO-constellatie, phased array, direct-to-cell',
                    score: '⭐⭐⭐⭐⭐',
                    positive: true,
                  },
                  {
                    dim: 'Ondernemerschap & groei',
                    eval: 'Uitzonderlijk sterk — marktleider met exponentiële groei',
                    score: '⭐⭐⭐⭐⭐',
                    positive: true,
                  },
                  {
                    dim: 'Bereikbaarheid internet',
                    eval: 'Groot positief effect voor afgelegen gebieden',
                    score: '⭐⭐⭐⭐',
                    positive: true,
                  },
                  {
                    dim: 'Atmosferische impact',
                    eval: 'Zorgwekkend — Al₂O₃ depositie neemt snel toe',
                    score: '⚠️⚠️⚠️',
                    positive: false,
                  },
                  {
                    dim: 'Ruimtepuin & Kessler',
                    eval: 'Risico aanwezig — gecontroleerde deorbiting vereist',
                    score: '⚠️⚠️',
                    positive: false,
                  },
                  {
                    dim: 'Duurzaamheid (lange termijn)',
                    eval: 'Onvoldoende — geen circulair model aanwezig',
                    score: '⚠️⚠️⚠️',
                    positive: false,
                  },
                ].map((row, i) => (
                  <tr
                    key={i}
                    style={{
                      borderBottom: '1px solid rgba(255,255,255,0.05)',
                      background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.02)',
                    }}
                  >
                    <td
                      style={{
                        padding: '1rem 1.5rem',
                        color: '#f0f6ff',
                        fontWeight: 600,
                        fontSize: '0.9rem',
                      }}
                    >
                      {row.dim}
                    </td>
                    <td
                      style={{
                        padding: '1rem 1.5rem',
                        color: '#94a3b8',
                        fontSize: '0.85rem',
                        lineHeight: 1.5,
                      }}
                    >
                      {row.eval}
                    </td>
                    <td style={{ padding: '1rem 1.5rem', fontSize: '1rem' }}>{row.score}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Navigation */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <Link
            to="/duurzaamheid"
            style={{ color: '#60a5fa', textDecoration: 'none', fontWeight: 600 }}
          >
            ← Duurzaamheid
          </Link>
          <Link
            to="/bronnen"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              color: '#fff',
              padding: '0.75rem 1.75rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Volgende: Bronnen →
          </Link>
        </div>
      </div>
    </div>
  )
}
