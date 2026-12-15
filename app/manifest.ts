import type { MetadataRoute } from "next";

// Installable fan app (brief: PWA, theme colour saffron #F9AF1C).
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Delhi 2032",
    short_name: "Delhi 2032",
    description: "Speculative concept for the Delhi 2032 Games fan app. Not affiliated with the IOC.",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#F5F4F1",
    theme_color: "#F9AF1C",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
