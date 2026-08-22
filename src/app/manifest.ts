import type { MetadataRoute } from "next";
import { siteDescription, siteName } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "Veno Foundry",
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#070707",
    theme_color: "#070707",
  };
}