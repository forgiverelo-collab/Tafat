"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Content } from "@/lib/content";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface HeroProps {
  content: Content;
}

export function Hero({ content }: HeroProps) {
  const h = content.hero;

  return (
    <section
      aria-label="Tafat Contrôles Électriques - Électricien industriel Montréal"
      style={{
        background: "var(--bg)",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        paddingTop: 64,
        paddingBottom: 64,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle accent glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "20%",
          right: "5%",
          width: "clamp(300px, 40vw, 600px)",
          height: "clamp(300px, 40vw, 600px)",
          background: "radial-gradient(ellipse 80% 60% at 70% 50%, var(--accent-glow) 0%, transparent 65%)",
          borderRadius: "50%",
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      <div className="container-site" style={{ paddingTop: 'clamp(2rem, 4vw, 3rem)', paddingBottom: 'clamp(2rem, 4vw, 3rem)' }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "center",
          }}
          className="lg:grid-cols-2"
        >
          {/* LEFT — content */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            {/* Eyebrow */}
            <span
              style={{
                display: "inline-block",
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: 11,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                color: "var(--accent)",
                fontWeight: 500,
                marginBottom: "1.25rem",
              }}
            >
              {h.eyebrow}
            </span>

            {/* Headline */}
            <h1
              style={{
                fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(72px, 10vw, 140px)",
                lineHeight: 0.92,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: "var(--text)",
                marginBottom: "1.5rem",
              }}
            >
              {(() => {
                const words = h.headline.split(" ");
                const last = words.pop();
                return (
                  <>
                    {words.join(" ")}{" "}
                    <span style={{ color: "var(--accent)" }}>{last}</span>
                  </>
                );
              })()}
            </h1>

            {/* Sub */}
            <p
              style={{
                fontFamily: "'Inter', system-ui, sans-serif",
                fontWeight: 400,
                fontSize: 17,
                color: "var(--text-muted)",
                lineHeight: 1.7,
                maxWidth: 440,
                marginBottom: "2.5rem",
              }}
            >
              {h.sub}
            </p>

            {/* CTAs */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
              <a
                href="#contact"
                className="btn-accent"
                style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: "0.02em" }}
              >
                {h.cta1}
              </a>
              <a
                href="tel:+15145068387"
                className="btn-ghost"
                style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 14, fontWeight: 600, letterSpacing: "0.02em" }}
              >
                {h.cta2}
              </a>
            </div>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.6 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                marginTop: "3.5rem",
              }}
            >
              <div
                style={{
                  width: 1,
                  height: 40,
                  background: "var(--border)",
                  position: "relative",
                  overflow: "hidden",
                  borderRadius: 1,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    width: "100%",
                    height: "40%",
                    background: "var(--accent)",
                    borderRadius: 1,
                    animation: "scrollDot 1.6s ease-in-out infinite",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "'IBM Plex Mono', monospace",
                  fontSize: 10,
                  letterSpacing: "0.2em",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                {h.scrollLabel}
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT — photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease, delay: 0.15 }}
            style={{ position: "relative" }}
          >
            <div style={{ position: 'relative', borderRadius: '16px', overflow: 'hidden' }}>
              <Image
                src="/Panneau.jpg"
                alt="Panneau de contrôle électrique industriel — Tafat Contrôles Électriques"
                width={720}
                height={540}
                style={{
                  width: '100%',
                  height: 'auto',
                  objectFit: 'cover',
                  display: 'block',
                  borderRadius: '16px',
                }}
                priority
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '50%',
                background: 'linear-gradient(to top, rgba(8,11,18,0.85) 0%, transparent 100%)',
                borderRadius: '0 0 16px 16px',
                pointerEvents: 'none',
              }} />
              <div style={{
                position: 'absolute',
                bottom: '16px',
                left: '16px',
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: '10px',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.7)',
                background: 'rgba(0,0,0,0.5)',
                padding: '6px 12px',
                borderRadius: '999px',
              }}>
                Réalisation Tafat — Panneau de contrôle industriel
              </div>
            </div>

            {/* Stats strip */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1px",
                background: "var(--border)",
                borderRadius: 6,
                overflow: "hidden",
                marginTop: "1px",
              }}
            >
              {[
                { val: "15+", label: content.services.stat1.replace("15+ ", "") },
                { val: "500+", label: content.services.stat2.replace("500+ ", "") },
              ].map(({ val, label }) => (
                <div
                  key={label}
                  style={{
                    background: "var(--bg-card)",
                    padding: "1rem",
                    textAlign: "center",
                  }}
                >
                  <span style={{ display: "block", color: "var(--accent)", fontFamily: "'Bebas Neue', sans-serif", fontWeight: 400, fontSize: "2rem", letterSpacing: "0.04em" }}>{val}</span>
                  <span style={{ color: "var(--text-muted)", fontSize: "0.75rem" }}>{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
