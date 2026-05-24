'use client'
import Link from 'next/link'
import { useSiteContext } from '@/contexts/SiteContext'
import { PageHero } from '@/components/PageHero'
import { Regions } from '@/components/Regions'

export default function RegionsContent() {
  const { content } = useSiteContext()
  return (
    <>
      <PageHero
        eyebrow="MONTRÉAL · LAVAL · RIVE-NORD · RIVE-SUD"
        title="ZONES DESSERVIES"
        sub="Montréal et ses environs."
      />
      <Regions content={content} showHeader={false} />
      <div style={{ background: 'var(--bg)', paddingBottom: 80 }}>
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border)',
            borderRadius: 16,
            padding: 32,
            margin: '48px auto 0',
            maxWidth: 700,
            textAlign: 'center',
          }}
        >
          <p
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              letterSpacing: '0.3em',
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              fontWeight: 500,
              marginBottom: 16,
            }}
          >
            DÉPLACEMENT INCLUS DANS UN RAYON DE 80KM
          </p>
          <p
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              fontSize: 16,
              color: 'var(--text)',
              lineHeight: 1.7,
              marginBottom: 24,
            }}
          >
            Nous nous déplaçons sur l&apos;ensemble de la grande région de Montréal pour les projets industriels et commerciaux.
          </p>
          <Link href="/contact" className="btn-accent">
            Vérifier ma zone →
          </Link>
        </div>
      </div>
    </>
  )
}
