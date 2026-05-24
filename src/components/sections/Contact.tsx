"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

type ProjectType = "Industriel" | "Commercial" | "Résidentiel" | "Urgence 24h";

const servicesByType: Record<ProjectType, string[]> = {
  Industriel: [
    "Contrôles & automatisation",
    "Panneaux de distribution",
    "Câblage industriel",
    "Mise aux normes",
  ],
  Commercial: [
    "Installation électrique",
    "Rénovation électrique",
    "Mise aux normes",
    "Éclairage commercial",
  ],
  Résidentiel: ["Maison neuve", "Rénovation", "Panneau électrique", "Domotique"],
  "Urgence 24h": [
    "Panne totale",
    "Court-circuit",
    "Remplacement urgent",
    "Autre urgence",
  ],
};

const superficieOptions = [
  "Moins de 1 000 pi²",
  "1 000–5 000 pi²",
  "5 000–20 000 pi²",
  "Plus de 20 000 pi²",
  "Je ne sais pas",
];

const delaiOptions = [
  "Urgent (24–48h)",
  "Cette semaine",
  "Ce mois-ci",
  "Pas pressé",
];

const projectTypes: ProjectType[] = [
  "Industriel",
  "Commercial",
  "Résidentiel",
  "Urgence 24h",
];

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1];
const viewport = { once: true, amount: 0.2 as const };

const inputClass =
  "bg-white/10 border border-white/20 text-white placeholder:text-white/40 rounded-sm px-4 py-3 w-full outline-none focus:border-blue/60 transition-colors";

const cardBase =
  "bg-white/10 border rounded-sm px-4 py-3 cursor-pointer transition-all duration-150 text-left w-full";
const cardSelected = "border-blue bg-blue/20 text-white";
const cardUnselected = "border-white/20 text-white/70 hover:border-white/40";

function ProgressBar({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {[1, 2, 3, 4].map((s) => (
        <div
          key={s}
          className={`w-2 h-2 rounded-full border transition-all duration-200 ${
            s === step
              ? "bg-blue border-blue"
              : s < step
              ? "bg-blue/50 border-blue/50"
              : "bg-transparent border-white/30"
          }`}
        />
      ))}
      <span className="label-mono ml-2 text-white/40">ÉTAPE {step} / 4</span>
    </div>
  );
}

