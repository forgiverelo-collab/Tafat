"use client";

import { motion } from "framer-motion";
import { Content } from "@/lib/content";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.15 as const };

interface ServicesProps {
  content: Content;
  showHeader?: boolean;
}

export function Services({ content, showHeader = true }: ServicesProps) {
  const s = content.services;

  return (
    <section id="services" aria-label="Nos services électriques" style={{ background: "var(--bg)" }}>
      {/* Block A — service list */}
      <div className="section-py" style={{ borderBottom: "1px solid var(--border)" }}>
        <div className="container-site">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "3rem",
              alignItems: "start",
            }}
            className={showHeader ? "lg:grid-cols-2" : ""}
          >
            {/* LEFT — heading (hidden when showHeader=false) */}
            {showHeader && (
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, ease }}
              >
                <span className="tag" style={{ display: "inline-block", marginBottom: "1rem" }}>
                  {s.eyebrow}
                </span>
                <h2
                  style={{
                    fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                    fontWeight: 400,
                    fontSize: "clamp(48px, 6vw, 80px)",
                    color: "var(--text)",
                    marginBottom: "1rem",
                    lineHeight: 0.95,
                    letterSpacing: "0.04em",
                    textTransform: "uppercase",
                  }}
                >
                  {s.headline}
                </h2>
                <p style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 17, color: "var(--text-muted)", lineHeight: 1.7, maxWidth: 520 }}>
                  {s.sub}
                </p>
                <a
                  href="#contact"
                  style={{
                    display: "inline-block",
                    marginTop: "1.5rem",
                    color: "var(--accent)",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.textDecoration = "underline")}
                  onMouseLeave={e => (e.currentTarget.style.textDecoration = "none")}
                >
                  {s.cta}
                </a>
              </motion.div>
            )}

            {/* RIGHT — service list */}
            <div>
              {s.items.map((item, i) => (
                <motion.div
                  key={item.num}
                  itemScope
                  itemType="https://schema.org/Service"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={viewport}
                  transition={{ duration: 0.5, ease, delay: i * 0.07 }}
                  style={{
                    display: "flex",
                    gap: "1.25rem",
                    padding: "1.25rem 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: "0.7rem",
                      color: "var(--accent)",
                      flexShrink: 0,
                      paddingTop: 4,
                      letterSpacing: "0.15em",
                      fontWeight: 500,
                    }}
                  >
                    {item.num}
                  </span>
                  <div>
                    <meta itemProp="name" content={item.title} />
                    <h3
                      style={{
                        fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                        fontWeight: 400,
                        fontSize: 28,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                        color: "var(--text)",
                        lineHeight: 1,
                        marginBottom: "0.4rem",
                        margin: 0,
                      }}
                    >
                      {item.title}
                    </h3>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.875rem", lineHeight: 1.6 }}>
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Block B — residential */}
      <div style={{ background: "var(--bg-alt)" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
          }}
          className="lg:grid-cols-2"
        >
          {/* LEFT — photo placeholder */}
          <div
            style={{
              minHeight: 400,
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span className="tag">Photo à venir</span>
          </div>

          {/* RIGHT — text */}
          <motion.div
            className="section-py"
            style={{
              paddingLeft: "clamp(1.5rem, 5vw, 5rem)",
              paddingRight: "clamp(1.5rem, 5vw, 5rem)",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease }}
          >
            <h2
              style={{
                fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(48px, 6vw, 80px)",
                color: "var(--text)",
                marginBottom: "1rem",
                lineHeight: 0.95,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {s.residentialHeadline}
            </h2>
            <p style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 17, color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "1.5rem" }}>
              {s.residentialSub}
            </p>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              {[s.stat1, s.stat2].map((stat) => (
                <span
                  key={stat}
                  style={{
                    fontFamily: "'IBM Plex Mono', monospace",
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    border: "1px solid var(--border)",
                    color: "var(--text-muted)",
                    padding: "6px 14px",
                    borderRadius: 4,
                  }}
                >
                  {stat}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
