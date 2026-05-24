"use client";

import { motion } from "framer-motion";

const pillars = [
  {
    num: "01",
    title: "Certifié RBQ & CMEQ",
    body: "Licence active, assurances à jour. Chaque travail respecte le Code de l\u2019électricité du Québec.",
  },
  {
    num: "02",
    title: "Disponible 24/7",
    body: "Les urgences électriques n\u2019ont pas d\u2019horaire. Notre équipe non plus.",
  },
  {
    num: "03",
    title: "Devis en 24h",
    body: "Pas de délais inutiles. Vous recevez une soumission claire et détaillée dans les 24 heures.",
  },
];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.2 as const };

export function WhyTafat() {
  return (
    <section id="why" className="bg-navy section-py">
      <div className="section-container">
        <motion.h2
          className="text-white text-center mb-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewport}
          transition={{ duration: 0.5, ease }}
        >
          Ce qui nous distingue.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.num}
              className="px-4 md:px-8 py-8 md:py-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.5, ease, delay: i * 0.1 }}
            >
              <span className="font-mono text-blue text-4xl font-medium block">
                {p.num}
              </span>
              <h3 className="text-white text-xl font-semibold mt-4 mb-3">
                {p.title}
              </h3>
              <p className="text-muted text-base leading-relaxed">{p.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

