import { createFileRoute, Link } from '@tanstack/react-router'
import { useEffect } from 'react'

export const Route = createFileRoute('/ondernemerschap')({
  component: OndernemerschapPage,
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

type SectionProps = {
  number: string
  title: string
  subtitle?: string
  children: React.ReactNode
  icon?: string
}

function Section({ number, title, subtitle, children, icon }: SectionProps) {
  return (
    <div className="fade-in-up" style={{ marginBottom: '4rem' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1.25rem',
          marginBottom: '1.5rem',
        }}
      >
        <div
          style={{
            background: 'rgba(59,130,246,0.2)',
            border: '1px solid rgba(59,130,246,0.3)',
            borderRadius: '12px',
            padding: '0.5rem 0.9rem',
            fontWeight: 800,
            fontSize: '1rem',
            color: '#60a5fa',
            flexShrink: 0,
            letterSpacing: '0.05em',
          }}
        >
          {number}
        </div>
        <div>
          <h2
            style={{
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#f0f6ff',
              marginBottom: subtitle ? '0.25rem' : 0,
            }}
          >
            {icon && <span style={{ marginRight: '0.5rem' }}>{icon}</span>}
            {title}
          </h2>
          {subtitle && (
            <p style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.95rem' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      <div className="glass-card" style={{ padding: '2rem' }}>
        {children}
      </div>
    </div>
  )
}

function BodyText({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ color: '#cbd5e1', lineHeight: 1.85, fontSize: '1.05rem', margin: 0 }}>
      {children}
    </p>
  )
}

function OndernemerschapPage() {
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
            Pagina 03
          </span>
          <h1
            style={{
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              marginTop: '0.5rem',
              marginBottom: '1.5rem',
            }}
          >
            <span className="gradient-text">Ondernemerschap</span>
          </h1>
          <p style={{ color: '#94a3b8', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            Strategie, groei en de commerciële kracht achter Starlink
          </p>
        </div>
      </div>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 1.5rem' }}>
        {/* Section 1 */}
        <Section
          number="01"
          title="Doel en commerciële positionering"
          subtitle="WAAROM zijn ZOVEEL SATELLIETEN NODIG?"
          icon="🎯"
        >
          <BodyText>
            Starlink richt zich op wereldwijde connectiviteit en bouwt zijn commerciële
            positionering op rond bereik, schaal en beschikbaarheid. Het netwerk is
            beschikbaar in meer dan 150 landen, gebieden en andere markten, en breidde
            in 2025 verder uit met 35 extra markten en meer dan 4,6 miljoen nieuwe
            actieve klanten.
          </BodyText>
          <div
            style={{
              marginTop: '1.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1rem',
            }}
          >
            {[
              { label: 'Landen', value: '150+', icon: '🌍' },
              { label: 'Nieuwe markten 2025', value: '35', icon: '📈' },
              { label: 'Nieuwe klanten 2025', value: '4,6M+', icon: '👥' },
            ].map((stat) => (
              <div
                key={stat.label}
                style={{
                  background: 'rgba(59,130,246,0.1)',
                  borderRadius: '12px',
                  padding: '1rem',
                  textAlign: 'center',
                  border: '1px solid rgba(59,130,246,0.2)',
                }}
              >
                <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: '#60a5fa',
                    marginBottom: '0.25rem',
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 2 */}
        <Section number="02" title="Hoe Starlink omzet maakt" icon="💰">
          <BodyText>
            Starlink combineert de verkoop van apparatuur met inkomsten uit maandelijkse
            abonnementen. Zakelijke vaste installaties zijn al beschikbaar vanaf
            ongeveer 65 dollar per maand, terwijl maritieme toepassingen vanaf 250
            dollar per maand starten. Starlink is a vital profit generator for SpaceX.
            Last year, the company generated about $8 billion in profit on $15 billion
            to $16 billion of revenue.
          </BodyText>
          <div
            style={{
              marginTop: '1.75rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '1rem',
            }}
          >
            {[
              {
                plan: 'Residentieel',
                price: '~$120/maand',
                icon: '🏠',
                color: 'rgba(59,130,246,0.15)',
              },
              {
                plan: 'Zakelijk',
                price: 'Vanaf $65/maand',
                icon: '🏢',
                color: 'rgba(6,182,212,0.15)',
              },
              {
                plan: 'Maritiem',
                price: 'Vanaf $250/maand',
                icon: '🚢',
                color: 'rgba(99,102,241,0.15)',
              },
              {
                plan: 'Luchtvaart',
                price: 'Op maat',
                icon: '✈️',
                color: 'rgba(139,92,246,0.15)',
              },
            ].map((item) => (
              <div
                key={item.plan}
                style={{
                  background: item.color,
                  border: '1px solid rgba(255,255,255,0.08)',
                  borderRadius: '12px',
                  padding: '1.25rem',
                }}
              >
                <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{item.icon}</div>
                <div style={{ fontWeight: 700, color: '#f0f6ff', marginBottom: '0.25rem' }}>
                  {item.plan}
                </div>
                <div style={{ color: '#60a5fa', fontWeight: 600, fontSize: '0.95rem' }}>
                  {item.price}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: '1.5rem',
              padding: '1.25rem',
              background: 'rgba(34,197,94,0.08)',
              border: '1px solid rgba(34,197,94,0.2)',
              borderRadius: '10px',
            }}
          >
            <p style={{ color: '#86efac', fontWeight: 700, margin: '0 0 0.25rem' }}>
              💵 Omzet SpaceX (2025)
            </p>
            <p style={{ color: '#cbd5e1', margin: 0, fontSize: '0.95rem' }}>
              ~$8 miljard winst op $15–16 miljard omzet — grotendeels gedreven door Starlink
            </p>
          </div>
        </Section>

        {/* Section 3 */}
        <Section
          number="03"
          title="Starlink als strategisch verlengstuk van SpaceX"
          icon="🚀"
        >
          <BodyText>
            Starlink opereert niet als een losstaand telecombedrijf naast SpaceX, maar
            als onderdeel van dezelfde organisatie. Het vormt een geïntegreerde
            groeimachine waarin (1) commerciële schaal, (2) consistente lanceercapaciteit
            en (3) next-gen innovatie elkaar versnellen binnen één ecosysteem.
          </BodyText>
          <div
            style={{
              marginTop: '1.75rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            {[
              {
                n: '1',
                label: 'Commerciële schaal',
                desc: 'Miljoenen abonnees wereldwijd genereren stabiele cashflow',
              },
              {
                n: '2',
                label: 'Consistente lanceercapaciteit',
                desc: 'Falcon 9 & Starship verlagen lanceerkosten drastisch',
              },
              {
                n: '3',
                label: 'Next-gen innovatie',
                desc: 'V2/V3 satellieten met hogere capaciteit en directe mobiele verbinding',
              },
            ].map((item) => (
              <div
                key={item.n}
                style={{
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'flex-start',
                  padding: '1rem',
                  background: 'rgba(59,130,246,0.08)',
                  borderRadius: '10px',
                }}
              >
                <div
                  style={{
                    background: '#3b82f6',
                    color: '#fff',
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 800,
                    fontSize: '0.85rem',
                    flexShrink: 0,
                  }}
                >
                  {item.n}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: '#f0f6ff', marginBottom: '0.2rem' }}>
                    {item.label}
                  </div>
                  <div style={{ color: '#94a3b8', fontSize: '0.9rem' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Section 4 */}
        <Section number="04" title="Groeistrategie en toekomstvisie" icon="🌐">
          <BodyText>
            Starlink groeit niet alleen door meer gebruikers aan te trekken, maar
            vooral door zijn infrastructuur in steeds meer markten en toepassingen te
            duwen. De strategie focust op: residentieel internet, mobiele toepassingen,
            scheepvaart, luchtvaart en rechtstreeks mobiel bereik via satelliet.
          </BodyText>
          <div
            style={{
              marginTop: '1.5rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.5rem',
            }}
          >
            {[
              'Residentieel internet',
              'Mobiele toepassingen',
              'Scheepvaart',
              'Luchtvaart',
              'Direct-to-Cell',
              'Militaire inzet',
              'Noodcommunicatie',
              'IoT connectiviteit',
            ].map((tag) => (
              <span
                key={tag}
                style={{
                  background: 'rgba(59,130,246,0.15)',
                  border: '1px solid rgba(59,130,246,0.25)',
                  color: '#93c5fd',
                  padding: '0.3rem 0.8rem',
                  borderRadius: '100px',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </Section>

        {/* Section 5 */}
        <Section number="05" title="Monopolie" icon="👑">
          <BodyText>
            Aangezien Starlink zorgt voor betrouwbare en rappe verbindingen, zijn
            bedrijven genoodzaakt om Starlink te gebruiken. Starlink groeit stilaan
            uit tot een systeem waar bedrijven, overheden en andere organisaties
            moeilijk nog naast kunnen kijken.
          </BodyText>
          <div
            style={{
              marginTop: '1.5rem',
              padding: '1.25rem',
              background: 'rgba(251,191,36,0.08)',
              border: '1px solid rgba(251,191,36,0.2)',
              borderRadius: '10px',
            }}
          >
            <p style={{ color: '#fcd34d', fontWeight: 600, margin: 0, fontSize: '0.95rem' }}>
              ⚠️ Met ~67% marktaandeel in de LEO-markt (2025) bezit Starlink een
              de-facto monopoliepositie op satellietinternetdiensten wereldwijd.
            </p>
          </div>
        </Section>

        {/* Section 6 */}
        <div className="fade-in-up" style={{ marginBottom: '4rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1.25rem',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                background: 'rgba(239,68,68,0.2)',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '12px',
                padding: '0.5rem 0.9rem',
                fontWeight: 800,
                fontSize: '1rem',
                color: '#f87171',
                flexShrink: 0,
              }}
            >
              06
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#f0f6ff' }}>
              ⚡ Risico's en uitdagingen
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* 6.1 */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#f87171',
                  marginBottom: '1rem',
                }}
              >
                6.1 — Regelgevende en juridische risico's
              </h3>
              <BodyText>
                Satellietinternet vereist internationale goedkeuringen. Het feit dat
                quasi ieder land zijn eigen regulering heeft over prijsmodellen en
                datacaps vermoeilijkt de regulatie aanzienlijk.
              </BodyText>
            </div>

            {/* 6.2 */}
            <div className="glass-card" style={{ padding: '2rem' }}>
              <h3
                style={{
                  fontSize: '1.15rem',
                  fontWeight: 700,
                  color: '#f87171',
                  marginBottom: '1rem',
                }}
              >
                6.2 — Toenemende concurrentie in de LEO-markt
              </h3>
              <BodyText>
                Amazon's Kuiper startten in 2025 met het lanceren van
                productie-satellieten. Project Kuiper (Amazon): 3.236 satellieten
                gepland. Oneweb (VK), Telesat (Canada) en andere spelers bereiden
                hun eigen constellaties voor.
              </BodyText>
              <div
                style={{
                  marginTop: '1.5rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '0.75rem',
                }}
              >
                {[
                  { name: 'Starlink (SpaceX)', sats: '10.000+', share: '~67%', leader: true },
                  { name: 'Kuiper (Amazon)', sats: '3.236 gepland', share: 'Nieuw', leader: false },
                  { name: 'OneWeb (VK)', sats: '~648', share: 'Niche', leader: false },
                  { name: 'Telesat (CA)', sats: '198 gepland', share: 'Niche', leader: false },
                ].map((comp) => (
                  <div
                    key={comp.name}
                    style={{
                      background: comp.leader
                        ? 'rgba(59,130,246,0.15)'
                        : 'rgba(100,116,139,0.1)',
                      border: comp.leader
                        ? '1px solid rgba(59,130,246,0.3)'
                        : '1px solid rgba(100,116,139,0.2)',
                      borderRadius: '10px',
                      padding: '1rem',
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: '0.85rem',
                        color: comp.leader ? '#60a5fa' : '#94a3b8',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {comp.name}
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>{comp.sats}</div>
                    <div
                      style={{
                        fontSize: '0.9rem',
                        fontWeight: 700,
                        color: comp.leader ? '#34d399' : '#94a3b8',
                        marginTop: '0.25rem',
                      }}
                    >
                      {comp.share}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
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
            to="/wat-is-starlink"
            style={{
              color: '#60a5fa',
              textDecoration: 'none',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            ← Wat is Starlink?
          </Link>
          <Link
            to="/duurzaamheid"
            style={{
              background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
              color: '#fff',
              padding: '0.75rem 1.75rem',
              borderRadius: '10px',
              textDecoration: 'none',
              fontWeight: 600,
            }}
          >
            Volgende: Duurzaamheid →
          </Link>
        </div>
      </div>
    </div>
  )
}
