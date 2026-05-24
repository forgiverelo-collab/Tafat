import { Logo } from "@/components/ui/Logo";

const servicesLinks = [
  { label: "Contrôles industriels", href: "#services" },
  { label: "Panneaux électriques", href: "#services" },
  { label: "Automatisation", href: "#services" },
  { label: "Urgences 24/7", href: "#contact" },
  { label: "Résidentiel", href: "#services" },
];

const zonesLinks = [
  { label: "Montréal", href: "#regions" },
  { label: "Laval", href: "#regions" },
  { label: "Rive-Nord", href: "#regions" },
  { label: "Rive-Sud", href: "#regions" },
];

const contactItems = [
  { label: "+1 514 506-8387", href: "tel:+15145068387" },
  { label: "tafatcontelec@gmail.com", href: "mailto:tafatcontelec@gmail.com" },
  { label: "tafatcontelec.com", href: "/" },
];

export function Footer() {
  return (
    <footer className="bg-navy border-t-2 border-blue pt-16 pb-8">
      <div className="section-container">
        {/* ROW 1 */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-12 gap-12">
          {/* LEFT — logo + tagline */}
          <div className="shrink-0">
            <Logo variant="white" className="h-8 w-auto mb-3" />
            <p className="text-muted text-sm">
              Contrôles électriques industriels et commerciaux.
            </p>
            <p className="text-muted text-sm mt-1">
              680 Ch St Grégoire, Les Cèdres, QC J7T3A4
            </p>
          </div>

          {/* RIGHT — 3-col link grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
            {/* SERVICES */}
            <div>
              <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted/60 mb-4">
                SERVICES
              </p>
              <ul className="flex flex-col gap-2">
                {servicesLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* ZONES */}
            <div>
              <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted/60 mb-4">
                ZONES
              </p>
              <ul className="flex flex-col gap-2">
                {zonesLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted text-sm hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* CONTACT */}
            <div>
              <p className="font-mono text-[11px] tracking-[0.15em] uppercase text-muted/60 mb-4">
                CONTACT
              </p>
              <ul className="flex flex-col gap-2">
                {contactItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-muted text-sm hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* ROW 2 — bottom bar */}
        <div className="border-t border-white/10 pt-6 mt-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-mono text-[11px] text-muted">
            © 2025 Tafat Contrôles Électriques Inc. · Tous droits réservés ·
            Licence RBQ: 5797-4271-01
          </p>
          <p className="font-mono text-[11px] text-muted">
            Site conçu par Elya Agency
          </p>
        </div>
      </div>
    </footer>
  );
}

