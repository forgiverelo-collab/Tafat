import type { Metadata } from "next";
import "./globals.css";
import { ClientShell } from "@/components/layout/ClientShell";

export const metadata: Metadata = {
  metadataBase: new URL("https://tafatcontelec.com"),
  title: {
    default: "Tafat Contrôles Électriques Inc. | Électricien certifié Montréal",
    template: "%s | Tafat Contrôles Électriques",
  },
  description: "Électricien industriel et commercial certifié RBQ à Montréal. Contrôles électriques, panneaux de distribution, automatisation PLC, urgences 24/7. Licence RBQ: 5797-4271-01.",
  keywords: [
    "électricien Montréal",
    "contrôles électriques Montréal",
    "électricien industriel Montréal",
    "panneaux électriques Montréal",
    "automatisation PLC Montréal",
    "électricien certifié RBQ",
    "électricien commercial Montréal",
    "urgence électrique Montréal 24h",
    "mise aux normes électrique Québec",
    "Tafat Contrôles Électriques",
    "électricien Laval",
    "électricien Rive-Nord",
    "électricien Longueuil",
    "CMEQ électricien",
    "maître électricien Montréal",
  ],
  authors: [{ name: "Tafat Contrôles Électriques Inc." }],
  creator: "Tafat Contrôles Électriques Inc.",
  publisher: "Tafat Contrôles Électriques Inc.",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "fr_CA",
    alternateLocale: "en_CA",
    url: "https://tafatcontelec.com",
    siteName: "Tafat Contrôles Électriques Inc.",
    title: "Tafat Contrôles Électriques | Électricien industriel certifié Montréal",
    description: "Contrôles électriques industriels et commerciaux à Montréal. Certifié RBQ, disponible 24/7. Panneaux, automatisation PLC, urgences électriques.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Tafat Contrôles Électriques Inc. — Électricien certifié Montréal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tafat Contrôles Électriques | Électricien industriel certifié Montréal",
    description: "Contrôles électriques industriels et commerciaux à Montréal. Certifié RBQ, disponible 24/7.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://tafatcontelec.com",
    languages: {
      "fr-CA": "https://tafatcontelec.com",
      "en-CA": "https://tafatcontelec.com/en",
    },
  },
  category: "electrical contractor",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://tafatcontelec.com/#business",
      "name": "Tafat Contrôles Électriques Inc.",
      "description": "Électricien industriel et commercial certifié RBQ à Montréal. Contrôles électriques, panneaux de distribution, automatisation PLC, urgences 24/7.",
      "url": "https://tafatcontelec.com",
      "telephone": "+15145068387",
      "email": "tafatcontelec@gmail.com",
      "foundingDate": "2009",
      "priceRange": "$$",
      "currenciesAccepted": "CAD",
      "paymentAccepted": "Cash, Credit Card, Cheque",
      "areaServed": [
        { "@type": "City", "name": "Montréal" },
        { "@type": "City", "name": "Laval" },
        { "@type": "City", "name": "Longueuil" },
        { "@type": "City", "name": "Brossard" },
        { "@type": "City", "name": "Terrebonne" },
        { "@type": "City", "name": "Blainville" },
        { "@type": "City", "name": "Saint-Jérôme" }
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "680 Ch St Grégoire",
        "addressLocality": "Les Cèdres",
        "addressRegion": "QC",
        "postalCode": "J7T3A4",
        "addressCountry": "CA"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "45.3167",
        "longitude": "-74.0500"
      },
      "openingHoursSpecification": [
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"],
          "opens": "07:00",
          "closes": "18:00"
        },
        {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Saturday","Sunday"],
          "opens": "00:00",
          "closes": "23:59",
          "description": "Urgences seulement / Emergencies only"
        }
      ],
      "hasCredential": [
        {
          "@type": "EducationalOccupationalCredential",
          "credentialCategory": "license",
          "name": "Licence RBQ",
          "identifier": "5797-4271-01",
          "recognizedBy": {
            "@type": "Organization",
            "name": "Régie du bâtiment du Québec"
          }
        }
      ],
      "memberOf": {
        "@type": "Organization",
        "name": "Corporation des maîtres électriciens du Québec (CMEQ)"
      },
      "logo": {
        "@type": "ImageObject",
        "url": "https://tafatcontelec.com/logo-tafat.png"
      },
      "image": "https://tafatcontelec.com/og-image.jpg",
      "sameAs": [],
      "serviceType": [
        "Contrôles et automatisation industrielle",
        "Panneaux et tableaux de distribution",
        "Câblage commercial et institutionnel",
        "Urgences électriques 24/7",
        "Inspection et mise aux normes RBQ"
      ]
    },
    {
      "@type": "WebSite",
      "@id": "https://tafatcontelec.com/#website",
      "url": "https://tafatcontelec.com",
      "name": "Tafat Contrôles Électriques Inc.",
      "description": "Électricien industriel et commercial certifié RBQ à Montréal.",
      "inLanguage": ["fr-CA", "en-CA"],
      "publisher": {
        "@id": "https://tafatcontelec.com/#business"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2B7FE0" />
        <meta name="geo.region" content="CA-QC" />
        <meta name="geo.placename" content="Montréal, Québec" />
        <meta name="geo.position" content="45.3167;-74.0500" />
        <meta name="ICBM" content="45.3167, -74.0500" />
        <link rel="canonical" href="https://tafatcontelec.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: `(function(){try{var t=localStorage.getItem('tafat-theme')||'dark';document.documentElement.className=t;}catch(e){}})();` }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}

