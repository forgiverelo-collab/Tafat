"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Content } from "@/lib/content";

interface NavbarProps {
  content: Content;
  lang: "FR" | "EN";
  onLangToggle: () => void;
  theme: "dark" | "light";
  onThemeToggle: () => void;
}

const NAV_HREFS = [
  { key: "services" as const, href: "/services" },
  { key: "regions" as const, href: "/regions" },
  { key: "about" as const, href: "/a-propos" },
  { key: "contact" as const, href: "/contact" },
];

const SunIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F5C842" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export function Navbar({ content, lang, onLangToggle, theme, onThemeToggle }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLabels: Record<string, string> = {
    services: content.nav.services,
    regions: content.nav.regions,
    about: content.nav.about,
    contact: content.nav.contact,
  };

  return (
    <>
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: 64,
          transition: "all 0.3s ease",
          background: scrolled
            ? (theme === "dark" ? "rgba(8,11,18,0.90)" : "rgba(242,244,248,0.92)")
            : "transparent",
          backdropFilter: scrolled ? "blur(16px)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(16px)" : "none",
          borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
        }}
      >
        <div className="container-site" style={{ height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: "100%" }}>

            {/* Logo */}
            <Link href="/" aria-label="Accueil Tafat" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", flexShrink: 0 }}>
              <Image src="/logo-tafat.png" alt="Tafat Contrôles Électriques" width={36} height={44} style={{ objectFit: "contain", filter: theme === "light" ? "brightness(0) saturate(100%) invert(35%) sepia(80%) saturate(500%) hue-rotate(185deg) brightness(90%)" : "none", transition: "filter 0.3s ease" }} priority />
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
                <span style={{ color: "var(--text)", fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif", fontWeight: 400, fontSize: 20, letterSpacing: "0.12em" }}>TAFAT</span>
                <span style={{ color: "var(--text-muted)", fontFamily: "'IBM Plex Mono', monospace", fontSize: 9, letterSpacing: "0.2em", textTransform: "uppercase" }}>CONTRÔLES ÉLECTRIQUES</span>
              </div>
            </Link>

            {/* Desktop links */}
            <div className="hidden lg:flex" style={{ alignItems: "center", gap: 32 }}>
              {NAV_HREFS.map(({ key, href }) => {
                const isActive = pathname === href;
                return (
                  <Link
                    key={key}
                    href={href}
                    style={{
                      color: isActive ? "var(--accent)" : "var(--text-muted)",
                      fontFamily: "'Inter', system-ui, sans-serif",
                      fontSize: 14,
                      fontWeight: isActive ? 600 : 500,
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.color = "var(--text)"; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.color = "var(--text-muted)"; }}
                  >
                    {navLabels[key]}
                  </Link>
                );
              })}
            </div>

            {/* Right controls */}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>

              {/* Language toggle — pill */}
              <div style={{
                display: "flex",
                border: "1px solid var(--border)",
                borderRadius: 999,
                padding: 2,
                flexShrink: 0,
              }}>
                {(["FR", "EN"] as const).map((l) => (
                  <span
                    key={l}
                    onClick={l !== lang ? onLangToggle : undefined}
                    style={{
                      fontFamily: "'IBM Plex Mono', monospace",
                      fontSize: 11,
                      fontWeight: 500,
                      padding: "4px 10px",
                      borderRadius: 999,
                      cursor: l !== lang ? "pointer" : "default",
                      transition: "all 0.2s",
                      background: l === lang ? "var(--accent)" : "transparent",
                      color: l === lang ? "#fff" : "var(--text-muted)",
                      userSelect: "none",
                    }}
                  >
                    {l}
                  </span>
                ))}
              </div>

              {/* Theme toggle — SVG */}
              <button
                onClick={onThemeToggle}
                aria-label="Toggle theme"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 999,
                  border: "1px solid var(--border)",
                  background: "var(--bg-card)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  color: "var(--text-muted)",
                  transition: "border-color 0.2s",
                  flexShrink: 0,
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = "var(--accent)")}
                onMouseLeave={e => (e.currentTarget.style.borderColor = "var(--border)")}
              >
                {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              </button>

              {/* CTA */}
              <Link href="/contact" className="btn-accent hidden lg:inline-flex">
                {content.nav.cta}
              </Link>

              {/* Mobile hamburger */}
              <button
                className="lg:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Ouvrir le menu"
                style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 5, padding: 8, background: "none", border: "none", cursor: "pointer" }}
              >
                <span style={{ display: "block", width: 20, height: 1.5, background: "var(--text)", transition: "all 0.2s", transform: menuOpen ? "rotate(45deg) translateY(6.5px)" : "none" }} />
                <span style={{ display: "block", width: 20, height: 1.5, background: "var(--text)", transition: "all 0.2s", opacity: menuOpen ? 0 : 1 }} />
                <span style={{ display: "block", width: 20, height: 1.5, background: "var(--text)", transition: "all 0.2s", transform: menuOpen ? "rotate(-45deg) translateY(-6.5px)" : "none" }} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 40,
          background: "var(--bg)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          transition: "opacity 0.3s",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
        className="lg:hidden"
      >
        <div className="container-site" style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {NAV_HREFS.map(({ key, href }) => (
            <Link
              key={key}
              href={href}
              style={{ color: "var(--text)", fontSize: "clamp(40px,8vw,80px)", fontFamily: "'Bebas Neue', 'Arial Narrow', sans-serif", fontWeight: 400, letterSpacing: "0.04em", textDecoration: "none" }}
              onClick={() => setMenuOpen(false)}
            >
              {navLabels[key]}
            </Link>
          ))}
          <Link href="/contact" className="btn-accent" style={{ justifyContent: "center" }} onClick={() => setMenuOpen(false)}>
            {content.nav.cta}
          </Link>
        </div>
      </div>
    </>
  );
}

