import type { Metadata, Viewport } from "next";
import "antd/dist/reset.css";
import "./globals.css";

const siteUrl = "https://lioninformatics.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark light"
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lion Informatics | Desarrollo de software moderno en España",
    template: "%s | Lion Informatics"
  },
  description:
    "Empresa española de desarrollo de software a medida, productos SaaS, automatización, plataformas industriales, integraciones y aplicaciones web modernas para empresas.",
  applicationName: "Lion Informatics",
  keywords: [
    "desarrollo de software en España",
    "empresa de software",
    "software industrial",
    "desarrollo web a medida",
    "Next.js",
    "SaaS para empresas",
    "automatización de procesos",
    "integraciones API",
    "aplicaciones empresariales",
    "consultoría tecnológica",
    "digitalización industrial",
    "software B2B"
  ],
  authors: [{ name: "Lion Informatics" }],
  creator: "Lion Informatics",
  publisher: "Lion Informatics",
  category: "technology",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "Lion Informatics",
    title: "Lion Informatics | Software moderno para empresas",
    description:
      "Desarrollo de software a medida, SaaS, automatización e integraciones para compañías industriales, retail, logística, salud, educación y servicios.",
    images: [
      {
        url: "/og-lioninformatics.svg",
        width: 1200,
        height: 630,
        alt: "Lion Informatics, software moderno para empresas"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Lion Informatics | Desarrollo de software moderno",
    description:
      "Empresa española de software: productos SaaS, integraciones, automatización y plataformas B2B.",
    images: ["/og-lioninformatics.svg"]
  },
  icons: {
    icon: [
      { url: "/Logo/lion/favicon.ico" },
      { url: "/Logo/lion/lion-favicon.png", type: "image/png" }
    ],
    shortcut: "/Logo/lion/favicon.ico",
    apple: "/Logo/lion/lion-favicon.png"
  },
  formatDetection: {
    telephone: false
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
