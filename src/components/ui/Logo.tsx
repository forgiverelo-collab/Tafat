interface LogoProps {
  variant?: "default" | "white";
  className?: string;
}

export function Logo({ variant = "default", className = "" }: LogoProps) {
  const isDark = variant === "white";
  const iconColor = isDark ? "#ffffff" : "#1a5fb4";
  const titleColor = isDark ? "#ffffff" : "#1a1a1a";
  const subtitleColor = isDark ? "rgba(255,255,255,0.55)" : "#666666";

  return (
    <div
      className={`inline-flex items-center gap-3 ${className}`}
      aria-label="Tafat Contrôles Électriques Inc."
    >
      {/* Icon mark — ellipse + double lightning bolt */}
      <svg width="36" height="40" viewBox="0 0 42 42" fill="none" aria-hidden="true">
        <ellipse cx="21" cy="21" rx="18" ry="20" fill="none" stroke={iconColor} strokeWidth="1.8" />
        <path d="M17 10 L17 18 L14 18 L19 26 L19 18 L22 18 Z" fill={iconColor} />
        <path d="M23 16 L23 24 L20 24 L25 32 L25 24 L28 24 Z" fill={iconColor} />
        <circle cx="17" cy="8" r="1.2" fill={iconColor} opacity="0.5" />
        <circle cx="20" cy="6" r="1.2" fill={iconColor} opacity="0.5" />
        <circle cx="25" cy="14" r="1.2" fill={iconColor} opacity="0.5" />
        <circle cx="28" cy="12" r="1.2" fill={iconColor} opacity="0.5" />
      </svg>

      {/* Wordmark */}
      <div>
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: 800,
            fontSize: "20px",
            letterSpacing: "0.05em",
            color: titleColor,
            lineHeight: 1,
          }}
        >
          TAFAT
        </div>
        <div
          style={{
            fontFamily: "'Inter', system-ui, sans-serif",
            fontWeight: 300,
            fontSize: "8.5px",
            letterSpacing: "0.16em",
            color: subtitleColor,
            marginTop: "3px",
          }}
        >
          CONTRÔLES ÉLECTRIQUES INC.
        </div>
      </div>
    </div>
  );
}

