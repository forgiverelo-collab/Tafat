"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Hero() {
  return (
    <section className="relative bg-white min-h-screen overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-[55%_45%] min-h-screen">
        {/* LEFT — content */}
        <div className="flex flex-col justify-center section-container pt-28 pb-24 md:pb-32 md:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <SectionLabel>CONTRÔLES ÉLECTRIQUES · MONTRÉAL</SectionLabel>
          </motion.div>

          <motion.h1
            className="text-navy mt-2 mb-6"
            style={{ fontSize: "clamp(44px, 6vw, 72px)" }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
          >
            L&apos;électricité industrielle.{" "}
            <span className="text-blue">Maîtrisée.</span>
          </motion.h1>

          <motion.p
            className="text-muted text-base leading-relaxed max-w-lg mb-8"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease, delay: 0.18 }}
          >
            Tafat livre des installations fiables pour l&apos;industrie et le
            commerce — certifié RBQ, disponible 24/7.
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease, delay: 0.26 }}
          >
            <Button variant="primary" href="#contact">
              Demander un devis →
            </Button>
            <Button variant="ghost" href="tel:+15145068387">
              +1 514 506-8387
            </Button>
          </motion.div>
        </div>

        {/* RIGHT — photo placeholder */}
        <div className="hidden md:flex w-full h-full min-h-[400px] bg-[#D4E4F5] items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-px bg-[#1A6BBF] mx-auto mb-3" />
            <p className="label-mono text-[#1A6BBF]">Photo à venir</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator — bottom left */}
      <div className="absolute bottom-8 left-8 hidden md:flex flex-col items-center gap-2">
        <div className="w-px h-10 bg-blue relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full bg-navy"
            style={{
              height: "50%",
              animation: "scrollDot 1.6s ease-in-out infinite",
            }}
          />
        </div>
        <span
          className="label-mono"
          style={{
            writingMode: "vertical-rl",
            transform: "rotate(180deg)",
            fontSize: "9px",
          }}
        >
          DÉFILER
        </span>
      </div>
    </section>
  );
}

