import { Content } from "@/lib/content";

interface TickerProps {
  content: Content;
}

export function Ticker({ content }: TickerProps) {
  const pills = [...content.ticker, ...content.ticker];

  return (
    <div
      style={{
        background: "var(--bg-alt)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        padding: "1rem 0",
        overflow: "hidden",
      }}
    >
      <div className="animate-ticker" style={{ display: "flex", gap: "1rem", width: "max-content" }}>
        {pills.map((pill, i) => (
          <span
            key={i}
            style={{
              border: "1px solid var(--border)",
              color: "var(--text-muted)",
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "6px 14px",
              borderRadius: 20,
              whiteSpace: "nowrap",
              background: "var(--bg-card)",
            }}
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}
