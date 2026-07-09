import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Lion Informatics",
    short_name: "Lion Informatics",
    description:
      "Empresa española de desarrollo de software a medida, SaaS e integraciones B2B.",
    start_url: "/",
    display: "standalone",
    background_color: "#000000",
    theme_color: "#000000",
    lang: "es",
    icons: [
      {
        src: "/Logo/lion/lion-favicon.png",
        sizes: "500x500",
        type: "image/png",
        purpose: "maskable"
      }
    ]
  };
}
