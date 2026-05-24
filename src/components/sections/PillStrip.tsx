const pills = [
  "Contrôles industriels",
  "Panneaux électriques",
  "Automatisation",
  "Urgences 24/7",
  "Commercial",
  "Résidentiel haut de gamme",
  "Mise aux normes",
  "Inspection électrique",
  "RBQ certifié",
  "CMEQ",
];

export function PillStrip() {
  // Duplicate pills for seamless infinite loop
  const allPills = [...pills, ...pills];

  return (
    <div className="bg-offwhite border-y border-[#D4E4F5] py-5 overflow-hidden">
      <div className="animate-marquee marquee-inner flex gap-3 w-max">
        {allPills.map((pill, i) => (
          <span
            key={i}
            className="border border-[#D4E4F5] text-navy font-medium text-[13px] px-4 py-1.5 rounded-sm whitespace-nowrap"
          >
            {pill}
          </span>
        ))}
      </div>
    </div>
  );
}

