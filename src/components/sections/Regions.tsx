"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const regions = [
  "Montréal",
  "Laval",
  "Rive-Nord",
  "Longueuil",
  "Brossard",
  "Terrebonne",
  "Blainville",
  "Saint-Jérôme",
];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.2 as const };

export function Regions() {
  return (
    <section id="regions" className="bg-offwhite section-py">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease }}
        >
          <SectionLabel>ZONES DESSERVIES</SectionLabel>
          <h2 className="text-navy mt-2">Montréal et ses environs.</h2>
          <p className="text-muted max-w-xl mt-4 mb-8 text-base leading-relaxed">
            Nous intervenons sur l&apos;île de Montréal, Laval, la Rive-Nord et
            la Rive-Sud pour les projets industriels, commerciaux et
            résidentiels.
          </p>

          <div className="flex flex-wrap gap-3">
            {regions.map((region) => (
              <span
                key={region}
                className="border border-[#D4E4F5] text-navy font-mono text-xs px-4 py-2 rounded-sm"
              >
                {region}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

