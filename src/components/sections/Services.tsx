"use client";

import { motion, Variants } from "framer-motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

const serviceItems = [
  "Contrôles et automatisation industrielle",
  "Panneaux et tableaux de distribution",
  "Câblage commercial et institutionnel",
  "Urgences électriques 24/7",
  "Inspection et mise aux normes RBQ",
];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const listContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const viewport = { once: true, amount: 0.2 as const };
const transition = { duration: 0.5, ease };

export function Services() {
  return (
    <section id="services">
      {/* BLOCK A — white bg, text left, image placeholder right */}
      <div className="bg-white">
        <div className="section-container section-py">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            {/* LEFT */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              variants={fadeUp}
              transition={transition}
            >
              <SectionLabel>NOS SERVICES</SectionLabel>
              <h2 className="text-navy mt-2 mb-4">
                Du tableau de distribution au contrôle industriel.
              </h2>
              <p className="text-muted text-base leading-relaxed mb-8">
                Nous intervenons sur des projets complexes — installations
                industrielles, automatisation, mise aux normes — avec la
                précision que votre opération exige.
              </p>

              <motion.div
                className="flex flex-col"
                initial="hidden"
                whileInView="show"
                viewport={viewport}
                variants={listContainer}
              >
                {serviceItems.map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex gap-4 items-start py-3 border-b border-[#D4E4F5]"
                    variants={fadeUp}
                    transition={{ duration: 0.45, ease }}
                  >
                    <span className="font-mono text-blue text-sm shrink-0">
                      0{i + 1}
                    </span>
                    <span className="font-medium text-navy">{item}</span>
                  </motion.div>
                ))}
              </motion.div>

              <a
                href="#contact"
                className="text-blue text-sm font-semibold hover:underline mt-6 inline-block"
              >
                Voir tous nos services →
              </a>
            </motion.div>

            {/* RIGHT — photo placeholder */}
            <motion.div
              className="w-full min-h-[400px] bg-[#D4E4F5] flex items-center justify-center rounded-sm"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={viewport}
              transition={{ duration: 0.6, ease }}
            >
              <div className="text-center">
                <div className="w-16 h-px bg-[#1A6BBF] mx-auto mb-3" />
                <p className="label-mono text-[#1A6BBF]">Photo à venir</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* BLOCK B — offwhite bg, image left, text right — full bleed */}
      <div className="bg-offwhite">
        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* LEFT — photo placeholder */}
          <div className="w-full min-h-[500px] bg-[#D4E4F5] flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-px bg-[#1A6BBF] mx-auto mb-3" />
              <p className="label-mono text-[#1A6BBF]">Photo à venir</p>
            </div>
          </div>

          {/* RIGHT — text */}
          <motion.div
            className="section-py"
            style={{
              paddingLeft: "clamp(1.5rem, 5vw, 6rem)",
              paddingRight: "clamp(1.5rem, 5vw, 6rem)",
            }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={transition}
          >
            <h2 className="text-navy mb-4">Résidentiel haut de gamme.</h2>
            <p className="text-muted text-base leading-relaxed">
              Pour les projets résidentiels qui n&apos;acceptent pas le
              compromis — maisons neuves, rénovations majeures, systèmes
              domotiques avancés.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              {["15+ ans d\u2019expérience", "500+ projets complétés"].map(
                (stat) => (
                  <span
                    key={stat}
                    className="border border-[#D4E4F5] text-navy font-mono text-xs px-4 py-2 rounded-sm"
                  >
                    {stat}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

