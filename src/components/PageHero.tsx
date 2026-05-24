interface PageHeroProps {
  eyebrow: string
  title: string
  sub: string
}

export function PageHero({ eyebrow, title, sub }: PageHeroProps) {
  return (
    <div
      style={{
        background: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        className="container-site"
        style={{ padding: '80px 48px 56px' }}
      >
        <span
          style={{
            display: 'inline-block',
            fontFamily: "'IBM Plex Mono', 'Courier New', monospace",
            fontSize: 11,
            letterSpacing: '0.3em',
            color: 'var(--accent)',
            textTransform: 'uppercase',
            fontWeight: 500,
            marginBottom: '1rem',
          }}
        >
          {eyebrow}
        </span>
        <h1
          style={{
            fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
            fontWeight: 400,
            fontSize: 'clamp(64px, 9vw, 120px)',
            color: 'var(--text)',
            letterSpacing: '0.04em',
            lineHeight: 0.92,
            textTransform: 'uppercase',
            margin: 0,
          }}
        >
          {title}
        </h1>
        <p
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontSize: 18,
            color: 'var(--text-muted)',
            marginTop: 16,
            maxWidth: '42rem',
            lineHeight: 1.6,
            marginBottom: 0,
          }}
        >
          {sub}
        </p>
      </div>
    </div>
  )
}