export function Contact() {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<ProjectType | "">("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [superficie, setSuperficie] = useState("");
  const [delai, setDelai] = useState("");
  const [description, setDescription] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [ville, setVille] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((s) => s !== service)
        : [...prev, service]
    );
  };

  const handleNext = () => {
    if (step === 1 && !projectType) return;
    if (step === 2 && selectedServices.length === 0) return;
    // Reset services if project type changes on back navigation
    setStep((s) => s + 1);
  };

  const handleBack = () => setStep((s) => s - 1);

  async function handleSubmit() {
    if (!fullName || !phone || !email) return;
    setStatus("sending");

    const [firstName, ...rest] = fullName.trim().split(" ");
    const lastName = rest.join(" ") || "—";

    const messageParts = [
      description ? `Description: ${description}` : null,
      superficie ? `Superficie: ${superficie}` : null,
      delai ? `Délai: ${delai}` : null,
      ville ? `Ville: ${ville}` : null,
    ].filter(Boolean);

    const data = {
      firstName,
      lastName,
      phone,
      email,
      service: `${projectType} — ${selectedServices.join(", ")}`,
      message: messageParts.join(" | "),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-navy section-py">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* LEFT — static info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease }}
          >
            <h2 className="text-white">Un projet en tête ?</h2>
            <p className="text-muted mt-4 mb-6 text-base leading-relaxed">
              Décrivez-nous votre besoin. Nous revenons vers vous dans les 24
              heures avec une soumission détaillée.
            </p>
            <p className="label-mono">
              RBQ certifié · CMEQ · Assuré · Disponible 24/7
            </p>

            <div className="hidden md:block mt-10">
              <p className="text-muted text-sm">Ou appelez directement</p>
              <a
                href="tel:+15145068387"
                className="text-white text-2xl font-bold block mt-1 hover:text-blue transition-colors"
              >
                +1 514 506-8387
              </a>
              <p className="text-muted text-sm mt-2">
                680 Ch St Grégoire, Les Cèdres, QC J7T3A4
              </p>
            </div>
          </motion.div>

          {/* RIGHT — multi-step form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewport}
            transition={{ duration: 0.5, ease, delay: 0.1 }}
          >
            {status === "sent" ? (
              <div className="flex flex-col items-start gap-4">
                <p className="text-white text-xl font-bold">
                  Merci {fullName.split(" ")[0]}.
                </p>
                <p className="text-muted text-base leading-relaxed">
                  Nous vous contactons dans les 24 heures.
                </p>
              </div>
            ) : (
              <>
                <ProgressBar step={step} />

                {/* STEP 1 — Type de projet */}
                {step === 1 && (
                  <div>
                    <p className="text-white font-semibold mb-4">
                      Type de projet
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {projectTypes.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => {
                            setProjectType(type);
                            setSelectedServices([]);
                          }}
                          className={`${cardBase} ${
                            projectType === type
                              ? cardSelected
                              : cardUnselected
                          }`}
                        >
                          <span className="font-medium text-sm">{type}</span>
                        </button>
                      ))}
                    </div>
                    <div className="mt-6">
                      <Button
                        variant="primary"
                        className="w-full justify-center"
                        onClick={handleNext}
                        disabled={!projectType}
                      >
                        Suivant →
                      </Button>
                    </div>
                  </div>
                )}

                {/* STEP 2 — Services */}
                {step === 2 && projectType && (
                  <div>
                    <p className="text-white font-semibold mb-4">
                      Service requis
                    </p>
                    <div className="flex flex-col gap-3">
                      {servicesByType[projectType].map((service) => (
                        <button
                          key={service}
                          type="button"
                          onClick={() => toggleService(service)}
                          className={`${cardBase} ${
                            selectedServices.includes(service)
                              ? cardSelected
                              : cardUnselected
                          }`}
                        >
                          <span className="font-medium text-sm">{service}</span>
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 mt-6">
                      <button
                        onClick={handleBack}
                        className="text-muted text-sm hover:text-white transition-colors"
                      >
                        ← Retour
                      </button>
                      <Button
                        variant="primary"
                        className="flex-1 justify-center"
                        onClick={handleNext}
                        disabled={selectedServices.length === 0}
                      >
                        Suivant →
                      </Button>
                    </div>
                  </div>
                )}

                {/* STEP 3 — Détails du projet */}
                {step === 3 && (
                  <div className="flex flex-col gap-4">
                    <p className="text-white font-semibold mb-1">
                      Détails du projet
                    </p>
                    <select
                      value={superficie}
                      onChange={(e) => setSuperficie(e.target.value)}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" className="text-navy bg-white">
                        Superficie
                      </option>
                      {superficieOptions.map((o) => (
                        <option
                          key={o}
                          value={o}
                          className="text-navy bg-white"
                        >
                          {o}
                        </option>
                      ))}
                    </select>
                    <select
                      value={delai}
                      onChange={(e) => setDelai(e.target.value)}
                      className={`${inputClass} cursor-pointer`}
                    >
                      <option value="" className="text-navy bg-white">
                        Délai souhaité
                      </option>
                      {delaiOptions.map((o) => (
                        <option
                          key={o}
                          value={o}
                          className="text-navy bg-white"
                        >
                          {o}
                        </option>
                      ))}
                    </select>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Décrivez votre projet..."
                      className={inputClass}
                    />
                    <div className="flex items-center gap-4 mt-2">
                      <button
                        onClick={handleBack}
                        className="text-muted text-sm hover:text-white transition-colors"
                      >
                        ← Retour
                      </button>
                      <Button
                        variant="primary"
                        className="flex-1 justify-center"
                        onClick={handleNext}
                      >
                        Suivant →
                      </Button>
                    </div>
                  </div>
                )}

                {/* STEP 4 — Coordonnées */}
                {step === 4 && (
                  <div className="flex flex-col gap-4">
                    <p className="text-white font-semibold mb-1">
                      Vos coordonnées
                    </p>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Nom complet"
                      className={inputClass}
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Téléphone"
                      className={inputClass}
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Courriel"
                      className={inputClass}
                    />
                    <input
                      type="text"
                      value={ville}
                      onChange={(e) => setVille(e.target.value)}
                      placeholder="Ville"
                      className={inputClass}
                    />
                    {status === "error" && (
                      <p className="text-red-400 text-sm">
                        Une erreur est survenue. Veuillez réessayer ou appeler
                        directement.
                      </p>
                    )}
                    <div className="flex items-center gap-4 mt-2">
                      <button
                        onClick={handleBack}
                        className="text-muted text-sm hover:text-white transition-colors"
                      >
                        ← Retour
                      </button>
                      <Button
                        variant="primary"
                        className="flex-1 justify-center"
                        onClick={handleSubmit}
                        disabled={
                          status === "sending" ||
                          !fullName ||
                          !phone ||
                          !email
                        }
                      >
                        {status === "sending"
                          ? "Envoi en cours…"
                          : "Envoyer ma demande"}
                      </Button>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Mobile phone — shown below form */}
            <div className="md:hidden mt-8 text-center">
              <p className="text-muted text-sm">Ou appelez directement</p>
              <a
                href="tel:+15145068387"
                className="text-white text-2xl font-bold block mt-1 hover:text-blue transition-colors"
              >
                +1 514 506-8387
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

