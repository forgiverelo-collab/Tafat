"use client";

import { motion } from "framer-motion";
import { Content } from "@/lib/content";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.15 as const };

interface WhyUsProps {
  content: Content;
  showHeader?: boolean;
}

export function WhyUs({ content, showHeader = true }: WhyUsProps) {
  const w = content.why;

  return (
    <section
      id="why"
      aria-label="Pourquoi choisir Tafat"
      className="section-py"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
    >
      <div className="container-site">
        {/* Header */}
        {showHeader && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease }}
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <span className="tag" style={{ display: "inline-block", marginBottom: "1rem" }}>
              {w.eyebrow}
            </span>
            <h2
              style={{
                fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                fontWeight: 400,
                fontSize: "clamp(48px, 6vw, 80px)",
                color: "var(--text)",
                lineHeight: 0.95,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {w.headline}
            </h2>
          </motion.div>
        )}

        {/* 3-col pillars */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(1, 1fr)",
            gap: "1px",
            background: "var(--border)",
            borderRadius: 8,
            overflow: "hidden",
            marginBottom: "3rem",
          }}
          className="md:grid-cols-3"
        >
          {w.items.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
              style={{
                background: "var(--bg-card)",
                padding: "2rem",
              }}
            >
              <span
                style={{
                  display: "block",
                  fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                  fontWeight: 400,
                  fontSize: "3.5rem",
                  letterSpacing: "0.04em",
                  color: "var(--accent)",
                  lineHeight: 1,
                  marginBottom: "0.75rem",
                  opacity: 0.7,
                }}
              >
                {item.num}
              </span>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                  fontWeight: 400,
                  fontSize: 26,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  color: "var(--text)",
                  marginBottom: "0.75rem",
                }}
              >
                {item.title}
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Badges row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewport}
          transition={{ duration: 0.6, ease, delay: 0.2 }}
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          {w.badges.map((badge) => (
            <span
              key={badge}
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                background: "var(--bg-card)",
                border: "1px solid var(--border)",
                color: "var(--text-muted)",
                padding: "8px 16px",
                borderRadius: 20,
              }}
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
