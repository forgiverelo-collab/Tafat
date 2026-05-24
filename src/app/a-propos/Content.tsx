'use client'
import { useSiteContext } from '@/contexts/SiteContext'
import { PageHero } from '@/components/PageHero'
import { WhyUs } from '@/components/WhyUs'

const credentials = [
  { label: 'Licence RBQ', value: '5797-4271-01' },
  { label: 'Membre CMEQ', value: 'Corporation des maîtres électriciens du Québec' },
  { label: 'Assuré & Cautionné', value: 'Responsabilité civile complète' },
  { label: 'Disponible 24/7', value: 'Urgences électriques' },
]

export default function AProposContent() {
  const { content } = useSiteContext()
  return (
    <>
      <PageHero
        eyebrow="CERTIFIÉ RBQ · CMEQ"
        title="À PROPOS"
        sub="Certifié. Disponible. Fiable."
      />
      <WhyUs content={content} showHeader={false} />

      {/* Credentials strip */}
      <section style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)', padding: '64px 0' }}>
        <div className="container-site">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: '3rem',
              alignItems: 'start',
            }}
            className="lg:grid-cols-2"
          >
            {/* Left — credentials */}
            <div>
              <span
                style={{
                  display: 'inline-block',
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 10,
                  letterSpacing: '0.3em',
                  color: 'var(--accent)',
                  textTransform: 'uppercase',
                  fontWeight: 500,
                  marginBottom: '1rem',
                }}
              >
                CERTIFICATIONS
              </span>
              <h2
                style={{
                  fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                  fontWeight: 400,
                  fontSize: 48,
                  letterSpacing: '0.04em',
                  lineHeight: 0.95,
                  textTransform: 'uppercase',
                  color: 'var(--text)',
                  marginBottom: '2rem',
                }}
              >
                LICENCES & ACCRÉDITATIONS
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {credentials.map(({ label, value }) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      padding: '16px 0',
                      borderBottom: '1px solid var(--border)',
                      gap: '1rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontSize: 16,
                        fontWeight: 600,
                        color: 'var(--text)',
                        flexShrink: 0,
                      }}
                    >
                      {label}
                    </span>
                    <span
                      style={{
                        fontFamily: "'Inter', system-ui, sans-serif",
                        fontSize: 16,
                        color: 'var(--text-muted)',
                        textAlign: 'right',
                      }}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — stat cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
              {[
                { num: '15+', label: "ans d'expérience" },
                { num: '500+', label: 'projets complétés' },
              ].map(({ num, label }) => (
                <div
                  key={label}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border)',
                    borderRadius: 16,
                    padding: 32,
                    textAlign: 'center',
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                      fontWeight: 400,
                      fontSize: 72,
                      letterSpacing: '0.04em',
                      lineHeight: 1,
                      color: 'var(--accent)',
                      marginBottom: 8,
                    }}
                  >
                    {num}
                  </span>
                  <span
                    style={{
                      fontFamily: "'Inter', system-ui, sans-serif",
                      fontSize: 14,
                      color: 'var(--text-muted)',
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
