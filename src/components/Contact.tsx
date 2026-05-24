"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Content } from "@/lib/content";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.1 as const };

interface ContactProps {
  content: Content;
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
  color: "var(--text)",
  borderRadius: 4,
  padding: "0.75rem 1rem",
  fontSize: "0.875rem",
  outline: "none",
  fontFamily: "'Inter', system-ui, sans-serif",
  transition: "border-color 0.15s",
};

export function Contact({ content }: ContactProps) {
  const c = content.contact;
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState("");
  const [description, setDescription] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!name || !email || !phone) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-label="Contact et demande de devis"
      className="section-py"
      style={{ background: "var(--bg-alt)", borderTop: "1px solid var(--border)" }}
    >
      <div className="container-site">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "4rem",
            alignItems: "start",
          }}
          className="lg:grid-cols-2"
        >
          {/* LEFT — static info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease }}
          >
            <span className="tag" style={{ display: "inline-block", marginBottom: "1rem" }}>
              {c.eyebrow}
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
              {c.headline}
            </h2>
            <p style={{ fontFamily: "'Inter', system-ui, sans-serif", fontSize: 17, color: "var(--text-muted)", lineHeight: 1.7, marginBottom: "2rem" }}>
              {c.sub}
            </p>
            <p
              style={{
                fontFamily: "'IBM Plex Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--accent)",
                marginBottom: "2rem",
              }}
            >
              {c.trust}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div>
                <p style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "0.3rem" }}>
                  {c.callLabel}
                </p>
                <a
                  href="tel:+15145068387"
                  itemProp="telephone"
                  style={{
                    display: "block",
                    color: "var(--accent)",
                    fontSize: 48,
                    fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                    fontWeight: 400,
                    letterSpacing: "0.04em",
                    textDecoration: "none",
                    lineHeight: 1,
                    transition: "opacity 0.15s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "0.8")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
                >
                  +1 514 506-8387
                </a>
              </div>
              <div>
                <a
                  href="mailto:tafatcontelec@gmail.com"
                  itemProp="email"
                  style={{
                    color: "var(--text-muted)",
                    fontSize: "0.875rem",
                    textDecoration: "none",
                    transition: "color 0.15s",
                  }}
                  onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "var(--text-muted)")}
                >
                  tafatcontelec@gmail.com
                </a>
              </div>
              <address
                itemScope
                itemType="https://schema.org/PostalAddress"
                style={{ fontStyle: "normal", color: "var(--text-muted)", fontSize: "0.875rem" }}
              >
                <span itemProp="streetAddress">680 Ch St Grégoire</span>,{" "}
                <span itemProp="addressLocality">Les Cèdres</span>,{" "}
                <span itemProp="addressRegion">QC</span>{" "}
                <span itemProp="postalCode">J7T3A4</span>
              </address>
            </div>
          </motion.div>

          {/* RIGHT — multi-step form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.6, ease, delay: 0.1 }}
          >
            <div className="card" style={{ padding: "2rem" }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "2rem 0" }}>
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: "50%",
                      background: "rgba(30,111,191,0.15)",
                      border: "1px solid var(--accent)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.5rem",
                      margin: "0 auto 1.5rem",
                    }}
                  >
                    ✓
                  </div>
                  <h3
                    style={{
                      fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif",
                      fontWeight: 400,
                      fontSize: 36,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      color: "var(--text)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {c.confirmation.title}
                  </h3>
                  <p style={{ color: "var(--text-muted)" }}>{c.confirmation.sub}</p>
                </div>
              ) : (
                <>
                  {/* Progress */}
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "2rem" }}>
                    {[1, 2, 3].map((s) => (
                      <div key={s} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <div
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            border: `1px solid ${s <= step ? "var(--accent)" : "var(--border)"}`,
                            background: s < step ? "var(--accent)" : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.7rem",
                            color: s < step ? "#fff" : s === step ? "var(--accent)" : "var(--text-muted)",
                            fontFamily: "'IBM Plex Mono', monospace",
                            flexShrink: 0,
                          }}
                        >
                          {s < step ? "✓" : s}
                        </div>
                        {s < 3 && (
                          <div
                            style={{
                              width: 32,
                              height: 1,
                              background: s < step ? "var(--accent)" : "var(--border)",
                            }}
                          />
                        )}
                      </div>
                    ))}
                    <span
                      style={{
                        marginLeft: "auto",
                        fontFamily: "'IBM Plex Mono', monospace",
                        fontSize: "0.65rem",
                        letterSpacing: "0.1em",
                        color: "var(--text-muted)",
                      }}
                    >
                      {c.steps[step - 1]}
                    </span>
                  </div>

                  {/* Step 1 — project type */}
                  {step === 1 && (
                    <div>
                      <p style={{ color: "var(--text)", fontWeight: 600, marginBottom: "1rem" }}>
                        {c.steps[0]}
                      </p>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "1fr 1fr",
                          gap: "0.75rem",
                          marginBottom: "1.5rem",
                        }}
                      >
                        {c.projectTypes.map((type) => (
                          <button
                            key={type}
                            onClick={() => setProjectType(type)}
                            style={{
                              background: projectType === type ? "rgba(30,111,191,0.15)" : "var(--bg)",
                              border: `1px solid ${projectType === type ? "var(--accent)" : "var(--border)"}`,
                              color: projectType === type ? "var(--accent)" : "var(--text-muted)",
                              borderRadius: 4,
                              padding: "0.75rem",
                              fontSize: "0.875rem",
                              fontWeight: 500,
                              cursor: "pointer",
                              textAlign: "left",
                              fontFamily: "'Inter', system-ui, sans-serif",
                              transition: "all 0.15s",
                            }}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                      <button
                        className="btn-accent"
                        style={{ width: "100%", justifyContent: "center", opacity: projectType ? 1 : 0.5 }}
                        disabled={!projectType}
                        onClick={() => setStep(2)}
                      >
                        {c.next}
                      </button>
                    </div>
                  )}

                  {/* Step 2 — details */}
                  {step === 2 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                      <p style={{ color: "var(--text)", fontWeight: 600 }}>{c.steps[1]}</p>
                      <div>
                        <label style={{ display: "block", color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "0.4rem" }}>
                          {c.fields.description}
                        </label>
                        <textarea
                          rows={5}
                          value={description}
                          onChange={e => setDescription(e.target.value)}
                          placeholder={c.fields.descPlaceholder}
                          style={{ ...inputStyle, resize: "vertical" }}
                        />
                      </div>
                      <div style={{ display: "flex", gap: "0.75rem" }}>
                        <button className="btn-ghost" onClick={() => setStep(1)}>{c.prev}</button>
                        <button
                          className="btn-accent"
                          style={{ flex: 1, justifyContent: "center" }}
                          onClick={() => setStep(3)}
                        >
                          {c.next}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 3 — contact info */}
                  {step === 3 && (
                    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                      <p style={{ color: "var(--text)", fontWeight: 600 }}>{c.steps[2]}</p>
                      {[
                        { label: c.fields.name, value: name, set: setName, type: "text", required: true },
                        { label: c.fields.email, value: email, set: setEmail, type: "email", required: true },
                        { label: c.fields.phone, value: phone, set: setPhone, type: "tel", required: true },
                        { label: c.fields.company, value: company, set: setCompany, type: "text", required: false },
                      ].map(({ label, value, set, type, required }) => (
                        <div key={label}>
                          <label style={{ display: "block", color: "var(--text-muted)", fontSize: "0.8rem", marginBottom: "0.4rem" }}>
                            {label}
                          </label>
                          <input
                            type={type}
                            value={value}
                            onChange={e => set(e.target.value)}
                            required={required}
                            style={inputStyle}
                          />
                        </div>
                      ))}
                      <div style={{ display: "flex", gap: "0.75rem" }}>
                        <button className="btn-ghost" onClick={() => setStep(2)}>{c.prev}</button>
                        <button
                          className="btn-accent"
                          style={{ flex: 1, justifyContent: "center", opacity: name && email && phone ? 1 : 0.5 }}
                          disabled={!name || !email || !phone}
                          onClick={handleSubmit}
                        >
                          {c.submit}
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
