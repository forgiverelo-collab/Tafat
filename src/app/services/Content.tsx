'use client'
import Image from 'next/image'
import { useSiteContext } from '@/contexts/SiteContext'
import { PageHero } from '@/components/PageHero'
import { Services } from '@/components/Services'
import { WhyUs } from '@/components/WhyUs'

export default function ServicesContent() {
  const { content } = useSiteContext()
  return (
    <>
      <PageHero
        eyebrow="TAFAT CONTRÔLES ÉLECTRIQUES"
        title="NOS SERVICES"
        sub="Contrôles industriels · Panneaux · Automatisation · Urgences 24/7"
      />
      {/* Project showcase strip */}
      <div style={{
        background: 'var(--bg-alt)',
        borderBottom: '1px solid var(--border)',
        overflow: 'hidden',
        maxHeight: '420px',
        position: 'relative',
      }}>
        <Image
          src="/Panneau.jpg"
          alt="Panneau électrique industriel réalisé par Tafat"
          width={1920}
          height={1080}
          style={{
            width: '100%',
            height: '420px',
            objectFit: 'cover',
            objectPosition: 'center 40%',
            display: 'block',
            filter: 'brightness(0.75)',
          }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(8,11,18,0.85) 0%, rgba(8,11,18,0.2) 60%, transparent 100%)',
        }} />
        <div style={{
          position: 'absolute',
          bottom: '40px',
          left: '48px',
        }}>
          <p style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: '10px',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            marginBottom: '8px',
          }}>RÉALISATION TAFAT</p>
          <p style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: '32px',
            letterSpacing: '0.04em',
            color: 'white',
            margin: 0,
          }}>PANNEAU DE CONTRÔLE INDUSTRIEL</p>
          <p style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
            color: 'rgba(255,255,255,0.6)',
            marginTop: '8px',
          }}>Distribution 600V · Interverrouillages de sécurité · CSA/UL</p>
        </div>
      </div>
      <Services content={content} showHeader={false} />
      <WhyUs content={content} />
    </>
  )
}
