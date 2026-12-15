import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://delhi-2032.vercel.app"),
  openGraph: { siteName: "Delhi 2032", type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  title: { default: "Delhi 2032", template: "%s · Delhi 2032" },
  description:
    "Delhi 2032: a speculative Olympic and Paralympic product ecosystem for fans, athletes and coaches. Speculative concept, not affiliated with the IOC.",
  icons: { icon: "/brand/emblem-olympic.svg" },
};

export const viewport: Viewport = {
  themeColor: "#F9AF1C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
