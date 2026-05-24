"use client";

import { motion } from "framer-motion";

const badges = [
  "RBQ Certifié",
  "Maître Électricien",
  "CMEQ",
  "Assuré & Cautionné",
  "Urgences 24/7",
];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.2 as const };

export function Certifications() {
  return (
    <section className="bg-white border-y border-[#D4E4F5] py-8">
      <div className="section-container">
        <motion.div
          className="flex flex-wrap justify-center items-center gap-6"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease }}
        >
          {badges.map((badge) => (
            <span
              key={badge}
              className="border border-[#D4E4F5] text-navy font-mono text-xs px-5 py-2.5 rounded-sm"
            >
              {badge}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

