'use client'
import { useSiteContext } from '@/contexts/SiteContext'
import { PageHero } from '@/components/PageHero'
import { Contact } from '@/components/Contact'

const infoColumns = [
  {
    label: 'TÉLÉPHONE',
    value: '+1 514 506-8387',
    href: 'tel:+15145068387',
    sub: 'Disponible 24/7 pour urgences',
    size: 32,
  },
  {
    label: 'EMAIL',
    value: 'tafatcontelec@gmail.com',
    href: 'mailto:tafatcontelec@gmail.com',
    sub: 'Réponse dans les 24 heures',
    size: 24,
  },
  {
    label: 'ADRESSE',
    value: 'LES CÈDRES, QC',
    href: null,
    sub: '680 Ch St Grégoire, J7T3A4',
    size: 24,
  },
]

export default function ContactContent() {
  const { content } = useSiteContext()
  return (
    <>
      <PageHero
        eyebrow="DISPONIBLE 24/7"
        title="CONTACT"
        sub="Devis gratuit en 24 heures."
      />
      <Contact content={content} />

      {/* Info strip */}
      <section style={{ background: 'var(--bg)', borderTop: '1px solid var(--border)', padding: '64px 0' }}>
        <div className="container-site">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: 24,
            }}
            className="md:grid-cols-3"
          >
            {infoColumns.map(({ label, value, href, sub, size }) => (
              <div key={label}>
                <span
                  style={{
                    display: 'block',
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: 10,
                    letterSpacing: '0.3em',
                    color: 'var(--accent)',
                    textTransform: 'uppercase',
                    fontWeight: 500,
                    marginBottom: 8,
                  }}
                >
                  {label}
                </span>
                {href ? (
                  <a
                    href={href}
                    style={{
                      display: 'block',
                      fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                      fontWeight: 400,
                      fontSize: size,
                      letterSpacing: '0.04em',
                      color: 'var(--text)',
                      textDecoration: 'none',
                      lineHeight: 1.1,
                      marginBottom: 8,
                    }}
                  >
                    {value}
                  </a>
                ) : (
                  <p
                    style={{
                      fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                      fontWeight: 400,
                      fontSize: size,
                      letterSpacing: '0.04em',
                      color: 'var(--text)',
                      lineHeight: 1.1,
                      marginBottom: 8,
                    }}
                  >
                    {value}
                  </p>
                )}
                <span
                  style={{
                    fontFamily: "'Inter', system-ui, sans-serif",
                    fontSize: 14,
                    color: 'var(--text-muted)',
                  }}
                >
                  {sub}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
