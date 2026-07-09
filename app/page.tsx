import Script from "next/script";
import HomePage from "@/components/HomePage";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LionInformatics",
  alternateName: "Lion Informatics",
  url: "https://lioninformatics.com",
  logo: "https://lioninformatics.com/lioninformatics-mark.svg",
  foundingLocation: {
    "@type": "Country",
    name: "España"
  },
  address: {
    "@type": "PostalAddress",
    addressCountry: "ES"
  },
  areaServed: ["España", "Unión Europea"],
  knowsAbout: [
    "Desarrollo de software a medida",
    "Software industrial",
    "SaaS B2B",
    "Automatización de procesos",
    "Integraciones API",
    "Aplicaciones web",
    "Plataformas empresariales"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Servicios y productos de LionInformatics",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Desarrollo de software a medida",
          serviceType: "Software engineering"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "GiveSmile",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "LionCore",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "LionSignage",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web, Android"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "SoftwareApplication",
          name: "LionLoyalty",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web"
        }
      }
    ]
  }
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "LionInformatics",
  url: "https://lioninformatics.com",
  inLanguage: "es-ES",
  potentialAction: {
    "@type": "ContactAction",
    target: "https://lioninformatics.com/#contacto",
    name: "Solicitar diagnóstico de software"
  }
};

export default function Page() {
  return (
    <>
      <Script
        id="lioninformatics-organization"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationJsonLd)
        }}
      />
      <Script
        id="lioninformatics-website"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd)
        }}
      />
      <HomePage />
    </>
  );
}
