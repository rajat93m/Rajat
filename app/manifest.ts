import type { MetadataRoute } from "next";

// PWA manifest — makes Nucleus installable ("Add to Home Screen") on phone,
// tablet and desktop, so it opens like a native app: your business OS.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nucleus — Business OS",
    short_name: "Nucleus",
    description:
      "An AI-powered Business Operating System. Run your entire business from one place.",
    start_url: "/dashboard",
    display: "standalone",
    background_color: "#0f0f17",
    theme_color: "#0f0f17",
    orientation: "portrait-primary",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
    ],
  };
}
