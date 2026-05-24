"use client";

import Link from "next/link";
import { useSiteContext } from "@/contexts/SiteContext";
import { Hero } from "@/components/Hero";
import { Ticker } from "@/components/Ticker";

export default function Home() {
  const { content } = useSiteContext();

  return (
    <>
      <Hero content={content} />
      <div
        style={{
          background: "var(--bg)",
          borderBottom: "1px solid var(--border)",
          display: "flex",
          justifyContent: "center",
          padding: "32px 24px",
        }}
      >
        <Link href="/services" className="btn-accent">
          Découvrir nos services →
        </Link>
      </div>
      <Ticker content={content} />
    </>
  );
}

