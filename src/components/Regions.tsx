"use client";

import { motion } from "framer-motion";
import { Content } from "@/lib/content";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.15 as const };

interface RegionsProps {
  content: Content;
  showHeader?: boolean;
}

export function Regions({ content, showHeader = true }: RegionsProps) {
  const r = content.regions;

  return (
    <section
      id="regions"
      aria-label="Zones desservies - Montréal et environs"
      className="section-py"
      style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
    >
      <div className="container-site">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "3rem",
            alignItems: "center",
          }}
          className={showHeader ? "lg:grid-cols-2" : ""}
        >
          {/* LEFT */}
          {showHeader && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease }}
            >
              <span className="tag" style={{ display: "inline-block", marginBottom: "1rem" }}>
                {r.eyebrow}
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
                {r.headline}
              </h2>
              <p style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 17, color: "var(--text-muted)", lineHeight: 1.7, maxWidth: 440 }}>
                {r.sub}
              </p>
            </motion.div>
          )}

          {/* RIGHT — cities grid */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "1px",
              background: "var(--border)",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            {r.cities.map((city) => (
              <div
                key={city}
                style={{
                  background: "var(--bg-card)",
                  padding: "1.25rem 1.5rem",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "#4CAF50",
                    flexShrink: 0,
                  }}
                />
                <span
                  itemProp="areaServed"
                  style={{
                    fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                    fontWeight: 400,
                    fontSize: 20,
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    color: "var(--text)",
                  }}
                >
                  {city}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
