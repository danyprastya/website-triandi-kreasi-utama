import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.name,
    short_name: company.shortName,
    description: company.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFBFD",
    theme_color: "#315BA8",
    lang: "id",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logo.png",
        sizes: "384x220",
        type: "image/png",
      },
    ],
  };
}
