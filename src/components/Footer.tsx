"use client";
import Image from "next/image";
import { Content } from "@/lib/content";
import { useTheme } from "@/hooks/useTheme";

interface FooterProps {
  content: Content;
}

const serviceLinks = [
  "Contrôles industriels",
  "Panneaux électriques",
  "Automatisation",
  "Urgences 24/7",
  "Résidentiel",
];

const zoneLinks = ["Montréal", "Laval", "Rive-Nord", "Rive-Sud"];

export function Footer({ content }: FooterProps) {
  const { theme } = useTheme();
  const f = content.footer;

  return (
    <footer
      role="contentinfo"
      style={{
        background: "var(--bg-alt)",
        borderTop: "1px solid var(--border)",
        paddingTop: "4rem",
        paddingBottom: "2rem",
      }}
    >
      <div className="container-site">
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            paddingBottom: "3rem",
            borderBottom: "1px solid var(--border)",
            marginBottom: "2rem",
          }}
          className="md:grid-cols-4"
        >
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: "0.75rem" }}>
              <Image src="/logo-tafat.png" alt="Tafat Contrôles Électriques" width={32} height={40} style={{ objectFit: "contain", filter: theme === "light" ? "brightness(0) saturate(100%) invert(35%) sepia(80%) saturate(500%) hue-rotate(185deg) brightness(90%)" : "none", transition: "filter 0.3s ease" }} />
              <span style={{ color: "var(--text)", fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif", fontWeight: 400, fontSize: 22, letterSpacing: "0.1em" }}>TAFAT</span>
            </div>
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6, maxWidth: 220 }}>
              {f.tagline}
            </p>
            <div style={{ marginTop: "1rem", display: "flex", flexDirection: "column", gap: "0.4rem" }}>
              <a href="tel:+15145068387" style={{ color: "var(--text-muted)", fontSize: "0.8rem", textDecoration: "none" }}>+1 514 506-8387</a>
              <a href="mailto:tafatcontelec@gmail.com" style={{ color: "var(--text-muted)", fontSize: "0.8rem", textDecoration: "none" }}>tafatcontelec@gmail.com</a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: "1rem",
                fontWeight: 500,
              }}
            >
              {f.sections.services}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {serviceLinks.map((s) => (
                <a
                  key={s}
                  href="/services"
                  style={{ color: "var(--text-muted)", fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14, textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Zones */}
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: "1rem",
                fontWeight: 500,
              }}
            >
              {f.sections.zones}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {zoneLinks.map((z) => (
                <a
                  key={z}
                  href="/regions"
                  style={{ color: "var(--text-muted)", fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14, textDecoration: "none", transition: "color 0.15s" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--text)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  {z}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 10,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--text-muted)",
                marginBottom: "1rem",
                fontWeight: 500,
              }}
            >
              {f.sections.contact}
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a href="tel:+15145068387" style={{ color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>+1 514 506-8387</a>
              <a href="mailto:tafatcontelec@gmail.com" style={{ color: "var(--text-muted)", fontSize: "0.875rem", textDecoration: "none" }}>tafatcontelec@gmail.com</a>
              <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", lineHeight: 1.5, marginTop: "0.25rem" }}>
                680 Ch St Grégoire<br />Les Cèdres, QC J7T3A4
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{ color: "var(--text-muted)", fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14 }}>{f.rights}</p>
          <a
            href="https://elya-studio-nu.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
              color: "var(--text-muted)",
              textDecoration: "none",
              transition: "color 0.15s",
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
          >
            {f.credit}
          </a>
        </div>
      </div>
    </footer>
  );
}
